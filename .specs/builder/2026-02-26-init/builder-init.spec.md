# Builder Init Spec

Product perspective:

## Goal

Build a minimal builder to make user instruct ai to build a UI widget / card / webpage and render in browser.

## Scope

## Requirements

* build a chat interface with left-right panel layout.
* left panel is for user to input their instructions and show dialog history.
* right panel is the render result of the builder.
  * support show preview (for now the render is not ready, so leave it empty for now)
  * support show code (one JSX file to rule them all)

## Domain Terms

## Edge Cases

---

Technical perspective:

## Architecture

* use vercel's `ai-sdk` to build the server end of the app providing ai-service and agentic features.
* load md file as system prompt outline and replace the `{{system_prompt}}` placeholder for dynamic prompt injections.

## Impacted Files / Modules

## Data and API changes

## Testing Plan

## Considerations