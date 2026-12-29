# Working with rows

Filter and sort the full set before splitting it into pages. Return to the first page when a filter changes. Distinguish a list with no matches from one that failed to load. Let people clear filters or retry in place.

Name each checkbox after its row. Say which rows the header checkbox selects and show a mixed state for a partial selection. If actions apply only to the current page, clear the selection when the visible set changes. Include the count in the action and announce the result. Put the sort direction on the column heading with `aria-sort`.

When two projects are checked, “Archive (2)” makes the scope visible. For selection limited to one page, clear both checks on the next page and disable Archive until someone selects a row.
