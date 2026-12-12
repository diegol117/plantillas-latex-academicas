# Plantillas LaTeX Académicas

Colección de plantillas académicas en **LaTeX** orientadas a docencia universitaria, investigación científica y redacción técnica en español. El proyecto incluye vistas previas en PDF y paquetes comprimidos (`.zip`) listos para descargar y compilar sin configuraciones complejas.

**Sitio web:** [https://diegol117.github.io/plantillas-latex-academicas/](https://diegol117.github.io/plantillas-latex-academicas/)

---

## Características principales

- **Apuntes y notas de clase:** estructuras limpias para asignaturas de matemáticas, física, ingeniería y ciencias de la computación.
- **Presentaciones Beamer:** diapositivas modernas con jerarquía visual clara, soporte para teoremas, demostraciones y bloques de código.
- **Entornos con `tcolorbox`:** cajas personalizadas para definiciones, teoremas, ejemplos resueltos, notas y advertencias.
- **Tesis y memorias:** organización modular por capítulos, bibliografía, anexos y portada académica.
- **Descarga directa:** cada plantilla está pensada para inspeccionarse en el navegador y descargarse en formato `.zip`.

---

## Estructura sugerida del repositorio

```text
plantillas-latex-academicas/
├── index.html
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/
│   └── js/
├── templates/
│   ├── apuntes/
│   ├── beamer/
│   ├── tcolorbox/
│   └── tesis/
└── previews/
```

---

## Uso y compilación

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/diegol117/plantillas-latex-academicas.git
   cd plantillas-latex-academicas
   ```
2. Entra en la carpeta de la plantilla elegida o descomprime su `.zip`.
3. Compila el archivo principal (habitualmente con `pdflatex`, `xelatex` o `lualatex`, y `biber`/`bibtex` si incluye bibliografía):
   ```bash
   latexmk -pdf main.tex
   ```

> **Nota:** si utilizas **Overleaf**, sube los archivos del `.zip` correspondiente y selecciona `pdfLaTeX` o `XeLaTeX` según indique la plantilla.

---

## Contribuciones y reportes

Si detectas paquetes obsoletos, errores tipográficos o incompatibilidades al compilar, abre un *Issue* o envía un *Pull Request* con un ejemplo mínimo reproducible.

## Autor

**Diego Linares** — Matemático e Ingeniero Python  
- Portafolio: [https://diegol117.github.io/](https://diegol117.github.io/)
- GitHub: [https://github.com/diegol117](https://github.com/diegol117)