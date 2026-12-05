import { errorMessage } from "../api.js";

type ToolResult = { content: { type: "text"; text: string }[]; isError?: boolean };

/** Ejecuta la lógica de una tool y empaqueta el resultado (o el error) en formato MCP. */
export async function run(fn: () => Promise<unknown>): Promise<ToolResult> {
  try {
    const data = await fn();
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  } catch (err) {
    return { isError: true, content: [{ type: "text", text: errorMessage(err) }] };
  }
}
