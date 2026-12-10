import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HowToPlay from "./How_to_play.jsx";

describe("HowToPlay", () => {
  it("updates the guide when each feature is selected", async () => {
    const user = userEvent.setup();
    render(<HowToPlay />);

    const features = [
      ["Begin an audience", "Begin your audience"],
      ["Chat and prompts", "Continue the conversation"],
      ["Imperial Favour", "Mind the Emperor's favour"],
      ["Norton Dollars", "Earn and spend Norton Dollars"],
      ["Banishment and pardon", "Return from banishment"],
      ["Personalize settings", "Personalize your court"],
      ["Transcript and reset", "Save or reset the conversation"]
    ];

    for (const [label, heading] of features) {
      const featureButton = screen.getByRole("button", { name: label });
      await user.click(featureButton);

      expect(featureButton).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }
  });
});
