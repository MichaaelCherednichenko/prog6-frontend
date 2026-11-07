# Air freight frontend

React + TypeScript + Vite frontend for the air freight backend.

## Run

```
pnpm install
pnpm dev
```

The application runs on http://localhost:5173. The backend is expected on http://localhost:8080.

## Scripts

| Command | Purpose |
|---|---|
| `pnpm dev` | start the development server |
| `pnpm build` | type-check and build |
| `pnpm lint` | run eslint |

## Usability tests

The tests were run from the perspective of the two target users: a flight planner and a load planner. Each test used one of the Keycloak test users and the following test data, sent in through the cargo simulator:

- Flight HJ405 BRU - ATH on 2026-11-07, with six booked ULDs. Four ULDs go to ATH and two continue to SKG.
- Flight 3V112 BRU - LEJ on the same day.

For every task we noted:

- where the user hesitated
- what went wrong or was misread
- what worked well

### Test 1: find a flight

**Task:** "Find tonight's flight from Brussels to Athens and open it."

**Feedback:**

- Today's date is filled in by default, and the search is kept in the URL. Lowercase input and pressing Enter both work.
- The two airport fields were labelled "From" and "To". Next to the date field, they read like a time range ("from ... to ..."), not like airports.
- Typing "Athens" found nothing. The page only said "No flights match the current selection", so it was not clear that a three-letter IATA code was expected.
- Times were shown on a 12-hour clock (11:00 PM). Planners work with the 24-hour clock, and AM/PM is easy to misread around midnight.
- When the session had expired, the page showed only the word "Authenticating" while the browser was sent to the login page.

**Actions:**

- The fields are now called "Departure airport" and "Arrival airport". They show an example (e.g. BRU), convert input to uppercase and accept at most three letters.
- When no flights are found, the page now explains that airports are searched by their IATA code. It also says the date can be cleared to search every day.
- All times are shown on the 24-hour clock, through one shared formatter (`model/timeFormat.ts`).
- While the session is checked or the user is sent to log in, the page says "Checking your session..." or "Taking you to the login page...".

### Test 2: register a delay

**Task:** "HJ405 will leave 35 minutes late because the warehouse accepted cargo late (IATA code 23). Register the delay."

**Feedback:**

- The "Register delay" action was easy to find. Actions that are not allowed explain why they are disabled.
- After saving, the old time is shown struck through and the new estimate is shown in orange, which was clear.
- The dialog had no title, so it was not obvious which flight the delay was for. It also had no Cancel button, and the minutes field was already filled in with 15.
- The delay code was a long drop-down list. When the user typed "23" and pressed Enter, the list scrolled under the mouse pointer and "34 - Servicing equipment" was selected instead. The wrong code was saved without any warning that it was not the code the user meant.
- Before saving, the user could not see what the new estimated departure would be.
- In the list of delays, the side was shown in capitals ("DEPARTURE: 35 min, 23 - ...").

**Actions:**

- The dialog now has a title with the flight number, route and date, and a Cancel button. The minutes field starts empty and has focus.
- The delay code is now a searchable field. Typing "23" or a word such as "cargo" filters the list, and the code shown is the code that is saved.
- While the minutes are typed, the form shows the new estimated departure or arrival next to the current one.
- A delay is now listed as "Departure delay of 35 min, code 23: ...".

### Test 3: give a ULD a position

**Task:** "Load HJ405 so that every ULD is on board and the load can be declared final."

**Feedback:**

- The deck highlights worked as intended:
  - When an SKG container was put on EL behind an ATH container on CL, CL turned red ("Cannot be unloaded") and EL turned orange ("In the way").
  - The offloading check named both ULDs.
  - Clicking the finding highlighted both cells.
- Typing a position name such as "TR" in an open position list jumps to that position.
- Clicking a free cell on the deck did nothing except select it. Users expected to be able to place a ULD from the deck. Instead they had to use a list of up to 34 position names below the deck, and that open list covered the deck.
- Balancing the sides took mental arithmetic: the deck showed both side totals but not the difference. With only one side loaded, the check said the heavier side "may weigh at most 0.00 kg", which was confusing.

**Actions:**

- A ULD can now be placed from the deck:
  1. Click a ULD that has no position in the "Booked ULDs" table.
  2. Every free position on the deck gets a dashed outline, and a banner says which ULD is being placed. The banner has a Cancel button.
  3. Click a free position to place the ULD there. The position list in the table still works as before.
- Under the deck, the side totals now also say which side is heavier and by how much (for example "left side is 455 kg heavier").
- The wording of the lateral balance check with an empty side was noted for the backend. It was not changed, because the check itself is correct.
