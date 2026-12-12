const templates = [
  {
    id: "apuntes-modernos",
    title: "Apuntes Tipográficos — Notas de Clase Modernas",
    tag: "book · modular",
    description:
      "Estructura limpia para apuntes de matemáticas en español con portadas de tema en TikZ, índice estilizado y macros pedagógicas.",
    meta: ["UTF-8", "tikz · titlesec", "8,65 KB"],
    filePath: "descargas/modelo-apuntes-entornos-modernos.zip",
    fileName: "modelo-apuntes-entornos-modernos.zip",
    pdfPreview: "previews/preview-apuntes-modernos.pdf",
    readmeHtml: `
      <h4>Estructura del proyecto</h4>
      <ul>
        <li><code>main.tex</code>: portada, índice con marcador PDF e inclusión modular de clases.</li>
        <li><code>preamble/preamble-perfect.tex</code>: colores (<code>AzulModerno</code>) y macros pedagógicas.</li>
        <li><code>codigos/clase1.tex</code>: contenido separado por sesión o tema.</li>
      </ul>
      <h4>Macros principales</h4>
      <ul>
        <li><code>\\Tema{num}{título}{subtítulo}</code>: portada de tema con recuadro TikZ y entrada al índice.</li>
        <li><code>\\definicion{...}</code>, <code>\\definicionsimple{...}</code> y <code>\\definicionsola{...}</code>.</li>
        <li><code>\\teorema{título}{enunciado}</code>, <code>\\ejemplo{título}{enunciado}</code> y <code>\\solucion{...}</code>.</li>
      </ul>
    `,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>`
  },
  {
    id: "apuntes-rectangulares",
    title: "Apuntes Modulares — Entornos Rectangulares (tcolorbox)",
    tag: "tcolorbox · tikz",
    description:
      "Notas universitarias con cajas rectangulares divisibles entre páginas para teoremas, definiciones, ejemplos, preguntas y notas.",
    meta: ["UTF-8", "tcolorbox · pgfplots", "6,32 KB"],
    filePath: "descargas/modelo-apuntes-entornos-rectangulares.zip",
    fileName: "modelo-apuntes-entornos-rectangulares.zip",
    pdfPreview: "previews/preview-apuntes-rectangulares.pdf",
    readmeHtml: `
      <h4>Estructura del proyecto</h4>
      <ul>
        <li><code>main.tex</code>: índice decorado en TikZ y carga de contenido modular.</li>
        <li><code>preamble/preamble-balloons.tex</code>: estilos <code>tcolorbox</code> con salto de página discontinuo.</li>
        <li><code>codigos/code.tex</code>: archivo de contenido por clase.</li>
      </ul>
      <h4>Cajas y atajos incluidos</h4>
      <ul>
        <li><code>\\thm[etiqueta]{Título}{Contenido}</code> y <code>\\dfn[etiqueta]{Título}{Contenido}</code>.</li>
        <li><code>\\ex[etiqueta]{Título}{Contenido}</code>, <code>\\qs[etiqueta]{Título}{Contenido}</code> y <code>\\nt{Nota}</code>.</li>
        <li>Atajos matemáticos: <code>\\del{f}{x}</code>, <code>\\norm{x}</code>, <code>\\mat{...}</code> y soporte <code>\\thref</code>.</li>
      </ul>
    `,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 14h8"/></svg>`
  },
  {
    id: "presentacion-beamer",
    title: "Presentación Académica — Diapositivas Beamer",
    tag: "beamer · slides",
    description:
      "Plantilla de diapositivas en LaTeX para defensas, seminarios y clases magistrales con soporte matemático y gráfico.",
    meta: ["UTF-8", "beamer · tikz", "325 KB"],
    filePath: "descargas/modelo-presentacion-beamer.zip",
    fileName: "modelo-presentacion-beamer.zip",
    pdfPreview: "previews/preview-presentacion-beamer.pdf",
    readmeHtml: `
      <h4>Características principales</h4>
      <ul>
        <li>Diseño limpio pensado para defensas de tesis, clases magistrales y ponencias.</li>
        <li>Bloques destacados para teoremas, definiciones y demostraciones paso a paso.</li>
        <li>Compatible con gráficos vectoriales <code>TikZ</code> y <code>pgfplots</code>.</li>
      </ul>
    `,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m9 10 2 2 4-4"/></svg>`
  },
  {
    id: "trabajo-final-grado",
    title: "Pasantías y Trabajo Especial de Grado — Formato Institucional",
    tag: "tesis · apa",
    description:
      "Modelo universitario completo con portada formal, resumen, entornos de teoremas, algoritmos y bibliografía estilo APA.",
    meta: ["Latin1 / UTF-8", "natbib · algorithm", "204 KB"],
    filePath: "descargas/modelo-trabajo-final-grado.zip",
    fileName: "modelo-trabajo-final-grado.zip",
    pdfPreview: "previews/preview-trabajo-final-grado.pdf",
    readmeHtml: `
      <h4>Estructura institucional</h4>
      <ul>
        <li><code>main.tex</code>: portada oficial (FACYT - UC), resumen, capítulos y bibliografía estilo APA.</li>
        <li><code>preamble/preamble-tesis.tex</code>: márgenes reglamentarios (<code>3cm</code> / <code>2.5cm</code>) y paquetes científicos.</li>
        <li><code>fig/</code>: carpeta para logotipos institucionales (<code>Logouc</code> y <code>logofacyt</code>).</li>
      </ul>
      <h4>Entornos disponibles</h4>
      <ul>
        <li>Numerados por capítulo: <code>Teo</code>, <code>Lema</code>, <code>Prop</code>, <code>Coro</code>, <code>Axiom</code> y <code>Ej</code>.</li>
        <li>Numeración global y sin numerar: <code>theorem</code>, <code>Def</code>, <code>Obs</code> y <code>Proof</code>.</li>
      </ul>
    `,
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`
  }
];

const icons = {
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
};

const grid = document.getElementById("templates-grid");
const toast = document.getElementById("toast");
const modal = document.getElementById("preview-modal");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 3000);
}

function renderCards() {
  grid.innerHTML = templates
    .map(
      (tpl) => `
      <article class="card" data-id="${tpl.id}">
        <div>
          <div class="card-top">
            <div class="icon-box" aria-hidden="true">${tpl.icon}</div>
            <span class="tag">${tpl.tag}</span>
          </div>
          <h2 class="card-title">${tpl.title}</h2>
          <p class="card-desc">${tpl.description}</p>
          <div class="meta-row">
            ${tpl.meta.map((item) => `<span class="meta-chip">${item}</span>`).join("")}
          </div>
        </div>

        <div class="card-actions">
          <button type="button" class="btn-secondary preview-trigger" data-id="${tpl.id}">
            ${icons.eye}
            <span>Vista previa PDF</span>
          </button>

          <a
            href="${tpl.filePath}"
            download="${tpl.fileName}"
            class="download-btn"
            data-title="${tpl.title}"
          >
            ${icons.download}
            <span>Descargar plantilla (.zip)</span>
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function openPreviewModal(templateId) {
  const tpl = templates.find((item) => item.id === templateId);
  if (!tpl) return;

  document.getElementById("modal-tag").textContent = tpl.tag;
  document.getElementById("modal-title").textContent = tpl.title;
  document.getElementById("pdf-frame").src = tpl.pdfPreview;
  document.getElementById("pdf-direct-link").href = tpl.pdfPreview;
  document.getElementById("readme-container").innerHTML = tpl.readmeHtml;

  const modalDownload = document.getElementById("modal-download-btn");
  modalDownload.href = tpl.filePath;
  modalDownload.setAttribute("download", tpl.fileName);
  modalDownload.dataset.title = tpl.title;

  setActiveTab("pdf");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closePreviewModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.getElementById("pdf-frame").src = "";
}

function setActiveTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    const isTarget = btn.dataset.tab === tabName;
    btn.classList.toggle("active", isTarget);
    btn.setAttribute("aria-selected", String(isTarget));
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `panel-${tabName}`);
  });
}

function initTheme() {
  const savedTheme = localStorage.getItem("latex-repo-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("latex-repo-theme", next);
  });
}

function attachInteractions() {
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  document.querySelectorAll(".preview-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openPreviewModal(btn.dataset.id));
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
  });

  document.getElementById("modal-close").addEventListener("click", closePreviewModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePreviewModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closePreviewModal();
    }
  });

  document.querySelectorAll(".download-btn, .download-all-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.title || "Plantilla LaTeX";
      showToast(`Descargando: ${title}`);

      if (btn.classList.contains("download-btn")) {
        const originalHtml = btn.innerHTML;
        btn.classList.add("is-downloaded");
        btn.innerHTML = `${icons.check}<span>Descarga iniciada</span>`;
        setTimeout(() => {
          btn.classList.remove("is-downloaded");
          btn.innerHTML = originalHtml;
        }, 2400);
      }
    });
  });
}

initTheme();
renderCards();
attachInteractions();
