# Stonetop renderer

An Obsidian plugin that renders `stonetop` code blocks as styled HTML, using the
markdown dialect and styles from
[pricecomstock/stonetop-generator](https://github.com/pricecomstock/stonetop-generator).

````markdown
```stonetop
{{monster
###### A Monster
*undead, spirit, magical*
\statframe {HP} {} {Max 6}

**Instinct** to show up unannounced
{{indent
\mm Reveal something
\mm Spot a weakness
}}
}}
```
````

## Syntax

Standard markdown works, plus these extensions:

| Syntax | Result |
| --- | --- |
| `\check`, `\check2` | Checkbox(es) at the start of a line |
| `\icheck` | Inline checkbox choice |
| `\prog4`, `\hold2`, `\hold2.1` | Progress/hold bubbles (`solid.dotted`); centered when on their own line |
| `\mark3 Charges` | Centered label with bubbles |
| `\load2` | Load diamonds |
| `\statframe {Name} {Value} {Note}` | Stat frame, floated right |
| `\mm text`, `\gmm text` | Monster/GM move with ➤ bullet |
| `\q text` | Question with pointy spiral bullet |
| `{{list ... }}` | Tight list with hanging indent |
| `{{indent ... }}` | Indented section |
| `{{monster ... }}` | Monster block with creature icon |
| A line of only `:` characters | One blank line per `:` |
| `# h1` … `###### h6` | Title, mysteries subtitle, section, subsection, move, name |

## Customizing

Rendered blocks use the `.stonetop-render` class. Override these CSS variables in a snippet:

```css
.stonetop-render {
	--stonetop-font-size: 18px;
	--stonetop-max-width: 50em;
}
```

## Development

```bash
npm install
npm run dev    # watch build
npm run build  # type-check + production build
npm run lint
```

- `src/stonetop/marked-extension.ts`: port of the upstream `marked` (v4) extension.
- `src/stonetop/code-block.ts`: renders a code block, sanitizing HTML with `sanitizeHTMLToDom`.
- `src/styles.css`: the upstream styles, scoped to `.stonetop-render`. The build bundles this into
  the root `styles.css`, inlining the fonts and images from `assets/` as data URLs, so
  `main.js`, `manifest.json`, and `styles.css` are the only files needed at runtime.

## Fonts and assets

The images and most fonts in `assets/` come from the stonetop-generator repository. All bundled
fonts are under the SIL Open Font License:

- [Libre Caslon Text](https://fonts.google.com/specimen/Libre+Caslon+Text) (body text and move
  headings), an open replacement for upstream's Adobe Caslon Pro. See
  `assets/fonts/LibreCaslonText-OFL.txt`.
- Avara (titles and names), IM Fell Type SC (table headers), and Fantasque Sans Mono (code).
