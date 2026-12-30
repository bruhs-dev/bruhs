# Handling files

Offer a keyboard-accessible file picker alongside drag and drop. State the allowed file types and size before selection. Explain why a rejected file needs replacing.

Show the file name and progress. Use a labelled progress bar with a value only when the amount transferred is known. Announce completion or failure without reading out every update. Let people cancel an active upload and retry a failed transfer with the same file.

While a file is uploading, keep its name, progress and Cancel together. If the transfer fails, keep the selected file. Offer Retry upload when the transfer starts over and Resume upload when it continues from the saved position. Ask for a replacement only when the file itself is invalid.
