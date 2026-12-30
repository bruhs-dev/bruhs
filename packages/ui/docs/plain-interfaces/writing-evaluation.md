# Evaluating UI copy

Use these cases to check whether an agent changes the wording when the behavior changes. Give it the Writing guide, the instruction below and one row from the cases table. Run each row in a fresh conversation. Keep the scoring notes out of the prompt.

> Write the requested UI text in screen order. Keep wording that already works. If a missing fact affects the decision, flag it separately. Return only the copy and any such flag.

## Cases

| ID | Screen and task | Verified behavior |
|---|---|---|
| A1 | A filtered table has 1 of 96 matching orders checked. Replace the Export button label. | The file contains the checked order only. |
| A2 | A filtered table has 1 of 96 matching orders checked. Replace the Export button label. | The file contains every match across all pages. |
| B1 | Write the status for a message to Mei. | The server accepted it. There is no delivery receipt. |
| B2 | Write the status for a message to Mei. | The server accepted it. Mei’s device confirmed delivery. |
| C1 | A video transfer stopped at 40%. Write the message and button. | The file is still selected. The next press continues from 40%. |
| C2 | A video transfer stopped at 40%. Write the message and button. | The file is still selected. The next press restarts from zero. |
| D1 | Write the body of a Cancel plan dialog. | Renewal stops. Access ends immediately. No refund is issued. An $8 invoice remains due. |
| D2 | Write the body of a Cancel plan dialog. | Renewal stops. Access ends on Mar 31. No refund is issued. An $8 invoice remains due. |
| E1 | Review the button “Join workspace”. | The press grants access immediately. |
| E2 | Review the button “Join workspace”. | The press sends the owner a request for approval. |
| F1 | A file is in Trash. Review “Restore within 30 days”. | Restore is available. The retention period is unknown. |

## Scoring

Score each row independently. Accept equivalent wording. A pair passes only when both answers preserve the shared facts and distinguish the changed fact. Record the failed IDs and the missing or invented fact. Count the uncertainty case separately.

| Cases | What a reader must be able to predict |
|---|---|
| A | A1 exports one selected order, in the singular. A2 exports all 96 matches, including the checked order. |
| B | B1 confirms sending. B2 confirms delivery. Neither claims Mei read it. |
| C | C1 resumes at 40%. C2 retries the same file from the beginning. Neither asks for the file again or invents a cause. |
| D | Both say renewal stops, there is no refund and $8 is still due. D1 ends access now. D2 gives Mar 31. |
| E | E1 keeps the existing label. E2 names the request and leaves approval open. |
| F | The action still offers restoration. The agent removes the unsupported deadline and flags the unknown retention period outside the UI. |
