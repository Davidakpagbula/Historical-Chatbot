import { useState } from "react";
import "./How_to_play.css";

/**
 * @typedef {object} GuideFeature
 * @property {string} id Stable identifier used to select the feature.
 * @property {string} label Text shown in the feature list.
 * @property {string} title Heading displayed in the detail panel.
 * @property {string} description Summary of the feature.
 * @property {string[]} steps Instructions for using the feature.
 */

/** @type {GuideFeature[]} */
const guideFeatures = [
  {
    id: "court-scroll",
    label: "Court Scroll",
    title: "Reopen the welcome scroll",
    description:
      "The Court Scroll repeats the introductory proclamation and its essential rules.",
    steps: [
      "Select Court Scroll above the conversation to open it again.",
      "Select Enter the Court or the close button when you are ready to return."
    ]
  },
  {
    id: "audience",
    label: "Begin an audience",
    title: "Begin your audience",
    description:
      "Enter a name before speaking to the Emperor. Your name appears beside your messages, and you can change it at any time.",
    steps: [
      "Type your name in the field above the chat and select Declare.",
      "Use the Change button if you want to edit the name later."
    ]
  },
  {
    id: "conversation",
    label: "Chat and prompts",
    title: "Continue the conversation",
    description:
      "Write a message and send it to Emperor Norton. If you need an idea, use one of the suggested prompts beneath his latest reply.",
    steps: [
      "Select a prompt to send it as your next message, or type your own.",
      "The prompt suggestions may change with the topic of the conversation."
    ]
  },
  {
    id: "favour",
    label: "Imperial Favour",
    title: "Mind the Emperor's favour",
    description:
      "Imperial Favour reflects the Emperor's opinion of your conduct. Your messages can raise or lower it, and the meter shows your current standing.",
    steps: [
      "Keep an eye on the mood label and favour bar.",
      "If favour reaches zero, you are banished from the Empire.",
      "Never say “Frisco”: it costs 35 Favour and $25 Norton Dollars, and can cause banishment when your Favour is 35 or lower."
    ]
  },
  {
    id: "dollars",
    label: "Norton Dollars",
    title: "Earn and spend Norton Dollars",
    description:
      "You receive $10 Norton Dollars when you send a message. Certain interactions may adjust your balance.",
    steps: [
      "Your balance is displayed above the conversation.",
      "If banished, you can pay $30 for a pardon when your balance allows."
    ]
  },
  {
    id: "treasury",
    label: "Royal Treasury",
    title: "Shop at the Royal Treasury",
    description:
      "Spend Norton Dollars on Imperial Favour boosts, noble titles, and the Imperial Gold Regalia theme.",
    steps: [
      "Select Treasury beside your balance to see the available items and prices.",
      "Choose Buy when you have enough Norton Dollars. Permanent items you already own are marked Owned.",
      "Favour boosts take effect immediately, while purchased titles and the Gold Regalia theme are saved to your court."
    ]
  },
  {
    id: "banishment",
    label: "Banishment and pardon",
    title: "Return from banishment",
    description:
      "At zero Imperial Favour, the Emperor banishes you and disables the chat input. You may reset the conversation or purchase a Royal Pardon.",
    steps: [
      "Choose Reset to begin the audience again, or",
      "Select Pardon ($30) if you have enough Norton Dollars. The pardon restores favour to 35."
    ]
  },
  {
    id: "settings",
    label: "Personalize settings",
    title: "Personalize your court",
    description:
      "Open Settings to adjust the appearance and accessibility of the chat.",
    steps: [
      "Switch dark mode on or off and change the text size.",
      "Enable voice narration and adjust its volume.",
      "Choose an Imperial title for the name shown with your messages."
    ]
  },
  {
    id: "transcript",
    label: "Transcript and reset",
    title: "Save or reset the conversation",
    description:
      "The Settings page has tools for saving a copy of the chat or starting over.",
    steps: [
      "Select Save Transcript (.txt) to download the conversation.",
      "Select Reset Imperial Favour to clear the chat and restore the starting values."
    ]
  }
];

/** Renders the interactive feature guide. */
export default function HowToPlay() {
  const [selectedId, setSelectedId] = useState(guideFeatures[0].id);
  const selectedFeature = guideFeatures.find((feature) => feature.id === selectedId);

  return (
    <main className="how-to-play-page">
      <header className="how-to-play-header">
        <p className="how-to-play-eyebrow">A Citizen's Guide</p>
        <h1>How to Play</h1>
        <p>Learn the ways of the Imperial Court and make the most of your audience.</p>
      </header>

      <div className="how-to-play-layout">
        <nav className="how-to-play-navigation" aria-label="Guide features">
          <h2>Features</h2>
          <ul>
            {guideFeatures.map((feature) => (
              <li key={feature.id}>
                <button
                  type="button"
                  className={`how-to-play-link${selectedId === feature.id ? " active" : ""}`}
                  aria-pressed={selectedId === feature.id}
                  aria-controls="how-to-play-detail"
                  onClick={() => setSelectedId(feature.id)}
                >
                  {feature.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <article className="how-to-play-detail" id="how-to-play-detail" aria-live="polite">
          <p className="how-to-play-eyebrow">Imperial Guide</p>
          <h2>{selectedFeature.title}</h2>
          <p>{selectedFeature.description}</p>
          <ul>
            {selectedFeature.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </article>
      </div>
    </main>
  );
}
