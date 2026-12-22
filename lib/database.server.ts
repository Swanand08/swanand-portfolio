// Node-only database. Imported from getServerSideProps and the App Router server boundary.
import { mkdirSync } from "node:fs";

import postgres from "postgres";
import { seed } from "./seed";
import { schema, type Entry } from "./content";
const local =
  !process.env.VERCEL &&
  process.env.LOCAL_DB === "1" &&
  !process.env.DATABASE_URL;
export const enabled = local || !!process.env.DATABASE_URL;
const pg = process.env.DATABASE_URL
  ? postgres(process.env.DATABASE_URL, {
      prepare: false,
      ssl: {
        rejectUnauthorized: true,
        ...(process.env.DATABASE_CA_BASE64
          ? {
              ca: Buffer.from(
                process.env.DATABASE_CA_BASE64,
                "base64",
              ).toString("utf8"),
            }
          : {}),
      },
      max: 2,
      connect_timeout: 5,
      idle_timeout: 15,
    })
  : null;
let db: import("node:sqlite").DatabaseSync | undefined;
type Row = {
  id: string;
  doc: string | null;
  mime: string;
  bin: string;
  hits: number;
  created: number;
};
export async function query(
  sql: string,
  args: (string | number | null)[] = [],
): Promise<Row[]> {
  if (pg) return await pg.unsafe<Row[]>(sql, args);
  if (!local) throw Error("Storage unavailable");
  if (!db) {
    mkdirSync(".data", { recursive: true });
    const { DatabaseSync } = process.getBuiltinModule(
      "node:sqlite",
    ) as typeof import("node:sqlite");
    db = new DatabaseSync(
      process.env.TEST_DB === "1"
        ? ".data/test.sqlite"
        : ".data/portfolio.sqlite",
    );
    db.exec(
      "pragma busy_timeout=5000; pragma journal_mode=WAL; create table if not exists portfolio_entries(id text primary key,doc text, bin text, mime text);create table if not exists portfolio_messages(id text primary key,doc text not null,created integer not null);create table if not exists portfolio_limits(id text primary key,hits integer not null,expires integer not null);",
    );
  }
  const params: (string | number | null)[] = [];
  const statement = sql.replace(/\$(\d+)/g, (_, n) => {
    params.push(args[Number(n) - 1]);
    return "?";
  });
  return db.prepare(statement).all(...params) as unknown as Row[];
}
export async function read(privateView = false) {
  const map = new Map(seed.map((x) => [x.id, x]));
  if (enabled)
    for (const r of await query("select id,doc from portfolio_entries")) {
      if (!r.doc) map.delete(r.id);
      else map.set(r.id, schema.parse(JSON.parse(r.doc)));
    }
  return [...map.values()]
    .filter((x) => privateView || x.published)
    .sort((a, b) => a.order - b.order);
}
export async function save(e: Entry, bin?: Buffer, mime?: string) {
  await query(
    "insert into portfolio_entries(id,doc,bin,mime) values($1,$2,$3,$4) on conflict(id) do update set doc=excluded.doc,bin=coalesce(excluded.bin,portfolio_entries.bin),mime=coalesce(excluded.mime,portfolio_entries.mime)",
    [e.id, JSON.stringify(e), bin?.toString("base64") || null, mime || null],
  );
}
export async function limit(key: string, seconds: number, max: number) {
  const now = Date.now();
  await query("delete from portfolio_limits where expires<=$1", [now]);
  const rows = await query(
    "insert into portfolio_limits(id,hits,expires) values($1,1,$2) on conflict(id) do update set hits=portfolio_limits.hits+1 returning hits",
    [key, now + seconds * 1000],
  );
  return rows[0].hits <= max;
}
