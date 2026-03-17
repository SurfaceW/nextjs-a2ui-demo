'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import {
  A2UIProvider,
  A2UIRenderer,
  useA2UIMessageHandler,
} from '@a2ui-sdk/react/0.8';
import type { A2UIAction } from '@a2ui-sdk/react/0.8';
import type { ChatMessage } from './api/chat/route';

// Suggestions to seed the demo
const SUGGESTIONS = [
  'Show me a weather card for Tokyo',
  'Create a restaurant list with 3 options',
  'Build a contact card for Alex Jordan',
  'Make a booking form for a hotel',
];

function ChatPanel() {
  const [input, setInput] = useState('');
  const { processMessages, clear } = useA2UIMessageHandler();
  const processedIds = useRef<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat<ChatMessage>();
  const isLoading = status === 'streaming' || status === 'submitted';

  // Forward A2UI messages from the renderUI tool output to the renderer
  useEffect(() => {
    for (const message of messages) {
      for (const part of message.parts ?? []) {
        if (
          part.type === 'tool-renderUI' &&
          part.state === 'output-available' &&
          !processedIds.current.has(part.toolCallId)
        ) {
          processedIds.current.add(part.toolCallId);
          processMessages(part.output.a2uiMessages);
        }
      }
    }
  }, [messages, processMessages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAction = (action: A2UIAction) => {
    // Surface user interactions back into the conversation
    sendMessage({
      text: `ACTION: ${action.name}${Object.keys(action.context).length ? ` with context: ${JSON.stringify(action.context)}` : ''}`,
    });
  };

  const handleSend = (text: string) => {
    if (!text.trim() || isLoading) return;
    // Clear previous surface when starting a new conversation turn
    clear();
    processedIds.current.clear();
    sendMessage({ text });
    setInput('');
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full max-w-6xl mx-auto">
      {/* ── Chat column ────────────────────────────────────── */}
      <div className="flex flex-col flex-1 border-r border-border min-w-0">
        <header className="px-6 py-4 border-b border-border shrink-0">
          <h1 className="text-lg font-semibold tracking-tight">A2UI Demo</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            LLM dynamically generates UI from the A2UI schema
          </p>
        </header>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col gap-3 pt-6">
              <p className="text-sm text-muted-foreground text-center">Try one of these:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SUGGESTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-left rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm hover:bg-muted transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map(message => (
            <div
              key={message.id}
              className={`flex flex-col gap-1 ${message.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <span className="text-xs text-muted-foreground">
                {message.role === 'user' ? 'You' : 'Assistant'}
              </span>
              {message.parts?.map((part, i) => {
                if (part.type === 'text' && part.text) {
                  return (
                    <div
                      key={i}
                      className={`rounded-xl px-4 py-2 max-w-sm text-sm leading-relaxed ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-foreground'
                      }`}
                    >
                      {part.text}
                    </div>
                  );
                }

                if (part.type === 'tool-renderUI') {
                  if (part.state === 'input-streaming' || part.state === 'input-available') {
                    return (
                      <div key={i} className="text-xs text-muted-foreground italic animate-pulse">
                        Generating UI...
                      </div>
                    );
                  }
                  if (part.state === 'output-available') {
                    const count = part.output.a2uiMessages?.length ?? 0;
                    return (
                      <div key={i} className="text-xs text-muted-foreground italic">
                        Rendered {count} A2UI message{count !== 1 ? 's' : ''} →
                      </div>
                    );
                  }
                }
                return null;
              })}
            </div>
          ))}

          {isLoading && messages.at(-1)?.role !== 'assistant' && (
            <div className="flex items-start gap-1">
              <span className="text-xs text-muted-foreground">Assistant</span>
              <div className="rounded-xl px-4 py-2 bg-muted text-sm text-muted-foreground animate-pulse">
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form
          className="px-6 py-4 border-t border-border flex gap-2 shrink-0"
          onSubmit={e => {
            e.preventDefault();
            handleSend(input);
          }}
        >
          <input
            className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
            value={input}
            placeholder="Describe any UI you want..."
            onChange={e => setInput(e.currentTarget.value)}
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40"
          >
            Send
          </button>
        </form>
      </div>

      {/* ── A2UI renderer column ───────────────────────────── */}
      <div className="flex flex-col lg:w-96 border-t lg:border-t-0 border-border min-h-64 lg:min-h-0">
        <header className="px-6 py-4 border-b border-border shrink-0 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-medium">Live Surface</h2>
            <p className="text-xs text-muted-foreground mt-0.5">LLM-generated A2UI</p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => { clear(); processedIds.current.clear(); }}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Clear
            </button>
          )}
        </header>
        <div className="flex-1 overflow-y-auto p-4">
          <A2UIRenderer onAction={handleAction} />
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <A2UIProvider>
      <ChatPanel />
    </A2UIProvider>
  );
}
