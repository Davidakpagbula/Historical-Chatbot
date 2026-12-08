# Requirements Specification — Historical Figure: Interactive Conversational Experience

## Non-Functional Requirements

### Summary Table

| ID | Requirement | Type | Priority (MoSCoW) | Acceptance Check |
| :--- | :--- | :--- | :--- | :--- |
| **NFR1.1** | The system chatbot shall stay in character as Emperor Norton, maintaining consistent 19th-century diction and imperial tone across all interactions, Royal Treasury descriptions, and About page content. | Non-functional | Must Have | Write varied prompts across at least 10 turns and review the About proclamation and Royal Treasury copy to check that all text remains in character without modern breaks. |
| **NFR1.2** | All predefined historical decrees, dates, and biographical claims presented by the system shall be factually accurate to documented history. | Non-functional | Must Have | Cross-reference predefined dialogue branches, welcome banner references (e.g., Est. 1859, Bay Bridge, "Frisco"), and the About proclamation (1818–1880, Eureka Lodgings, Bummer and Lazarus) against verified historical sources. |
| **NFR2.1** | With the backend available, the system shall display deterministic replies within **5 seconds** and optional AI-generated replies within **10 seconds** of submission. If AI generation times out or fails, the system shall display its deterministic fallback. | Non-functional | Should Have | Across 10 trials, time from submission to visible reply for predefined and unmatched questions; verify the respective 5- and 10-second limits and fallback after an AI timeout or failure. |
| **NFR2.2** | The application shall load and become interactive within **5 seconds** on a standard broadband connection. | Non-functional | Should Have | Measure initial load time from opening the application to when the user can interact with the interface across three test runs. |
| **NFR3.1** | The system interface shall meet **WCAG 2.2 Level AA** across all pages and colour palettes, including keyboard operation, visible focus, sufficient contrast, and accessible names for controls and media. | Non-functional | Must Have | Combine automated accessibility checks with a manual audit of all pages and themes, including keyboard-only use, focus visibility, contrast, and screen-reader announcements for key controls and media. |
| **NFR3.2** | The system shall provide customisable visual and auditory accessibility options in **Imperial Settings**—**Royal Night Mode**, **Text Size** scaling (up to Extra Large 130%), and **Speak Decrees Aloud** with volume control—and apply them consistently across views. | Non-functional | Must Have | Change each option in Settings and verify visual options apply across all views, narration uses the selected volume, and preferences remain after a page reload. |
| **NFR4.1** | The system shall minimise and disclose data handling: keep the declared name, conversation history, Imperial Favour, and Norton Dollars in memory only; persist Settings preferences and owned Treasury items in browser storage; disclose before optional AI processing that unmatched questions containing a question mark may be sent with the user's title/display name and current Favour to Groq; and provide a control to clear stored Settings. | Non-functional | Must Have | Verify storage behavior after reload; when optional AI is configured, verify users are informed before the question, title/display name, and Favour are sent; use the clear-settings control and confirm persisted preferences and unlocks are removed. |
| **NFR4.2** | The system shall enforce input length limits of 300 characters for chat messages and 24 characters for citizen names, and render user-provided text as text rather than executable markup. | Non-functional | Must Have | Enter text beyond each limit and verify it is constrained; submit text resembling markup and verify it is displayed as text without executing. |
| **NFR5.1** | The user interface shall be responsive and render without horizontal scrolling or overlapping elements across mobile, tablet, and desktop screen sizes, including at **Extra Large (130%)** text scaling. | Non-functional | Should Have | Test all pages and the Royal Treasury panel at mobile (375 px), tablet (768 px), and desktop (1440 px) widths with 130% text scaling enabled and verify that all controls remain readable and usable. |
| **NFR5.2** | The application shall operate consistently across major modern web browsers (Chrome, Firefox, Safari, and Edge), gracefully degrading if voice synthesis is unsupported. | Non-functional | Should Have | Run a complete user session (name declaration, chatting, Treasury purchase, settings adjustment) in at least three browsers and verify consistent behaviour. |
| **NFR6.1** | The **Imperial Favour**, **Norton Dollars**, **Court Status**, **Imperial Title Builder**, and **Royal Treasury** mechanics should be intuitive and easy to understand for first-time users. | Non-functional | Should Have | Conduct usability testing with at least 5 users to verify that at least 80% understand what Imperial Favour, Norton Dollars, the Royal Treasury, and settings do without external help. |
| **NFR6.2** | The system shall handle backend and embedded-media failures without crashing: show backend availability within **10 seconds**, restore the online status after recovery, and keep reply text and chat usable when media or voice features are unavailable. | Non-functional | Should Have | Stop and restart the backend and verify the status changes to Offline and back within 10 seconds; simulate failed media and unavailable voice synthesis and verify the reply text and navigation remain usable with a clear fallback for failed media. |
---
*Table 2: Non-functional requirement table*

### Detailed Non-Functional Requirements Breakdown

#### 1. Persona & Historical Authenticity
*   **NFR1.1 — Consistent Character Persona** *(Must Have)*
    *   **Requirement:** The system chatbot shall stay in character as Emperor Norton, maintaining consistent 19th-century diction and imperial tone across all interactions, Royal Treasury descriptions, and About page content.
    *   **Acceptance Check:** Write varied prompts across at least 10 turns and review the About proclamation and Royal Treasury copy to check that all text remains in character without modern breaks.
*   **NFR1.2 — Historical Factual Accuracy** *(Must Have)*
    *   **Requirement:** All predefined historical decrees, dates, and biographical claims presented by the system shall be factually accurate to documented history.
    *   **Acceptance Check:** Cross-reference predefined dialogue branches, welcome banner references (e.g., Est. 1859, Bay Bridge, "Frisco"), and the About proclamation (1818–1880, Eureka Lodgings, Bummer and Lazarus) against verified historical sources.

#### 2. Performance & Responsiveness
*   **NFR2.1 — Response Latency** *(Should Have)*
    *   **Requirement:** With the backend available, the system shall display deterministic replies within 5 seconds and optional AI-generated replies within 10 seconds of submission. If AI generation times out or fails, the system shall display its deterministic fallback.
    *   **Acceptance Check:** Across 10 trials, time from submission to visible reply for predefined and unmatched questions; verify the respective 5- and 10-second limits and fallback after an AI timeout or failure.
*   **NFR2.2 — Initial Page Load Time** *(Should Have)*
    *   **Requirement:** The application shall load and become interactive within 5 seconds on a standard broadband connection.
    *   **Acceptance Check:** Measure initial load time from opening the application to when the user can interact with the interface across three test runs.

#### 3. Accessibility & Personalisation
*   **NFR3.1 — WCAG 2.2 Level AA Compliance** *(Must Have)*
    *   **Requirement:** The system interface shall meet WCAG 2.2 Level AA across all pages and colour palettes, including keyboard operation, visible focus, sufficient contrast, and accessible names for controls and media.
    *   **Acceptance Check:** Combine automated accessibility checks with a manual audit of all pages and themes, including keyboard-only use, focus visibility, contrast, and screen-reader announcements for key controls and media.
*   **NFR3.2 — Customisable Visual & Auditory Accessibility Settings** *(Must Have)*
    *   **Requirement:** The system shall provide customisable visual and auditory accessibility options in Imperial Settings—Royal Night Mode, Text Size scaling (up to Extra Large 130%), and Speak Decrees Aloud with volume control—and apply them consistently across views.
    *   **Acceptance Check:** Change each option in Settings and verify visual options apply across all views, narration uses the selected volume, and preferences remain after a page reload.

#### 4. Privacy & Input Handling
*   **NFR4.1 — Data Minimisation & Disclosure** *(Must Have)*
    *   **Requirement:** The system shall minimise and disclose data handling: keep the declared name, conversation history, Imperial Favour, and Norton Dollars in memory only; persist Settings preferences and owned Treasury items in browser storage; disclose before optional AI processing that unmatched questions containing a question mark may be sent with the user's title/display name and current Favour to Groq; and provide a control to clear stored Settings.
    *   **Acceptance Check:** Verify storage behavior after reload; when optional AI is configured, verify users are informed before the question, title/display name, and Favour are sent; use the clear-settings control and confirm persisted preferences and unlocks are removed.
*   **NFR4.2 — Input Length & Safe Rendering** *(Must Have)*
    *   **Requirement:** The system shall enforce input length limits of 300 characters for chat messages and 24 characters for citizen names, and render user-provided text as text rather than executable markup.
    *   **Acceptance Check:** Enter text beyond each limit and verify it is constrained; submit text resembling markup and verify it is displayed as text without executing.

#### 5. Compatibility & Layout Adaptability
*   **NFR5.1 — Multi-Viewport & Scaled Responsive Layout** *(Should Have)*
    *   **Requirement:** The user interface shall be responsive and render without horizontal scrolling or overlapping elements across mobile, tablet, and desktop screen sizes, including at Extra Large (130%) text scaling.
    *   **Acceptance Check:** Test all pages and the Royal Treasury panel at mobile (375 px), tablet (768 px), and desktop (1440 px) widths with 130% text scaling enabled and verify that all controls remain readable and usable.
*   **NFR5.2 — Cross-Browser Consistency** *(Should Have)*
    *   **Requirement:** The application shall operate consistently across major modern web browsers (Chrome, Firefox, Safari, and Edge), gracefully degrading if voice synthesis is unsupported.
    *   **Acceptance Check:** Run a complete user session (name declaration, chatting, Treasury purchase, settings adjustment) in at least three browsers and verify consistent behaviour.

#### 6. Usability & Reliability
*   **NFR6.1 — Intuitive Game & Customisation Mechanics** *(Should Have)*
    *   **Requirement:** The Imperial Favour, Norton Dollars, Court Status, Imperial Title Builder, and Royal Treasury mechanics should be intuitive and easy to understand for first-time users.
    *   **Acceptance Check:** Conduct usability testing with at least 5 users to verify that at least 80% understand what Imperial Favour, Norton Dollars, the Royal Treasury, and settings do without external help.
*   **NFR6.2 — Graceful Error Handling** *(Should Have)*
    *   **Requirement:** The system shall handle backend and embedded-media failures without crashing: show backend availability within 10 seconds, restore the online status after recovery, and keep reply text and chat usable when media or voice features are unavailable.
    *   **Acceptance Check:** Stop and restart the backend and verify the status changes to Offline and back within 10 seconds; simulate failed media and unavailable voice synthesis and verify the reply text and navigation remain usable with a clear fallback for failed media.
