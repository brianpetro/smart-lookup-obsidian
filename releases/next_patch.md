### See what you've already written before creating a note

You link to "Reader feedback" in a draft, but that note doesn't exist yet. Right-click the link and choose **Search link target with Smart Lookup**. You might find a passage in an interview or a survey response you can link to directly.

Even if the link displays "what readers told us" or points to a heading, Lookup uses "Reader feedback" as its query. Read the results, then decide whether you need a new note.

![Smart Lookup showing a query and its ranked matches in the sidebar](https://smartconnections.app/assets/lookup-side-pane-ranked-lookup-results-lookup-item-view-with-query-annotated-publication-srgb-007217e7e581-2026-07-29.png)

### Try a different phrase and keep your place

Select a sentence in your draft and choose **Search selection with Smart Lookup**. Use **Previous query** and **Next query** to compare the searches in this view. Choose **Refresh lookup** to run the current query again against your vault.

### Full release notes

#### Searching in Obsidian

- Right-click an unresolved internal link to search for related material without creating the target note.
- Lookup uses the target's note name, ignoring the folder, display alias, and heading.
- Open Lookup immediately from the ribbon or command palette. Restoring a Lookup tab no longer loads the full Smart Environment at startup.
- **Search selection with Smart Lookup** keeps the text you selected while the plugin loads.
- The right-click menu for selected text now shows the correct keyboard shortcut.
- Lookup keeps its place in the ribbon as Obsidian restores the workspace. The commands to open Lookup and search a selection now have icons.
- Move between queries and their retained results with **Previous query** and **Next query**. **Refresh lookup** reruns just the query.
- Expand or collapse all results from the toolbar. Open **More actions** with a click, Enter, or Space.
- Removed the search algorithm selector. Earlier choices no longer affect results.

#### Searching with connected tools

- With Connect Pro, a search can use a question, a sample passage describing what a match might say, or both. All three Lookup tools search the supplied material without calling a chat model.
- All three tools use the same search rules for each result type, **Sources** or **Blocks**. When you supply both inputs, Lookup combines the rankings. If the passage search fails, you still get the query results.
- The sample path tells Lookup how to interpret the passage. It neither filters the results nor proves the source exists. Lookup never saves the passage as a note.
- **For saved MCP requests**, `smart_lookup_query` now accepts only a query. Existing query-only requests still work. If you also supply a passage, switch to `smart_lookup`. It accepts either input or both.
- Use `smart_lookup_hyde` for a passage alone. Whenever you supply a `hypothetical_document`, include both `path` and `content`.
- **For CLI users**, `smart:lookup` and `lookup` accept either input or both. Use `smart:lookup:query` for a query alone and `smart:lookup:hyde` for a supplied passage alone.

#### Optional search in Smart Lookup Pro

- Choose **Generate HyDE** beside **Lookup** to ask your default chat model for one example passage. Lookup combines its matches with your original results and keeps those results if generation or the second search fails.
- By default, the model receives your query plus the paths and short excerpts of the top 5 matches. Set **HyDE context results** anywhere from 0 to 20. Choose 0 to send the query without those sources.
- Typing, **Auto-submit**, and ordinary **Lookup** never trigger generation.
