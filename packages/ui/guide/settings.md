# Saving edits

Keep a copy of the last saved values. Show "Unsaved changes" only while the form differs from that copy. Discard restores the whole form, including switches. Save updates the copy only after the request succeeds.

Give every field a visible label. Link an error to its field with `aria-describedby` and focus the first field that needs work. During a save, keep the button in place and block a second submission. If the request fails, keep the edits and offer "Try again". Announce the result in a status region.

If a display name changes from Mai Nguyen to Mai Le, keep Mai Le visible until the save succeeds or the person discards it. A failure should leave the new name in the field for the next attempt.
