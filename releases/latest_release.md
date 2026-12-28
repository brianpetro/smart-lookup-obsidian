# Smart Lookup Core v0.3

> [!NOTE] What's new in `v0.3.6`
> ### See what you've already written before creating a note
>
> You link to "Reader feedback" in a draft, but that note doesn't exist yet. Right-click the link and choose **Search link target with Smart Lookup**. You might find a passage in an interview or a survey response you can link to directly.
>
> Even if the link displays "what readers told us" or points to a heading, Lookup uses "Reader feedback" as its query. Read the results, then decide whether you need a new note.
>
> ![Smart Lookup showing a query and its ranked matches in the sidebar](https://smartconnections.app/assets/lookup-side-pane-ranked-lookup-results-lookup-item-view-with-query-annotated-publication-srgb-007217e7e581-2026-07-29.png)
>
> ### Try a different phrase and keep your place
>
> Select a sentence in your draft and choose **Search selection with Smart Lookup**. Use **Previous query** and **Next query** to compare the searches in this view. Choose **Refresh lookup** to run the current query again against your vault.
>
> ### Full release notes
>
> #### Searching in Obsidian
>
> - Right-click an unresolved internal link to search for related material without creating the target note.
> - Lookup uses the target's note name, ignoring the folder, display alias, and heading.
> - Open Lookup immediately from the ribbon or command palette. Restoring a Lookup tab no longer loads the full Smart Environment at startup.
> - **Search selection with Smart Lookup** keeps the text you selected while the plugin loads.
> - The right-click menu for selected text now shows the correct keyboard shortcut.
> - Lookup keeps its place in the ribbon as Obsidian restores the workspace. The commands to open Lookup and search a selection now have icons.
> - Move between queries and their retained results with **Previous query** and **Next query**. **Refresh lookup** reruns just the query.
> - Expand or collapse all results from the toolbar. Open **More actions** with a click, Enter, or Space.
> - Removed the search algorithm selector. Earlier choices no longer affect results.
>
> #### Searching with connected tools
>
> - With Connect Pro, a search can use a question, a sample passage describing what a match might say, or both. All three Lookup tools search the supplied material without calling a chat model.
> - All three tools use the same search rules for each result type, **Sources** or **Blocks**. When you supply both inputs, Lookup combines the rankings. If the passage search fails, you still get the query results.
> - The sample path tells Lookup how to interpret the passage. It neither filters the results nor proves the source exists. Lookup never saves the passage as a note.
> - **For saved MCP requests**, `smart_lookup_query` now accepts only a query. Existing query-only requests still work. If you also supply a passage, switch to `smart_lookup`. It accepts either input or both.
> - Use `smart_lookup_hyde` for a passage alone. Whenever you supply a `hypothetical_document`, include both `path` and `content`.
> - **For CLI users**, `smart:lookup` and `lookup` accept either input or both. Use `smart:lookup:query` for a query alone and `smart:lookup:hyde` for a supplied passage alone.
>
> #### Optional search in Smart Lookup Pro
>
> - Choose **Generate HyDE** beside **Lookup** to ask your default chat model for one example passage. Lookup combines its matches with your original results and keeps those results if generation or the second search fails.
> - By default, the model receives your query plus the paths and short excerpts of the top 5 matches. Set **HyDE context results** anywhere from 0 to 20. Choose 0 to send the query without those sources.
> - Typing, **Auto-submit**, and ordinary **Lookup** never trigger generation.

## Turn the sentence under your cursor into a vault-wide search

Select a phrase in the note you are reading or writing, run Smart Lookup, and search the vault by meaning without retyping the thought in another pane.

When the result set is useful, send it directly into Context or Graph instead of rebuilding the same source list by hand.

![](https://smartconnections.app/assets/lookup-side-pane-ranked-lookup-results-lookup-item-view-with-query-annotated-publication-srgb-007217e7e581-2026-07-29.png)

> Update all installed Smart Plugins together, then restart Obsidian. Smart Lookup Core v0.3 requires Smart Environment v3.

## A better model foundation behind every query

Every Lookup result begins with the embedding model. Smart Environment v3 gets semantic workflows ready sooner, adds more built-in local models, and lets you switch the active model without restarting Obsidian or deleting the embeddings produced by the model you were using before.

That gives different vaults more room to choose. Try a lighter model for constrained hardware, a multilingual model for mixed-language notes, or another built-in option without making the experiment irreversible.

Lookup now also shows when the selected embedding model is still loading. An empty result pane no longer has to leave you wondering whether the query failed or the model simply is not ready yet.

![](https://smartconnections.app/assets/environment-settings-model-and-embedding-controls-embedding-chat-models-focused-crop-publication-srgb-2982b4f688a4-2026-07-29.png)

Learn more about the release of [Smart Environment v3](https://smartconnections.app/smart-environment/releases/3-0/?utm_source=smart-lookup-release).

## Search from the note instead of interrupting it

Select editor text and run Smart Lookup from the command palette or context menu. The selection becomes the semantic query, so a promising sentence can turn into a vault-wide retrieval step without a copy-paste detour.

This keeps Lookup distinct from Connections: Connections starts from the note in view; Lookup starts from the question or phrase you deliberately choose.

## The result list is now a handoff, not an endpoint

Open one consistent result-list menu and continue with the current set:

- Send it to **[Smart Context](https://smartconnections.app/docs/context/?utm_source=smart-lookup-release#smart-context-builder)** when you want to inspect, trim, save, or reuse the sources.
- Send it to **[Smart Graph](https://smartconnections.app/docs/graph/?utm_source=smart-lookup-release)** when clusters, bridges, and outliers are easier to understand visually.
- Open or act on individual results without losing the query that produced the list.

![](https://smartconnections.app/assets/lookup-list-menu-core-crop-desktop-2026-07-27.png)

## Before / After

| Before | With Smart Lookup Core v0.3 |
| --- | --- |
| A thought in the editor had to be copied into a separate search surface. | Search selected text directly from the note. |
| Model startup could look like an empty or stalled search. | A loading state explains when the embedding model is not ready yet. |
| Trying another model risked discarding the earlier embedding set. | Switch models without deleting the embeddings you may want to return to. |
| The built-in local model choice was narrower. | Choose from more lightweight, multilingual, and experimental options. |
| Useful results had to be reassembled for Context or Graph. | Send the reviewed result set directly into the next Smart Plugin workflow. |

## Supporting improvements

- Result retrieval now uses the shared Smart Environment action system for more consistent menus and handoffs.
- A semantic-query action is available to supported tool and automation surfaces without changing Lookup's user-facing job.
- Smart Environment Stats and source inspection make it easier to diagnose missing or stale indexed material when a query behaves unexpectedly.

## Learn more

- [Smart Lookup documentation](https://smartconnections.app/docs/lookup/?utm_source=smart-lookup-release)
- [Smart Lookup getting started](https://smartconnections.app/smart-lookup/getting-started/?utm_source=smart-lookup-release)
- [Smart Lookup FAQ](https://smartconnections.app/smart-lookup/faq/?utm_source=smart-lookup-release)

Updated: 2026-12-28

[More details about the latest releases](https://smartconnections.app/smart-lookup/releases/0-3/?utm_source=smart-lookup-release)
