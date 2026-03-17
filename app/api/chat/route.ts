import {
  streamText,
  convertToModelMessages,
  tool,
  stepCountIs,
  type InferUITools,
  type ToolSet,
  type UIDataTypes,
  type UIMessage,
} from 'ai';
import { z } from 'zod';
import type { A2UIMessage } from '@a2ui-sdk/react/0.8';
import { A2UI_SYSTEM_INSTRUCTIONS } from '@/lib/a2ui-schema';

// ── Zod schemas mirroring A2UI v0.8 types ──────────────────────────────────

// Recursive valueMap entries — kept as loose record to avoid z.lazy complexity
const dataEntrySchema = z.object({
  key: z.string(),
  valueString: z.string().optional(),
  valueNumber: z.number().optional(),
  valueBoolean: z.boolean().optional(),
  valueMap: z.array(z.record(z.string(), z.unknown())).optional().describe('Nested map as adjacency list'),
});

const componentDefinitionSchema = z.object({
  id: z.string().describe('Unique component ID'),
  weight: z.number().optional().describe('flex-grow weight inside Row/Column'),
  component: z
    .record(z.string(), z.unknown())
    .describe('Exactly one key = component type (Text, Row, Column, Card, Button, etc.)'),
});

const a2uiMessageSchema = z.object({
  beginRendering: z
    .object({
      surfaceId: z.string(),
      root: z.string().describe('ID of root component'),
      styles: z
        .object({
          font: z.string().optional(),
          primaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
        })
        .optional(),
    })
    .optional(),
  surfaceUpdate: z
    .object({
      surfaceId: z.string(),
      components: z.array(componentDefinitionSchema).min(1),
    })
    .optional(),
  dataModelUpdate: z
    .object({
      surfaceId: z.string(),
      path: z.string().optional().describe("Path in data model, '/' = root"),
      contents: z.array(dataEntrySchema),
    })
    .optional(),
  deleteSurface: z
    .object({ surfaceId: z.string() })
    .optional(),
});

// ── Tool definition ─────────────────────────────────────────────────────────

const tools = {
  renderUI: tool({
    description:
      'Render a dynamic A2UI interface. Call this for EVERY response. Generate the messages array based on user intent — the LLM decides layout, components, and data entirely from the A2UI schema.',
    inputSchema: z.object({
      messages: z
        .array(a2uiMessageSchema)
        .min(1)
        .describe(
          'Array of A2UI protocol messages. Always: beginRendering → surfaceUpdate → dataModelUpdate.'
        ),
    }),
    execute: async ({ messages }) => {
      return { a2uiMessages: messages as A2UIMessage[] };
    },
  }),
} satisfies ToolSet;

export type ChatTools = InferUITools<typeof tools>;
export type ChatMessage = UIMessage<never, UIDataTypes, ChatTools>;

// ── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: Request) {
  const { messages }: { messages: ChatMessage[] } = await req.json();

  const result = streamText({
    model: 'openai/gpt-5.3-codex',
    system: A2UI_SYSTEM_INSTRUCTIONS,
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: stepCountIs(5),
  });

  return result.toUIMessageStreamResponse();
}
