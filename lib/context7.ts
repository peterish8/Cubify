import context7Config from "../context7.config.cjs";

export const CONTEXT7_ASK_ENDPOINT = context7Config.CONTEXT7_ASK_ENDPOINT;
export const CONTEXT7_SITE_KEY = context7Config.CONTEXT7_SITE_KEY;

export const CONTEXT7_SEARCH_DESCRIPTION =
  `This site has a search endpoint: ${CONTEXT7_ASK_ENDPOINT}&query=<URL-encoded question>. ` +
  "It returns documentation that answers the question, with a source link for each part. " +
  "No API key is needed. If nothing matches, it says so.";

export const CONTEXT7_LLM_SEARCH_SECTION = `## Search\n\n${CONTEXT7_SEARCH_DESCRIPTION}`;

export const CONTEXT7_MARKDOWN_SEARCH_SECTION = `## Search\n\nPage index: https://cubify.in/llms.txt. Add .md to any page URL for its Markdown.\n\n${CONTEXT7_SEARCH_DESCRIPTION}`;

export function addContext7SearchAfterSummary(document: string): string {
  const nextSection = document.indexOf("\n\n## ");
  if (nextSection === -1) {
    return `${document}\n\n${CONTEXT7_LLM_SEARCH_SECTION}`;
  }

  return `${document.slice(0, nextSection)}\n\n${CONTEXT7_LLM_SEARCH_SECTION}${document.slice(nextSection)}`;
}
