# Narrative playtest runtime

Import the pure turn API from `@shipshitgames/engine/narrative`. A trusted chapter module exports a default Chapter with serializable state, public choices keyed by action, a text interpreter, a resolver and a public view. Only expose information the player should see in view, choice labels and dialogue. Mark irreversible actions with requiresConfirmation to require an exact choice label. Store the returned session to preserve dialogue and decisions.

For local playtests, build the client into the chapter directory's dist folder, then run from the studio root with a dedicated database per chapter version.

```sh
bun packages/engine/src/narrative/serve.ts "$GAME_DIR" "$SAVE_PATH"
```

The runner imports trusted chapter.ts from GAME_DIR. POST JSON to /session with {} to start, {id} to resume or {id,revision,text} to act. Reload after 409. Save IDs grant access. This loopback development tool stores plaintext transcripts, has no accounts, limits on total usage or retention policies, and must stay private.

Provider calls are off by default. SIGNAL_ENDPOINT and SIGNAL_MODEL enable chat completions for free-text intent classification with optional SIGNAL_KEY. This sends player text and available options to the configured endpoint. Authored responses remain authoritative. SIGNAL_IMAGE_ENDPOINT and SIGNAL_IMAGE_MODEL enable POST /frame with {id} when framePrompt returns a prompt. Optional SIGNAL_IMAGE_KEY is separate. Expect data[0].b64_json with a PNG. The runner caches by save and prompt, coalescing concurrent requests in one process. Enabling providers can incur charges. No payments or credit ledger are included.
