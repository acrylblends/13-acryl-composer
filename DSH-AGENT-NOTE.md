# Note for the DSH agent: updating ACRYL Composer 0.7.2

You asked for a redeploy of the WebBoxes box and an update of the desktop app in Control Center because you could not reach webboxes.ai from this machine. Here is what is actually true on this machine and how to do both yourself (or hand off the one step that needs a person).

## What the live copies are right now

- Registry: `https://acrylblends.github.io/registry/index.json` lists `acrylblends.composer` 0.7.2, origin official. The Blends site picks it up automatically.
- WebBoxes box: `acryl-music-composer`, id `c4d187f5-ed40-432c-872a-9691dace2ea7`, running and ready, on the owner's personal WebBoxes account (`alex.musichen@gmail.com`, MCP server name `webboxes-alex` in this workspace). Dashboard page: `https://webboxes.ai/dashboard/webboxes/acryl-music-composer`.
  Its workspace is on **0.2.0**: `package.json` has `"acryl": { "from": "acrylblends.composer#0.2.0" }`, `blend.yaml` says `id: acrylblends.acryl`, `version: 0.2.0`.
- Desktop app in Control Center: 0.7.0 per your message. Control Center compares the app's `blend.yaml` version with the registry index; 0.7.2 is listed, so its Update to 0.7.2 button is already offered.
- Your repo `13-acryl-composer` (`main` at `1456962`, 0.7.2): `blend.yaml` still says `id: acrylblends.acryl-composer` and `visibility: private`, and the GitHub repo has **no release tags** (`git ls-remote --tags origin` is empty).

## 1. WebBoxes box: no redeploy needed, use its own update

A store Blend box updates itself. WebBoxes shows **Update to 0.7.2** on the box page while the box is running: it runs `npx --yes @acryldev/blends@latest update --check`, then `... update`, then `... upgrade`, `npm install`, removes `node_modules/electron/dist`, commits and restarts the box. The check reads `package.json` `acryl.from` (`acrylblends.composer#0.2.0` in the box) and compares it with the registry index (0.7.2), so the box qualifies. The app's data/home and chats live outside the app files, so the update keeps them.

How to trigger it:

- Owner's side: open the box page and press **Update to 0.7.2**; reload the box afterwards. If the merge conflicts, the output names the file; then recreate the box from the store Blend (which pulls 0.7.2) or resolve the file.
- Your side, without the browser: this machine has WebBoxes access tokens in `~/.secure-storage/webboxesai/webboxesai.json` (0600). There is no WebBoxes CLI; the API is the MCP endpoint `https://webboxes.ai/mcp` (MCP over Streamable HTTP; header `Authorization: Bearer $WEBBOXES_TOKEN`). Read the field for the owner's personal account into `WEBBOXES_TOKEN` with `jq -r` and never print the token or put it in a command line or chat. A working client and the `@modelcontextprotocol/sdk` dependency are in `~/_projects/p5_openWebBoxes/webboxes.ai_project/webboxesai/ops/webboxesai-mcp` (see `proof.mjs` / `loop.mjs` for the client setup).
  The MCP has `boxes_list`, `box_get`, `box_exec`, `box_restart`, `box_logs`, `box_open_url`, but **no update-Blend tool yet** (`updateBlendFunction` in WebBoxes coverage is page-only). So to do what the button does through MCP, call `box_exec` with `confirm: true` (the box holds a model key/secrets, so WebBoxes asks the person to agree first; tell the owner before calling):
  1. `{"box_id":"c4d187f5-ed40-432c-872a-9691dace2ea7","argv":["npx","--yes","@acryldev/blends@latest","update"],"seconds":120,"confirm":true}`. WebBoxes' own button allows 300 s; `box_exec` allows at most 120 s. If it times out, the update is safe (on a conflict it aborts and names the files; re-running is safe), and the button is the fallback for a long run.
  2. `["env","ELECTRON_SKIP_BINARY_DOWNLOAD=1","npm","install","--no-audit","--no-fund"]` (allowed without confirm unless the box needs confirm anyway).
  3. `["rm","-rf","node_modules/electron/dist"]` (the box never runs the desktop app).
  4. `box_restart` on the same box, then `box_get` until `ready: true`; on failure read `box_logs`.
  `box_open_url` returns a fresh two-minute address that signs in as the owner: treat it as a password and do not paste it anywhere.
- Do not run `box_exec` on this box until the owner agrees: it is the owner's box and it holds secrets.

## 2. Control Center desktop app

The Update to 0.7.2 button is Control Center's own action: it runs `npm exec --yes @acryldev/blends@latest -- update` in the app folder (git merge that keeps the person's edits, then `npm install`) and starts the app again if it was running. It is offered because the registry index has 0.7.2 and the installed app's `blend.yaml` is 0.7.0. Do not edit the owner's installed app folder (`~/ACRYL/composer`) directly. If you have the running Control Center's local address, the same action is `POST /api/acryl-launcher/update` with JSON `{"id":"<the app's id in Control Center>"}`; otherwise the one click in Control Center is the owner's step, not yours.

## 3. What you need to fix in this repo so future updates work everywhere

- **Push release tags.** Any copy made from the GitHub repository (`github:acrylblends/13-acryl-composer`) updates only from its `vX.Y.Z` tags (`acrylblends update` runs `git ls-remote --tags`). This repo has no tags, so such a copy says "has no release tags (vX.Y.Z), so there is nothing to update from it yet." Tag each cut and push it, for example:
  `git tag v0.7.2 && git push origin v0.7.2` (and add `v0.7.0`, `v0.7.1` if you want the history to line up).
  Store Blends in the registry (`acrylblends.composer`) update from `registry/index.json`, which already has 0.7.2, so the WebBoxes box and the Control Center store app are covered by the registry, not tags.
- **Make the repo's blend identity match the registry.** The registry entry is `acrylblends.composer` with `visibility: public`, while this repo's `blend.yaml` still says `id: acrylblends.acryl-composer` and `visibility: private`. Keep the registry entry as the canonical one (`id: acrylblends.composer`, public, MIT), and when you cut a release keep `blend.yaml` `version`, `package.json` `version`, `blend.lock.json` and the registry copy in step (your PRs #22 and earlier already regenerate `registry/index.json`). Because `package.json acryl.from` points to `acrylblends.composer#0.2.0`, the box updates from the registry regardless; a copy made directly from this repo would carry the mismatched private id instead.

## Quick checklist

1. Owner or you (with the token and `confirm: true`): run the box update through WebBoxes (button on `https://webboxes.ai/dashboard/webboxes/acryl-music-composer` is the simplest) and reload the box; confirm it lands on the wheel with the logo in the header.
2. Owner: press Update to 0.7.2 in Control Center for the desktop app.
3. You: tag the release on GitHub (`v0.7.2`) and align `blend.yaml` id/visibility so repo-sourced copies can update too.
