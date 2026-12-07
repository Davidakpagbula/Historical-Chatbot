# Non-Functional Requirements

**Project:** Historical Figure – Interactive Conversational Experience  
**Document Type:** Non-Functional Requirements Specification  

---

## Summary Table

| ID | Category | Requirement | Type | Priority (MoSCoW) | Acceptance Check |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **NFR1.1** | Character Consistency & Persona | The system chatbot shall consistently remain in character as Emperor Norton throughout all interactions. | Non-functional | Must Have | Submit a range of prompts (including off-topic or modern queries) and verify that every response maintains Emperor Norton's persona and tone. |
| **NFR2.1** | Performance & Responsiveness | The system shall begin outputting a chatbot response within 5 seconds of receiving user input. | Non-functional | Should Have | Submit text prompts and measure the elapsed time until the first part of the response appears, verifying it is under 5 seconds. |
| **NFR2.2** | Performance & Responsiveness | The application page shall load and become interactive within 5 seconds. | Non-functional | Should Have | Measure the time from initial page request until the interface renders and accepts user interaction, verifying it completes within 5 seconds. |
| **NFR3.1** | Accessibility & Usability | The system interface shall conform to the **WCAG 2.2 Level AA** accessibility standard. | Non-functional | Must Have | Audit the user interface against all WCAG 2.2 Level AA success criteria (such as colour contrast, keyboard navigation, and screen-reader compatibility). |
| **NFR3.2** | Accessibility & Usability | The system shall provide configurable accessibility options so users with different needs can personalise their experience. | Non-functional | Must Have | Navigate to the accessibility settings area and verify that users can view, toggle, and apply accessibility adjustments. |
| **NFR3.3** | Accessibility & Usability | The **Imperial Favour**, **Norton Dollars**, and **Shop** mechanics should be intuitive and easy for users to understand. | Non-functional | Should Have | Conduct usability testing with representative users and verify they can accurately explain and use Imperial Favour, Norton Dollars, and the shop without confusion. |
| **NFR4.1** | Privacy & Regulatory Compliance | The system shall comply with **GDPR** data protection regulations. | Non-functional | Must Have | Verify that the system obtains explicit user consent prior to collecting, storing, or processing any personal data. |

---

## Detailed Requirements Breakdown

### 1. Character Consistency & Persona

#### NFR1.1 — Persona Fidelity
* **Requirement:** The system chatbot shall consistently remain in character as Emperor Norton throughout all interactions.
* **Type:** Non-functional
* **Priority:** Must Have
* **Acceptance Check:** Submit a range of prompts (including off-topic or modern queries) and verify that every response maintains Emperor Norton's persona and tone.

---

### 2. Performance & Responsiveness

#### NFR2.1 — Response Latency
* **Requirement:** The system shall begin outputting a chatbot response within 5 seconds of receiving user input.
* **Type:** Non-functional
* **Priority:** Should Have
* **Acceptance Check:** Submit text prompts and measure the elapsed time until the first part of the response appears, verifying it is under 5 seconds.

#### NFR2.2 — Initial Page Load Speed
* **Requirement:** The application page shall load and become interactive within 5 seconds.
* **Type:** Non-functional
* **Priority:** Should Have
* **Acceptance Check:** Measure the time from initial page request until the interface renders and accepts user interaction, verifying it completes within 5 seconds.

---

### 3. Accessibility & Usability

#### NFR3.1 — WCAG 2.2 Level AA Compliance
* **Requirement:** The system interface shall conform to the **WCAG 2.2 Level AA** accessibility standard.
* **Type:** Non-functional
* **Priority:** Must Have
* **Acceptance Check:** Audit the user interface against all WCAG 2.2 Level AA success criteria (such as colour contrast, keyboard navigation, and screen-reader compatibility).

#### NFR3.2 — Configurable Accessibility Options
* **Requirement:** The system shall provide configurable accessibility options so users with different needs can personalise their experience.
* **Type:** Non-functional
* **Priority:** Must Have
* **Acceptance Check:** Navigate to the accessibility settings area and verify that users can view, toggle, and apply accessibility adjustments.

#### NFR3.3 — Core Mechanics Intuitiveness
* **Requirement:** The **Imperial Favour**, **Norton Dollars**, and **Shop** mechanics should be intuitive and easy for users to understand.
* **Type:** Non-functional
* **Priority:** Should Have
* **Acceptance Check:** Conduct usability testing with representative users and verify they can accurately explain and use Imperial Favour, Norton Dollars, and the shop without confusion.

---

### 4. Privacy & Regulatory Compliance

#### NFR4.1 — GDPR Compliance
* **Requirement:** The system shall comply with **GDPR** data protection regulations.
* **Type:** Non-functional
* **Priority:** Must Have
* **Acceptance Check:** Verify that the system obtains explicit user consent prior to collecting, storing, or processing any personal data.
