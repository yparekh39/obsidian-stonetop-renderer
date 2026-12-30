// Ported from https://github.com/pricecomstock/stonetop-generator/blob/main/src/lib/stonetop-markdown/marked-extension.ts
import { marked } from 'marked';
import creatureIcon from '../../assets/img/creature-icon.png';

const generateCircleSvg = (sizePx = 16, isDotted = false) =>
	`<svg class="circle ${isDotted ? 'dotted' : ''}" viewbox="0 0 ${sizePx} ${sizePx}" fill="none"><circle cx="${sizePx * 0.5}" cy="${sizePx * 0.5}" r="${sizePx * 0.4375}" stroke="black" stroke-linecap="round"></svg>`;

const countFrom = (match: string): number => {
	const number = match.replace(/\D/gi, '');
	return parseInt(number ? (number[0] ?? '1') : '1');
};

export const hooks = {
	preprocess: (md: string): string => {
		let processed = md;

		processed = processed.replaceAll(
			/(\n)?(\\(prog|hold)([0-9.]*))/gi,
			(_match, p1: string | undefined, _p2, _p3, p4: string) => {
				let solidCount = 1;
				let dottedCount = 0;
				if (p4) {
					if (/\d*\.\d*/.test(p4)) {
						const counts = p4.split('.').map(Number);
						solidCount = counts[0] ?? 0;
						dottedCount = counts[1] ?? 0;
					} else {
						solidCount = parseInt(p4);
					}
				}

				const circles = [
					...(solidCount > 0
						? Array<string>(solidCount).fill(generateCircleSvg(16))
						: []),
					...(dottedCount > 0
						? Array<string>(dottedCount).fill(generateCircleSvg(16, true))
						: []),
				].join('');

				return p1
					? `<div class="progress">${circles}</div>`
					: `<span class="progress">${circles}</span>`;
			},
		);

		processed = processed.replaceAll(
			/(\n)?(\\mark[0-9]*) (.+)/gi,
			(match, _p1, _p2, p3: string) => {
				const mark = generateCircleSvg(16).repeat(countFrom(match)).trim();
				return `\n<div class="mark">${p3} <span class="bubbles">${mark}</span></div>`;
			},
		);

		processed = processed.replaceAll(/(\n)?(\\load[0-9]*)/gi, (match) => {
			const load = '◇'.repeat(countFrom(match)).trim();
			return `<span class="load">${load}</span>`;
		});

		processed = processed.replaceAll(/^(:+)$/gm, (match) =>
			'<div class="blank"></div>'.repeat(match.length),
		);

		// Add extra newline before \check so it can work like bullets
		processed = processed.replaceAll(/\n\\check/gi, '\n\n\\check');

		return processed;
	},

	postprocess: (html: string): string => {
		let processed = html;

		// Convert \check to ▢ with checkbox class, consuming the following space
		processed = processed.replaceAll(/(\n)?(\\check[0-9]*\s*)/gi, (match) => {
			const checks = '▢ '.repeat(countFrom(match)).trim();
			return `\n<span class="checkboxes">${checks}</span>`;
		});
		processed = processed.replaceAll(/(\\icheck[0-9]*\s*)/gi, (match) => {
			const checks = '▢ '.repeat(countFrom(match)).trim();
			return `\n<span class="checkboxes inline-choice">${checks}</span>`;
		});

		processed = processed.replaceAll(
			/\\statframe\s*{([^}]*)}\s*{([^}]*)}\s*{([^}]*)}/gi,
			(_match, p1: string, p2: string, p3: string) => `<div class="statframe">
	<div class="name">${p1}</div>
	<div class="value">${p2}</div>
	<div class="note">${p3}</div>
</div>`,
		);

		// Convert \mm and \gmm to ➤
		processed = processed.replaceAll(
			/\\g?mm\s+([^\n]+)/gi,
			(_match, p1: string) =>
				`\n<div class="monster-move"><span class="mm-bullet">➤</span>${p1}</div>`,
		);

		processed = processed.replaceAll(
			/\\q\s+([^\n]+)/gi,
			(_match, p1: string) => `<li class="question">${p1}</li>`,
		);

		processed = processed.replaceAll(/{{list/gi, "<div class='pseudo-list'>\n");
		processed = processed.replaceAll(/{{indent/gi, "<div class='indented'>\n");
		processed = processed.replaceAll(
			/{{monster/gi,
			`<div class='monster'><img src="${creatureIcon}">\n`,
		);
		processed = processed.replaceAll(/}}/gi, '</div>');

		return processed;
	},
};

const defaultRenderer = new marked.Renderer();
const renderer = new marked.Renderer();

// Fix for 1d6 headers looking weird in the smallcaps font
renderer.tablecell = (content, flags) => {
	if (flags.header && content.match(/^[0-9]/)) {
		return `<th class="numeric-header" align="right">${content}</th>`;
	}
	return defaultRenderer.tablecell(content, flags);
};

// marked is bundled into this plugin, so configuring its global instance is safe.
marked.use({ renderer, hooks });

export function renderStonetopMarkdown(source: string): string {
	return marked.parse(source);
}
