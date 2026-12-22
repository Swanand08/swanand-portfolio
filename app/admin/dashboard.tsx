"use client";
import { useState } from "react";
import { sections, tracks, type Entry, asset } from "@/lib/content";
type Message = {
  id: string;
  name: string;
  email: string;
  message: string;
  org: string;
  purpose: string;
  created: number;
};
async function rasterize(data: FormData, file: File) {
  if (file.size > 4000000) throw Error("Please choose a PDF under 4 MB.");
  const pdf = await import("pdfjs-dist");
  pdf.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const doc = await pdf.getDocument({ data: await file.arrayBuffer() }).promise;
  if (doc.numPages > 3) throw Error("Use a résumé of up to three pages.");
  data.delete("file");
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n),
      size = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({
      scale: 2100 / Math.max(size.width, size.height),
    });
    const canvas = document.createElement("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    await page.render({ canvas, viewport }).promise;
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.93),
    );
    if (!blob) throw Error("Could not render PDF");
    data.append("file", blob, "page.jpg");
  }
  await doc.cleanup();
}
export default function Dashboard({
  signed,
  items,
  messages,
}: {
  signed: boolean;
  items: Entry[];
  messages: Message[];
}) {
  const [note, set] = useState(""),
    [section, choose] = useState<Entry["section"]>("projects"),
    [id, select] = useState(""),
    [preview, show] = useState<Record<string, string>>({});
  const e = items.find((x) => x.id === id),
    media = section === "media",
    resume = section === "resume";
  async function submit(action: string, data = new FormData()) {
    set("Working…");
    try {
      const f = data.get("file");
      if (resume && f instanceof File && f.size) await rasterize(data, f);
      const r = await fetch("/api/" + action, { method: "POST", body: data });
      if (r.ok && action === "export") {
        const a = document.createElement("a");
        a.download = "private-portfolio.json";
        a.href = URL.createObjectURL(await r.blob());
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        set("Downloaded. Keep the export private.");
        return;
      }
      const j = await r.json();
      if (!r.ok) {
        set(j.message);
        return;
      }

      location.reload();
    } catch {
      set(
        "Could not complete request. Check your file size, format and connection.",
      );
    }
  }
  function remove(action: string, key: string) {
    if (!confirm("Permanently remove this item?")) return;
    const data = new FormData();
    data.set("id", key);
    void submit(action, data);
  }
  if (!signed)
    return (
      <form
        method="post"
        onSubmit={(ev) => {
          ev.preventDefault();
          void submit("login", new FormData(ev.currentTarget));
        }}
      >
        <label>
          Owner password
          <input
            type="password"
            name="password"
            required
            autoComplete="current-password"
          />
        </label>
        <button className="button primary">Sign in</button>
        <p role="status">{note}</p>
      </form>
    );
  const group = items.filter((x) => x.section === section);
  function edit(key: string) {
    select(key);
    show({});
  }
  return (
    <>
      <div className="row">
        <button className="button" onClick={() => submit("logout")}>
          Sign out
        </button>
        <button className="button" onClick={() => submit("export")}>
          Export private data
        </button>
        <a href="#inbox">Inbox ({messages.length})</a>
      </div>
      <div className="grid">
        <div>
          <label>
            Collection
            <select
              value={section}
              onChange={(ev) => {
                choose(ev.target.value as Entry["section"]);
                edit("");
              }}
            >
              {Object.entries(sections).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <button className="button" onClick={() => edit("")}>
            + New item
          </button>
          {group.map((x) => (
            <div className="box" key={x.id}>
              <button className="text" onClick={() => edit(x.id)}>
                {x.title}
              </button>
              <br />
              <small>
                {x.published ? "Published" : "Draft"} · {x.order} · {x.id}
              </small>
            </div>
          ))}
        </div>
        <form
          method="post"
          key={section + id}
          onSubmit={(ev) => {
            ev.preventDefault();
            if (confirm("Save changes and apply this visibility?"))
              void submit("save", new FormData(ev.currentTarget));
          }}
        >
          <h3>
            {e ? "Edit" : "Create"} · {sections[section]}
          </h3>
          <p>
            Use a new ID for a draft replacement. Saving a published item as a
            draft removes it from public view.
          </p>
          <input hidden name="section" value={section} readOnly />
          <input hidden name="creating" value={e ? "no" : "yes"} readOnly />
          <label>
            Unique ID
            <input
              name="id"
              defaultValue={e?.id}
              readOnly={!!e}
              required
              pattern="[a-z0-9][a-z0-9\-]{0,75}"
            />
          </label>
          <label>
            {media ? "Alternative text" : "Title"}
            <input
              name="title"
              defaultValue={e?.title}
              maxLength={130}
              required
            />
          </label>
          <label>
            {media ? "Caption" : "Description"}
            <textarea name="body" defaultValue={e?.body} maxLength={5000} />
          </label>
          <label>
            Engineering track
            <select name="track" defaultValue={e?.track}>
              {Object.entries(tracks).map(([k, v]) => (
                <option value={k} key={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          {Object.entries({
            label: media
              ? "Display type (Certificate, Logo or Photo)"
              : "Subtitle or category",
            role: "Role",
            status: "Status",
            stack: "Tools or journal / DOI",
            flow: "Process steps separated by >",
            link: "Source or paper URL (https)",
            related: "Related page or project ID",
            date: "Date",
            source: "Attribution",
            order: "Display order",
          }).map(([k, v]) => (
            <label key={k}>
              {v}
              <input
                name={k}
                type={k === "order" ? "number" : "text"}
                defaultValue={
                  k === "order"
                    ? (e?.order ?? 50)
                    : String(e?.[k as keyof Entry] ?? "")
                }
              />
            </label>
          ))}
          {section === "projects" && (
            <label>
              <input
                type="checkbox"
                name="featured"
                defaultChecked={e?.featured}
              />
              Feature on homepage
            </label>
          )}
          {(media || resume) && (
            <>
              {e &&
                (media ? (
                  <img
                    style={{ maxWidth: "100%" }}
                    src={asset(e)}
                    alt={e.title}
                  />
                ) : (
                  <a href={asset(e)}>Review current PDF</a>
                ))}
              <p>
                {media
                  ? "Use profile, football, beyond-engineering, another story page or a project ID as the related ID. The first profile image is the portrait."
                  : "PDFs are rendered as images to remove hidden content. Text selection will be lost."}
              </p>
              <label>
                Upload{" "}
                {resume
                  ? "PDF up to 3 pages"
                  : "JPEG, PNG or WebP under 3.5 MB"}
                <input
                  name="file"
                  type="file"
                  required={!e}
                  accept={
                    resume
                      ? "application/pdf"
                      : "image/jpeg,image/png,image/webp"
                  }
                />
              </label>
              <label>
                <input type="checkbox" name="approved" />I have permission and
                have checked visible details and redactions before publishing.
              </label>
            </>
          )}
          <label>
            <input
              type="checkbox"
              name="published"
              defaultChecked={e?.published}
            />
            Published
          </label>
          <div className="row">
            <button className="button primary" disabled={note === "Working…"}>
              Save
            </button>
            <button
              type="button"
              onClick={(ev) =>
                show(
                  Object.fromEntries(
                    new FormData(ev.currentTarget.form!),
                  ) as Record<string, string>,
                )
              }
            >
              Preview text
            </button>
            {e && (
              <button type="button" onClick={() => remove("delete", e.id)}>
                Delete
              </button>
            )}
          </div>
          <p role="status">{note}</p>
          {preview.title && (
            <div className="box">
              <small>{preview.label}</small>
              <h3>{preview.title}</h3>
              <p>{preview.body}</p>
              {preview.status}
            </div>
          )}
        </form>
      </div>
      <h2 id="inbox">Inbox</h2>
      {messages.map((m) => (
        <div key={m.id} className="box">
          <small>
            {m.purpose} ·{" "}
            {new Date(Number(m.created)).toISOString().slice(0, 10)}
          </small>
          <h3>{m.name}</h3>
          {m.email} · {m.org}
          <p>{m.message}</p>
          <button onClick={() => remove("discard", m.id)}>
            Delete message
          </button>
        </div>
      ))}
    </>
  );
}
