# Choosing a result

Start with recent searches. Update suggestions as the person types and announce the result count without moving focus. Give the combobox a visible label and connect it to its list with `aria-controls`.

Keep recent searches and visited pages separate. Save a search when someone chooses a result, and offer a way to clear history. Use the current page to suggest related destinations without repeating pages already shown.

Keep the query when someone changes a filter. Show the active filter and make it easy to search everything again. Prefer exact matches and try close spellings when no result matches. Keep numbers and codes exact.

Match the words people use for a task. For example, “retry upload” and “upload failed” can lead to the same example with a failed upload. Name the destination and open the relevant state. Leave the action itself to the person who chose the result.

Use the arrow keys to highlight a result, Enter to open it and Escape to dismiss suggestions. Use `kbd` for key names in the instructions. Keep `aria-activedescendant` on the highlighted option only while the list is open. Offer a way to clear a query with no matches and retry a failed search without retyping.

A successful search with no matches calls for a different query. A failed request calls for a retry. Keep the query visible in both cases so people can decide what to change.
