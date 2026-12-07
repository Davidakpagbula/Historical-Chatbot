# Requirements Specification — Historical Figure: Interactive Conversational Experience

All **24 functional requirements** and **12 non-functional requirements** are organised logically by feature and quality area with consistent hierarchical numbering (`1.1`, `1.2`, `2.1`, etc.) and written without technical implementation details.

---

## Functional Requirements

### Summary Table

| ID | Requirement | Type | Priority (MoSCoW) | Acceptance Check |
| :--- | :--- | :--- | :--- | :--- |
| **FR1.1** | The system shall load Emperor Norton's predefined response rules and prompts from a structured knowledge base upon startup. | Functional | Must Have | Verify the application starts up and loads all dialogue rules without errors. |
| **FR1.2** | The user interface shall display up to three contextual suggested prompts with the latest Emperor response. Selecting a prompt shall submit it as a normal user message. | Functional | Must Have | Verify no more than three suggested prompts appear, then select one and confirm it is added as a user message and receives an Emperor response. |
| **FR1.3** | The chat interface shall display a chronological message log showing speaker names, avatar imagery, message bubbles, and timestamps for each exchange. | Functional | Must Have | Send multiple messages and verify that all entries appear in chronological order with clear speaker attribution and accurate timestamps. |
| **FR1.4** | The system shall evaluate free-text user input using keyword or pattern matching to route the user to relevant historical topics if they type instead of selecting predefined options. | Functional | Should Have | Type the word "bridge", "Congress", or "taxes" to verify that the character accurately jumps to Emperor Norton's real-world historical decrees. |
| **FR1.5** | The system shall detect the word "Frisco" in free-text entries and trigger an imperial reprimand, deduct 35 Imperial Favour points, and apply a $25 Norton Dollar penalty, clamped at a zero balance. | Functional | Should Have | Enter "Frisco" with sufficient balance and verify the reprimand appears, Imperial Favour decreases by 35 points, and the $25 penalty is applied alongside the normal message reward. |
| **FR1.6** | When no predefined response matches, the system shall return an in-character fallback. For unmatched questions containing a question mark, it may use an AI-generated reply when configured; if that service is unavailable or times out, it shall return the deterministic fallback. | Functional | Should Have | Submit unmatched text and verify an in-character reply; test an unmatched question with AI configured and verify either a generated reply or the deterministic fallback after a failure or timeout. |
| **FR1.7** | The system shall prevent empty or whitespace-only inputs from being submitted in either the chat bar or the citizen name declaration field. | Functional | Must Have | Attempt to submit blank text or spaces only in both inputs and verify that no empty messages or blank names are recorded. |
| **FR1.8** | The system should provide an optional **Speak Decrees Aloud** toggle in Settings that reads Emperor Norton's replies using synthesised voice narration, paired with an adjustable **Voice Volume** slider (0%–100%). | Functional | Should Have | Enable "Speak Decrees Aloud", adjust the volume slider (e.g., to 40%), send a message, and verify that Emperor Norton's reply is spoken aloud at the selected volume. |
| **FR1.9** | For predefined replies with associated media, the chat interface shall display the image or YouTube video alongside the reply. Images shall have alternative text and captions, and video embeds shall have accessible titles; media failure shall not prevent the reply text or chat from being used. | Functional | Should Have | Trigger an image reply and a video reply; verify the image alternative text and caption, the video title, and that the text reply and chat remain usable if media fails to load or play. |
| **FR2.1** | The system shall allow the user to declare their citizen name via a dedicated input control—displaying it beside their messages—and provide a **Change** control so the user can edit their name at any time. | Functional | Should Have | Type a name, select "Declare", verify it appears beside user messages, then select "Change" and confirm the name can be updated mid-session. |
| **FR2.2** | The system shall track and display a player's status (**Norton Dollars** and **Imperial Favour**, including percentage, progress bar, and mood label), which dynamically updates depending on user dialogue selections. | Functional | Must Have | Choose a disrespectful option (e.g., telling him that he is not an emperor); verify the status values, progress bar, and mood label update and trigger a defensive response. |
| **FR2.3** | The character's conversational behaviour and mood tier label should change depending on the Imperial Favour level. | Functional | Should Have | Enter the same message at different points on the Imperial Favour meter (e.g., saying "hi" at 50% Pleased versus 90% or 10%) to verify the change in tone and mood tier. |
| **FR2.4** | The system shall display a live court status indicator (e.g., **In Court** vs **Banished**) and restrict standard dialogue if Imperial Favour drops to 0%, allowing the user to buy themselves out of banishment with Norton Dollars. | Functional | Should Have | Reduce Imperial Favour to 0%, verify the status indicator updates to banished and locks chat, and confirm an option is available to buy a pardon. |
| **FR2.5** | **Future work:** The user interface may provide an "Imperial Certificate" or pop-up notification when the user reaches a defined conversational milestone or maximum Imperial Favour. This is not part of the current release. | Functional | Could Have | Not applicable to the current release. If implemented, complete the defined milestone and verify that its notification appears. |
| **FR3.1** | The system shall provide a toggleable **Royal Treasury** panel—accessible via the status bar (**Treasury** / **Hide Treasury** / **Close**)—displaying the user's available Norton Dollars and disabling purchase buttons whenever an item's price exceeds the current balance. | Functional | Should Have | Open the Royal Treasury when balance is $0 and verify all purchase buttons are disabled; earn Norton Dollars and verify items at or below the balance become purchasable and deduct the exact price upon purchase. |
| **FR3.2** | The Royal Treasury shall offer consumable favour-boosting tributes (such as *Royal Tribute (+20 Favour)* and *Biscuits for Bummer & Lazarus (+15 Favour)*) that immediately increase Imperial Favour upon purchase. | Functional | Should Have | Purchase "Biscuits for Bummer & Lazarus" ($15) or "Royal Tribute" ($20) in the Royal Treasury and verify that Imperial Favour increases by the stated amount (+15% or +20%) while Norton Dollars decrease accordingly. |
| **FR3.3** | The Royal Treasury shall offer permanent unlockables—including exclusive court titles (such as *Grand Duke of Alcatraz* and *Lord High Admiral of the Bay*) and the *Imperial Gold Regalia Theme*—that transition to an **Owned** state upon purchase to prevent duplicate buying. | Functional | Should Have | Purchase a title or the Imperial Gold Regalia Theme in the Royal Treasury and verify its button updates to "Owned" and cannot be repurchased. |
| **FR3.4** | The system shall allow users to equip unlocked themes and assemble custom noble titles in **Imperial Settings**—specifically toggling the **Imperial Gold Regalia** theme and combining title prefixes and suffixes in the **Imperial Title Builder**—reflecting active selections across the court interface. | Functional | Should Have | Unlock the Imperial Gold Regalia Theme and a court title in the Royal Treasury, enable the theme and select title components in Settings, and verify both updates appear in the main chat view. |
| **FR4.1** | The system shall provide an interactive **How to Play** guide featuring a selectable list of core mechanics (*Begin an audience*, *Chat and prompts*, *Imperial Favour*, *Norton Dollars*, *Banishment and pardon*, *Personalize settings*, and *Transcript and reset*) that displays step-by-step instructions for each selected topic. | Functional | Must Have | Navigate to How to Play, select each of the seven feature tabs in the Features list, and verify that the Imperial Guide panel updates with clear instructions for each topic. |
| **FR4.2** | The system shall provide an **About** page (*Imperial Proclamation*) presenting an in-character historical biography of Emperor Norton covering his life, decrees, and legacy in San Francisco. | Functional | Must Have | Navigate to the About page and verify that the complete historical proclamation displays clearly and legibly. |
| **FR5.1** | The system shall provide persistent top-level navigation controls allowing users to move between **Home**, **How to Play**, **About**, and **Settings**. | Functional | Must Have | Select every top-bar navigation link from each view and verify that the target page loads cleanly without broken routes. |
| **FR5.2** | The system shall retain active session state when navigating between views. After a page reload, Settings preferences and owned Treasury items shall persist; the declared name, conversation history, Imperial Favour, Norton Dollars, and banishment state shall return to their defaults. | Functional | Must Have | Change session state and Settings, navigate between views and verify it remains; reload the page and verify preferences and owned items remain while the name, conversation, favour, dollars, and banishment reset. |
| **FR5.3** | The system shall allow users to download a plain-text (`.txt`) transcript containing conversation messages in display order with sender labels and message text. Timestamps and media are not included. | Functional | Should Have | Exchange several messages, download the transcript from Settings, and verify the file contains each message in order with the correct sender and text, without timestamps or media. |
| **FR5.4** | The Home and Settings views shall provide reset controls that clear conversation history, restore Imperial Favour to 50% and Norton Dollars to $0, and lift banishment, while retaining the declared name, unlocked Treasury items, and Settings preferences. | Functional | Should Have | Change the conversation and game state, activate each reset control, and verify the conversation and listed game values reset while the declared name, unlocks, and preferences remain unchanged. |

---

### Detailed Functional Requirements Breakdown

#### 1. Dialogue, Voice & Conversational Interaction
*   **FR1.1 — Dialogue Content Initialisation** *(Must Have)*
    *   **Requirement:** The system shall load Emperor Norton's predefined response rules and prompts from a structured knowledge base upon startup.
    *   **Acceptance Check:** Verify the application starts up and loads all dialogue rules without errors.
*   **FR1.2 — Contextual Suggested Prompts** *(Must Have)*
    *   **Requirement:** The user interface shall display up to three contextual suggested prompts with the latest Emperor response. Selecting a prompt shall submit it as a normal user message.
    *   **Acceptance Check:** Verify no more than three suggested prompts appear, then select one and confirm it is added as a user message and receives an Emperor response.
*   **FR1.3 — Chronological Message Log & Attribution** *(Must Have)*
    *   **Requirement:** The chat interface shall display a chronological message log showing speaker names, avatar imagery, message bubbles, and timestamps for each exchange.
    *   **Acceptance Check:** Send multiple messages and verify that all entries appear in chronological order with clear speaker attribution and accurate timestamps.
*   **FR1.4 — Free-Text Historical Topic Routing** *(Should Have)*
    *   **Requirement:** The system shall evaluate free-text user input using keyword or pattern matching to route the user to relevant historical topics if they type instead of selecting predefined options.
    *   **Acceptance Check:** Type the word "bridge", "Congress", or "taxes" to verify that the character accurately jumps to Emperor Norton's real-world historical decrees.
*   **FR1.5 — Taboo Phrase Detection ("Frisco")** *(Should Have)*
    *   **Requirement:** The system shall detect the word "Frisco" in free-text entries and trigger an imperial reprimand, deduct 35 Imperial Favour points, and apply a $25 Norton Dollar penalty, clamped at a zero balance.
    *   **Acceptance Check:** Enter "Frisco" with sufficient balance and verify the reprimand appears, Imperial Favour decreases by 35 points, and the $25 penalty is applied alongside the normal message reward.
*   **FR1.6 — Deterministic and Optional AI Fallback** *(Should Have)*
    *   **Requirement:** When no predefined response matches, the system shall return an in-character fallback. For unmatched questions containing a question mark, it may use an AI-generated reply when configured; if that service is unavailable or times out, it shall return the deterministic fallback.
    *   **Acceptance Check:** Submit unmatched text and verify an in-character reply; test an unmatched question with AI configured and verify either a generated reply or the deterministic fallback after a failure or timeout.
*   **FR1.7 — Empty Input Prevention** *(Must Have)*
    *   **Requirement:** The system shall prevent empty or whitespace-only inputs from being submitted in either the chat bar or the citizen name declaration field.
    *   **Acceptance Check:** Attempt to submit blank text or spaces only in both inputs and verify that no empty messages or blank names are recorded.
*   **FR1.8 — Synthesised Voice Narration & Volume Control** *(Should Have)*
    *   **Requirement:** The system should provide an optional Speak Decrees Aloud toggle in Settings that reads Emperor Norton's replies using synthesised voice narration, paired with an adjustable Voice Volume slider (0%–100%).
    *   **Acceptance Check:** Enable "Speak Decrees Aloud", adjust the volume slider (e.g., to 40%), send a message, and verify that Emperor Norton's reply is spoken aloud at the selected volume.
*   **FR1.9 — Associated Image and Video Replies** *(Should Have)*
    *   **Requirement:** For predefined replies with associated media, the chat interface shall display the image or YouTube video alongside the reply. Images shall have alternative text and captions, and video embeds shall have accessible titles; media failure shall not prevent the reply text or chat from being used.
    *   **Acceptance Check:** Trigger an image reply and a video reply; verify the image alternative text and caption, the video title, and that the text reply and chat remain usable if media fails to load or play.

#### 2. Player Status, Favour & Milestones
*   **FR2.1 — Citizen Name Declaration & Editing** *(Should Have)*
    *   **Requirement:** The system shall allow the user to declare their citizen name via a dedicated input control—displaying it beside their messages—and provide a Change control so the user can edit their name at any time.
    *   **Acceptance Check:** Type a name, select "Declare", verify it appears beside user messages, then select "Change" and confirm the name can be updated mid-session.
*   **FR2.2 — Player Status Tracking** *(Must Have)*
    *   **Requirement:** The system shall track and display a player's status (Norton Dollars and Imperial Favour, including percentage, progress bar, and mood label), which dynamically updates depending on user dialogue selections.
    *   **Acceptance Check:** Choose a disrespectful option (e.g., telling him that he is not an emperor); verify the status values, progress bar, and mood label update and trigger a defensive response.
*   **FR2.3 — Favour-Driven Character Behaviour** *(Should Have)*
    *   **Requirement:** The character's conversational behaviour and mood tier label should change depending on the Imperial Favour level.
    *   **Acceptance Check:** Enter the same message at different points on the Imperial Favour meter (e.g., saying "hi" at 50% Pleased versus 90% or 10%) to verify the change in tone and mood tier.
*   **FR2.4 — Court Status & Banishment Redemption** *(Should Have)*
    *   **Requirement:** The system shall display a live court status indicator (e.g., In Court vs Banished) and restrict standard dialogue if Imperial Favour drops to 0%, allowing the user to buy themselves out of banishment with Norton Dollars.
    *   **Acceptance Check:** Reduce Imperial Favour to 0%, verify the status indicator updates to banished and locks chat, and confirm an option is available to buy a pardon.
*   **FR2.5 — Future Imperial Certificate Notification** *(Could Have; Future Work)*
    *   **Requirement:** The user interface may provide an "Imperial Certificate" or pop-up notification when the user reaches a defined conversational milestone or maximum Imperial Favour. This is not part of the current release.
    *   **Acceptance Check:** Not applicable to the current release. If implemented, complete the defined milestone and verify that its notification appears.

#### 3. Royal Treasury & Customisation
*   **FR3.1 — Royal Treasury Panel & Balance Validation** *(Should Have)*
    *   **Requirement:** The system shall provide a toggleable Royal Treasury panel displaying the user's available Norton Dollars, disabling purchase buttons for items exceeding the current balance, and marking purchased permanent items as Owned.
    *   **Acceptance Check:** Open the Royal Treasury, verify unaffordable items cannot be purchased, buy an affordable item, and confirm the balance updates and permanent items display "Owned".
*   **FR3.2 — Favour-Boosting Treasury Offerings** *(Should Have)*
    *   **Requirement:** The system shall allow users to purchase favour-boosting offerings in the Royal Treasury (such as *Royal Tribute* and *Biscuits for Bummer & Lazarus*) that immediately increase Imperial Favour by the stated amount.
    *   **Acceptance Check:** Purchase *Royal Tribute (+20 Favour)* or *Biscuits for Bummer & Lazarus (+15 Favour)* and verify that Imperial Favour increases immediately by the exact bonus.
*   **FR3.3 — Purchasable Noble Titles & Imperial Title Builder** *(Should Have)*
    *   **Requirement:** The system shall allow users to purchase exclusive noble titles in the Royal Treasury (such as *Grand Duke of Alcatraz* and *Lord High Admiral of the Bay*) and assemble custom titles using the Imperial Title Builder in Settings.
    *   **Acceptance Check:** Purchase a noble title in the Royal Treasury, open Imperial Settings, select title components in the Imperial Title Builder, and verify the active title updates.
*   **FR3.4 — Unlockable Imperial Gold Regalia Theme** *(Should Have)*
    *   **Requirement:** The system shall allow users to purchase the Imperial Gold Regalia Theme in the Royal Treasury and toggle it on or off within Imperial Settings to gild the interface in royal gold.
    *   **Acceptance Check:** Verify that "Imperial Gold Regalia" cannot be enabled until purchased in the Royal Treasury, then purchase and toggle it on to confirm the interface updates to the gold theme.

#### 4. Help & Historical Information Pages
*   **FR4.1 — Interactive How to Play Guide** *(Must Have)*
    *   **Requirement:** The system shall provide an interactive How to Play guide featuring a selectable list of core mechanics (*Begin an audience*, *Chat and prompts*, *Imperial Favour*, *Norton Dollars*, *Banishment and pardon*, *Personalize settings*, and *Transcript and reset*) that displays step-by-step instructions for each selected topic.
    *   **Acceptance Check:** Navigate to How to Play, select each of the seven feature tabs in the Features list, and verify that the Imperial Guide panel updates with clear instructions for each topic.
*   **FR4.2 — Emperor Norton Historical About Page** *(Must Have)*
    *   **Requirement:** The system shall provide an About page (*Imperial Proclamation*) presenting an in-character historical biography of Emperor Norton covering his life, decrees, and legacy in San Francisco.
    *   **Acceptance Check:** Navigate to the About page and verify that the complete historical proclamation displays clearly and legibly.

#### 5. Navigation, Data Export & Session Management
*   **FR5.1 — Persistent Top-Level Navigation** *(Must Have)*
    *   **Requirement:** The system shall provide persistent top-level navigation controls allowing users to move between Home, How to Play, About, and Settings.
    *   **Acceptance Check:** Select every top-bar navigation link from each view and verify that the target page loads cleanly without broken routes.
*   **FR5.2 — Cross-View Session Persistence** *(Must Have)*
    *   **Requirement:** The system shall retain active session state when navigating between views. After a page reload, Settings preferences and owned Treasury items shall persist; the declared name, conversation history, Imperial Favour, Norton Dollars, and banishment state shall return to their defaults.
    *   **Acceptance Check:** Change session state and Settings, navigate between views and verify it remains; reload the page and verify preferences and owned items remain while the name, conversation, favour, dollars, and banishment reset.
*   **FR5.3 — Plain-Text Transcript Export** *(Should Have)*
    *   **Requirement:** The system shall allow users to download a plain-text (.txt) transcript containing conversation messages in display order with sender labels and message text. Timestamps and media are not included.
    *   **Acceptance Check:** Exchange several messages, download the transcript from Settings, and verify the file contains each message in order with the correct sender and text, without timestamps or media.
*   **FR5.4 — Conversation and Game-State Reset** *(Should Have)*
    *   **Requirement:** The Home and Settings views shall provide reset controls that clear conversation history, restore Imperial Favour to 50% and Norton Dollars to $0, and lift banishment, while retaining the declared name, unlocked Treasury items, and Settings preferences.
    *   **Acceptance Check:** Change the conversation and game state, activate each reset control, and verify the conversation and listed game values reset while the declared name, unlocks, and preferences remain unchanged.
