import { agentDocs, agentDocsCacheControl } from "@/lib/agent-docs"
import { addContext7SearchAfterSummary } from "@/lib/context7"

export function GET() {
  return new Response(addContext7SearchAfterSummary(agentDocs), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": agentDocsCacheControl } })
}
