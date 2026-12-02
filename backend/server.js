const express = require('express');
const cors = require('cors');
require('dotenv').config();
const {
  predefinedResponses,
  defaultSuggestions,
  contextualSuggestions
} = require('./responses');

const app = express();
app.use(cors());
app.use(express.json());

/**
 * Matches a keyword as a whole word, ignoring case and escaping regex characters.
 * @param {string} text Message text to search.
 * @param {string} keyword Keyword to find.
 * @returns {boolean} Whether the text contains the keyword.
 */
function matchesKeyword(text, keyword) {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(text);
}

/**
 * Selects up to three suggestions for the message's topic, or the defaults.
 * @param {string} message Message used to determine the topic.
 * @returns {string[]} Suggested follow-up prompts.
 */
function getSuggestions(message) {
  const topic = contextualSuggestions.find((suggestionSet) =>
    suggestionSet.keywords.some((keyword) => matchesKeyword(message, keyword))
  );
  return (topic?.prompts || defaultSuggestions).slice(0, 3);
}

/**
 * Reports whether the Express service is running.
 * @route GET /
 * @returns {{status: string}} Service status.
 */
app.get('/', (req, res) => {
  res.json({ status: 'online' });
});

/**
 * Returns the starter prompts shown before the first chat reply.
 * @route GET /api/suggestions
 * @returns {{suggestions: string[]}} Up to three default prompts.
 */
app.get('/api/suggestions', (req, res) => {
  res.json({ suggestions: defaultSuggestions.slice(0, 3) });
});

/**
 * Processes a chat message and returns the reply, updated game state, and suggestions.
 * @route POST /api/chat
 * @param {import('express').Request} req Request body may include message, userName, courtTitle, imperialFavour, and nortonDollars.
 * @param {import('express').Response} res Response containing the reply and updated state.
 * @returns {Promise<void>}
 */
app.post('/api/chat', async (req, res) => {
  const {
    message = '',
    userName = 'Citizen',
    courtTitle = '',
    imperialFavour = 50,
    nortonDollars = 0
  } = req.body;

  const fullTitle = courtTitle ? `${courtTitle} ${userName}` : userName;
  let updatedFavour = imperialFavour;
  let updatedDollars = nortonDollars;

  if (updatedFavour <= 0) {
    return res.json({
      reply: `Silence! You are BANISHED from the Empire, ${fullTitle}. Pay $30 Norton Dollars for a Royal Pardon or reset your audience.`,
      imperialFavour: 0,
      nortonDollars: updatedDollars,
      banished: true,
      suggestions: []
    });
  }

  const match = predefinedResponses.find((entry) =>
    entry.keywords.some((word) => matchesKeyword(message, word))
  );

  if (match) {
    updatedFavour = Math.max(0, Math.min(100, updatedFavour + (match.favourChange || 0)));
    updatedDollars = Math.max(0, updatedDollars + (match.dollarChange || 0));

    if (updatedFavour === 0) {
  const banishedReply = `${match.reply} ENOUGH! Your Imperial Favour has fallen to zero. You are hereby BANISHED from San Francisco!`.replaceAll('{name}', fullTitle);
  return res.json({
    reply: banishedReply,
    imperialFavour: 0,
    nortonDollars: updatedDollars,
    banished: true,
    suggestions: []
    });
    }

    let chosenReply = match.reply;
    if (updatedFavour >= 75 && match.highFavourReply) {
      chosenReply = match.highFavourReply;
    } else if (updatedFavour <= 30 && match.lowFavourReply) {
      chosenReply = match.lowFavourReply;
    }

    chosenReply = chosenReply.replaceAll('{name}', fullTitle);

    return res.json({
      reply: chosenReply,
      imperialFavour: updatedFavour,
      nortonDollars: updatedDollars,
      banished: false,
      suggestions: getSuggestions(message)
    });
  }

  const fallbackReply =
    updatedFavour >= 75
      ? `An intriguing thought, dear ${fullTitle}, though the Royal Archives hold no decree on "${message}". Ask me of the Bay Bridge, Congress, or my noble hounds!`
      : updatedFavour <= 30
      ? `The Emperor grows weary of riddles like "${message}", ${fullTitle}. Speak plainly or risk banishment.`
      : `The Emperor is... UNSURE of what to say in response to "${message}", ${fullTitle}. Try asking about the Bay Bridge, Congress, or Queen Victoria!`;

  res.json({
    reply: fallbackReply,
    imperialFavour: updatedFavour,
    nortonDollars: updatedDollars,
    banished: false,
    suggestions: getSuggestions(message)
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
