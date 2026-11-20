(function (root) {
  "use strict";

  const LINKS = {
    github: "https://github.com/Maslyon",
    linkedin: "https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir",
    instagram: "https://www.instagram.com/ibo.boi/"
  };

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg>'
  };

  const LABELS = { github: "GitHub", linkedin: "LinkedIn", instagram: "Instagram" };

  const WORD = "MASLYON";
  const DEPTH = 14;

  function layers() {
    let out = "";
    for (let i = DEPTH; i >= 1; i -= 1) {
      const light = 36 - i * 1.5;
      out += `<span class="mx-l" aria-hidden="true" style="transform:translateZ(${-i * 1.6}px);color:hsl(284 62% ${light}%)">${WORD}</span>`;
    }
    return out;
  }

  function creditHTML() {
    const links = Object.keys(LINKS).map((key) =>
      `<a href="${LINKS[key]}" target="_blank" rel="noopener noreferrer" aria-label="Maslyon – ${LABELS[key]}" title="${LABELS[key]}">${ICONS[key]}</a>`
    ).join("");
    return `<div class="mx-credit">
      <span class="mx-credit-by">Developed by</span>
      <div class="mx-3d-stage">
        <i class="mx-aura" aria-hidden="true"></i>
        <i class="mx-spark mx-spark--1" aria-hidden="true"></i><i class="mx-spark mx-spark--2" aria-hidden="true"></i><i class="mx-spark mx-spark--3" aria-hidden="true"></i><i class="mx-spark mx-spark--4" aria-hidden="true"></i>
        <div class="mx-3d" role="img" aria-label="Maslyon">${layers()}<span class="mx-front" aria-hidden="true">${WORD}</span></div>
        <i class="mx-floor" aria-hidden="true"></i>
      </div>
      <nav class="mx-social" aria-label="Maslyon">${links}</nav>
    </div>`;
  }

  root.MaslyonCredit = { LINKS, creditHTML };
})(typeof globalThis !== "undefined" ? globalThis : this);
