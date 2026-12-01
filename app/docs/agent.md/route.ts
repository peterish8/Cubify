import { agentDocs, agentDocsCacheControl } from "@/lib/agent-docs"
import { CONTEXT7_MARKDOWN_SEARCH_SECTION } from "@/lib/context7"

export function GET() {
  return new Response(`${CONTEXT7_MARKDOWN_SEARCH_SECTION}\n\n${agentDocs}`, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": agentDocsCacheControl } })
}
