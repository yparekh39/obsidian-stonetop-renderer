import { Plugin } from 'obsidian';
import {
	STONETOP_LANGUAGE,
	renderStonetopCodeBlock,
} from './stonetop/code-block';

/** Renders ```stonetop code blocks using Stonetop Generator's markdown dialect. */
export default class StonetopPlugin extends Plugin {
	onload() {
		this.registerMarkdownCodeBlockProcessor(STONETOP_LANGUAGE, (source, el) =>
			renderStonetopCodeBlock(source, el),
		);
	}
}
