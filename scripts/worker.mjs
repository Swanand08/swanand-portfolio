import { copyFileSync, mkdirSync } from "node:fs";
mkdirSync("public", { recursive: true });
copyFileSync(
  "node_modules/pdfjs-dist/build/pdf.worker.min.mjs",
  "public/pdf.worker.min.mjs",
);

mkdirSync("public/fonts", { recursive: true });
for (const name of ["manrope", "inter"]) {
  copyFileSync(
    "node_modules/@fontsource-variable/" +
      name +
      "/files/" +
      name +
      "-latin-wght-normal.woff2",
    "public/fonts/" + name + ".woff2",
  );
}
