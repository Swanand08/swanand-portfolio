import { cookies } from "next/headers";
import { createHash, randomUUID } from "node:crypto";
import { z } from "zod";
import sharp from "sharp";
import { PDFDocument } from "pdf-lib";
import { owner, login, configured } from "@/lib/auth";
import { read, query, save, enabled, limit } from "@/lib/store";
import { schema, slug } from "@/lib/content";
const response = (message: string, status = 200) =>
  Response.json({ message }, { status });
const invalid = () => response("Please check the fields and attachment.", 400);
const busy = () => response("Please wait before trying again.", 429);
const denied = () => response("Access denied.", 403);
const digest = (s: string) => createHash("sha256").update(s).digest("hex");
const contact = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.email().max(200),
  purpose: z.enum(["Hiring", "Collaboration", "Research", "Other"]),
  org: z.string().trim().max(120).default(""),
  message: z.string().trim().min(10).max(3000),
  website: z.literal("").optional(),
});
export async function POST(
  req: Request,
  { params }: { params: Promise<{ action: string }> },
) {
  const { action } = await params;
  const origin = req.headers.get("origin");
  if (
    !origin ||
    ![
      process.env.SITE_URL,
      process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : "",
    ].includes(origin)
  )
    return denied();
  const publicAction = ["contact", "login"].includes(action);
  if (!publicAction && !(await owner())) return denied();
  const length = Number(req.headers.get("content-length"));
  if (!length || length > (publicAction ? 24000 : 4000000)) return invalid();
  try {
    if (!enabled || !configured)
      return response("Storage unavailable. Please use email.", 503);
    const ip = digest(
      process.env.VERCEL
        ? req.headers.get("x-vercel-forwarded-for") || "shared"
        : "local",
    );
    if (
      publicAction &&
      !(await limit(action + ip, 600, action === "contact" ? 5 : 8))
    )
      return busy();
    const form = await req.formData(),
      input = Object.fromEntries(form);
    if (action === "contact") {
      const v = contact.safeParse(input);
      if (!v.success) return invalid();
      const { name, email, purpose, org, message } = v.data;
      if (
        !(await limit(
          "duplicate" + digest(email.toLowerCase() + message),
          600,
          1,
        ))
      )
        return response(
          "Duplicate request. Please wait before resending.",
          409,
        );
      await query(
        "insert into portfolio_messages(id,doc,created) values($1,$2,$3)",
        [
          randomUUID(),
          JSON.stringify({ name, email, purpose, org, message }),
          Date.now(),
        ],
      );
      return response("Thanks. Your message is saved in my inbox.");
    }
    if (action === "login")
      return (await login(String(input.password)))
        ? response("Signed in")
        : denied();
    if (action === "logout") {
      (await cookies()).delete("sn_session");
      return response("Signed out");
    }
    if (action === "export")
      return Response.json(
        {
          entries: await query("select * from portfolio_entries"),
          inbox: await query("select * from portfolio_messages"),
        },
        { headers: { "Cache-Control": "private, no-store" } },
      );
    const id = slug.parse(input.id);
    if (action === "discard") {
      await query("delete from portfolio_messages where id=$1", [id]);
      return response("Removed");
    }
    if (action === "delete") {
      await query(
        "insert into portfolio_entries(id) values($1) on conflict(id) do update set doc=null,bin=null,mime=null",
        [id],
      );
      return response("Deleted");
    }
    if (action !== "save") return invalid();
    const e = schema.parse({
      ...input,
      published: input.published === "on",
      featured: input.featured === "on",
    });
    const old = (await read(true)).find((x) => x.id === id);
    if (
      (old && old.section !== e.section) ||
      (!old && input.creating !== "yes") ||
      (old && input.creating === "yes")
    )
      return invalid();
    const media = e.section === "media",
      resume = e.section === "resume";
    if ((media || resume) && e.published && input.approved !== "on")
      return invalid();
    if (media || resume) {
      const files = form
        .getAll("file")
        .filter((v): v is File => v instanceof File && v.size > 0);
      if (!files.length && !old) return invalid();
      if (files.length) {
        if (e.id === "48") e.source = "Owner upload";
        if (files.length > (media ? 1 : 3)) return invalid();
        const pdf = resume ? await PDFDocument.create() : null;
        for (const file of files) {
          if (
            !["image/png", "image/webp", "image/jpeg"].includes(file.type) ||
            file.size > 3500000
          )
            return invalid();
          const img = sharp(Buffer.from(await file.arrayBuffer()), {
            limitInputPixels: 28000000,
            failOn: "warning",
          });
          const meta = await img.metadata();
          if (
            !["png", "jpeg", "webp"].includes(meta.format) ||
            (meta.pages && meta.pages > 1)
          )
            return invalid();
          img.autoOrient().resize({
            width: 2000,
            height: 2450,
            fit: "inside",
            withoutEnlargement: true,
          });
          if (pdf) {
            const pic = await pdf.embedJpg(
              await img
                .flatten({ background: "white" })
                .jpeg({ quality: 90 })
                .toBuffer(),
            );
            const page = pdf.addPage([595, (595 * pic.height) / pic.width]);
            page.drawImage(pic, { width: 595, height: page.getHeight() });
          } else
            await save(
              e,
              await img.webp({ quality: 85 }).toBuffer(),
              "image/webp",
            );
        }
        if (pdf)
          await save(e, Buffer.from(await pdf.save()), "application/pdf");
        return response("Saved");
      }
    }
    await save(e);
    return response("Saved");
  } catch (err) {
    if (err instanceof z.ZodError) return invalid();
    return response(
      "Could not save. Please try again or use direct email.",
      503,
    );
  }
}
