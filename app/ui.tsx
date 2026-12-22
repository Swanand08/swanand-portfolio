"use client";
import { useRef, useState } from "react";

import { ArrowUpRight, X, ArrowLeft, ArrowRight, Expand } from "lucide-react";
import { asset, type Entry } from "@/lib/content";
export function Gallery({ items }: { items: Entry[] }) {
  const ref = useRef<HTMLDialogElement>(null),
    [i, set] = useState(0);
  if (!items.length) return null;
  function move(n: number) {
    set((v) => (v + n + items.length) % items.length);
  }
  return (
    <div
      className={
        items[0].label === "Certificate" ? "photos certificates" : "photos"
      }
    >
      {items.map((e, n) => (
        <button
          key={e.id}
          onClick={() => {
            set(n);
            ref.current?.showModal();
          }}
        >
          <img loading="lazy" src={asset(e)} alt={e.title} />
          <span>
            {e.body}
            <Expand size={17} />
          </span>
        </button>
      ))}
      <dialog
        ref={ref}
        aria-label="Image viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="row">
          <a
            className="text"
            href={asset(items[i])}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open full size <ArrowUpRight size={17} />
          </a>
          <button aria-label="Close" onClick={() => ref.current?.close()}>
            <X />
          </button>
        </div>
        <img src={asset(items[i])} alt={items[i].title} />
        <div className="row">
          <button aria-label="Previous" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <span aria-live="polite">{items[i].body}</span>
          <button aria-label="Next" onClick={() => move(1)}>
            <ArrowRight />
          </button>
        </div>
      </dialog>
    </div>
  );
}
export function Contact() {
  const [note, set] = useState("");
  return (
    <form
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        set("Sending…");
        try {
          const r = await fetch("/api/contact", {
            method: "POST",
            body: new FormData(f),
          });
          const data = await r.json();
          set(data.message);
          if (r.ok) f.reset();
        } catch {
          set("Could not confirm storage. Please email me directly.");
        }
      }}
    >
      <label>
        Name
        <input name="name" required maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" required type="email" maxLength={200} />
      </label>
      <label>
        Organization (optional)
        <input name="org" maxLength={120} />
      </label>
      <label>
        Purpose
        <select name="purpose">
          {["Hiring", "Collaboration", "Research", "Other"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" hidden />
      <label>
        Message
        <textarea name="message" required minLength={10} maxLength={3000} />
      </label>
      <button disabled={note === "Sending…"} className="button primary">
        Send message <ArrowUpRight size={18} />
      </button>
      <p role="status">{note}</p>
    </form>
  );
}
