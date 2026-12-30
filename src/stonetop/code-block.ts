import { sanitizeHTMLToDom } from 'obsidian';
import { renderStonetopMarkdown } from './marked-extension';

export const STONETOP_LANGUAGE = 'stonetop';

export function renderStonetopCodeBlock(source: string, el: HTMLElement): void {
	const container = el.createDiv({ cls: 'stonetop-render md-render' });
	container.appendChild(sanitizeHTMLToDom(renderStonetopMarkdown(source)));
}
