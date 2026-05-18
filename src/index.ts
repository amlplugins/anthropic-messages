/**
 * @amlplugins/anthropic-messages
 *
 * Thin namespaced re-export of the native @anthropic-ai/sdk SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Anthropic Messages API — Claude chat completions with system prompts, multi-turn, vision, streaming.
 */

import * as _sdk from "@anthropic-ai/sdk";
export * from "@anthropic-ai/sdk";
export { _sdk as sdk };
export default _sdk;
