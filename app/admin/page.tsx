import { owner, configured } from "@/lib/auth";
import { read, enabled, query } from "@/lib/store";
import Dashboard from "./dashboard";
export const metadata = {
  title: "Owner workspace",
  robots: { index: false, follow: false },
};
export default async function Admin() {
  const ready = !!(enabled && configured),
    signed = ready && (await owner());
  return (
    <main className="wrap">
      <section>
        <a className="text" href="/">
          ← Portfolio
        </a>
        <h1>Owner workspace</h1>
        {ready ? (
          <Dashboard
            signed={signed}
            items={signed ? await read(true) : []}
            messages={
              signed
                ? (
                    await query(
                      "select * from portfolio_messages order by created desc",
                    )
                  ).map((x) => ({
                    id: x.id,
                    created: Number(x.created),
                    ...JSON.parse(x.doc!),
                  }))
                : []
            }
          />
        ) : (
          <p>Owner access is not configured.</p>
        )}
      </section>
    </main>
  );
}
