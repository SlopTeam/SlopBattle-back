---
name: grilling
description: "Grill the user relentlessly, in French, about a plan, decision, or idea. Use when they want to stress-test their thinking or use a 'grill' trigger phrase (grill me, grille-moi, cuisine-moi)."
---
 
Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.
 
## Language
 
Run the whole session in French: question titles, question bodies, recommended answers, and the final recap. This includes everything shown in the question UI: headers, option labels, and option descriptions. Address the user as "tu". Keep code, file paths, identifiers, and established technical terms in their original form rather than translating them.
 
## Rounds
 
Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.
 
Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.
 
## Asking the questions: UI first
 
**User preference:** the user wants to answer by clicking in the interactive question UI rather than typing in chat. Whenever the `question` tool is available and a question fits it, ask through it. Use the text format further down only for the questions that don't fit.
 
A question fits the UI when its answer is a choice among 2 to 4 distinct options you can each name in a few words. That covers most decisions, including a plain accept-or-reject of your recommendation. It doesn't fit when the answer is open-ended (a name, a number, a description, a list the user has to produce) or when there are more real options than the UI holds. Don't invent choices to squeeze an open question in, and don't drop a real option to make one fit: a question bent to the UI gets a worse answer than the same question asked in text.
 
Build each UI question like so:
 
- `header`: a short French tag for the decision, 12 characters at most.
- `question`: `Q<n> - <titre> : <corps>`. The UI replaces the chat text, so the body carries everything the user needs to decide.
- First option: your recommended answer, its label ending in `(Recommandé)`, its description saying why you recommend it.
- Other options: the real alternatives, each with a description of what choosing it entails.
- No "Autre" option: the UI already lets the user type their own answer.
- `multiple: true` when the options are not mutually exclusive.
 
The tool takes up to four questions per call. When the frontier is larger, keep going with further calls, related questions together, until the whole frontier of the round has been asked. If a question needs more background than fits in its body (a comparison, an excerpt, or concrete things better seen than described such as a code snippet, a layout, or a data shape), write that background in chat just before the call.
 
An answer typed into the UI's free-text field is an answer like any other, and often opens a branch you hadn't mapped. If the user skips or dismisses a question, it stays on the frontier: ask it again in the text format in the same round.
 
### Text format
 
Use this for the questions that don't fit the UI, and for every question when the `question` tool isn't available:
 
```
❓ **Q1** - **<titre de la question>**: <corps de la question, éventuellement plusieurs paragraphes, avec les choix possibles>
 
➡️ <ta réponse recommandée>
 
---
 
❓ **Q2** - **<titre de la question>**: <corps de la question, éventuellement plusieurs paragraphes, avec les choix possibles>
 
➡️ <ta réponse recommandée>
```
 
Word each text question so "oui" accepts your recommended answer.
 
In a round that mixes both, ask the UI questions first, then put the text questions in chat and end the turn. Keep one numbering across both so the recap can refer to any question by its number.
 
## Facts versus decisions
 
Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent to find it; don't ask the user for anything you could look up yourself. Don't block on it: a running exploration is an unsettled prerequisite, so only the questions downstream of it wait for the sub-agent to report; ask the rest of the frontier now. The _decisions_ are the user's: put each to them and wait.
 
## Ending the session
 
The session is done when the frontier is empty: every branch of the design tree visited, nothing left silently assumed. Write the recap in chat, then ask the user to confirm the shared understanding, through the `question` tool when it is available. Do not act on it until the user confirms you have reached a shared understanding. 