import { readFile } from "node:fs/promises";
import { read, query, enabled } from "@/lib/store";
import { owner } from "@/lib/auth";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const e = (await read(await owner())).find(
    (x) => x.id === id && ["resume", "media"].includes(x.section),
  );
  if (!e) return new Response(null, { status: 404 });
  const saved = enabled
    ? (
        await query("select bin,mime from portfolio_entries where id=$1", [id])
      )[0]
    : null;
  const pdf = e.section === "resume";
  const layout = new URL(req.url).searchParams.get("layout");
  const original = id === "48" && e.source === "Owner archive #48";
  const file =
    original && layout === "phone-dark"
      ? "portrait-dark"
      : original && layout === "phone-light"
        ? "portrait-light"
        : id;
  const bytes = saved?.bin
    ? Buffer.from(saved.bin, "base64")
    : await readFile(
        process.cwd() + "/media/" + file + (pdf ? ".pdf" : ".webp"),
      );
  const filename =
    !saved?.bin && id === "software-cv"
      ? "swanand main resume.pdf"
      : !saved?.bin && id === "hardware-cv"
        ? "Swanand_Nalawade_ENTC_Resume.pdf"
        : "Swanand-Nalawade-" + e.track + ".pdf";
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": pdf ? "application/pdf" : "image/webp",
      "Cache-Control": "private, no-store",
      ...(pdf
        ? {
            "Content-Disposition": 'attachment; filename="' + filename + '"',
          }
        : {}),
    },
  });
}
