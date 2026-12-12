export interface AnswerOption {
  id: string;
  label: string;
  emoji: string;
  points: number;
  reaction: string;
  reactionEmoji: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  hint: string;
  options: [AnswerOption, AnswerOption, AnswerOption];
}

export interface PersonalityRank {
  min: number;
  max: number;
  name: string;
  emoji: string;
  description: string;
  roast: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: "read-receipt",
    category: "TEXTUAL ARCHAEOLOGY",
    prompt: "They left you on read for three days. What’s your next move?",
    hint: "The typing bubble is not a legally binding promise.",
    options: [
      { id: "read-1", label: "Assume life got busy. Go live mine.", emoji: "🌿", points: 0, reaction: "Grounded? In this economy? Respect.", reactionEmoji: "🧘" },
      { id: "read-2", label: "Study their story views like a detective.", emoji: "🔎", points: 5, reaction: "The evidence board has entered the chat.", reactionEmoji: "🕵️" },
      { id: "read-3", label: "Send “haha no worries” with absolutely worries.", emoji: "🫡", points: 10, reaction: "The laugh was brave. The subtext was louder.", reactionEmoji: "📣" },
    ],
  },
  {
    id: "green-flag",
    category: "PROFILE FORENSICS",
    prompt: "Their bio says “fluent in sarcasm, allergic to drama.” Your read?",
    hint: "A disclaimer is sometimes a trailer.",
    options: [
      { id: "flag-1", label: "Cute. I’ll ask what they actually enjoy.", emoji: "💬", points: 0, reaction: "Look at you, seeking context like a grown-up.", reactionEmoji: "👏" },
      { id: "flag-2", label: "That sentence has definitely started drama.", emoji: "🧐", points: 5, reaction: "The bio is already cross-examined.", reactionEmoji: "⚖️" },
      { id: "flag-3", label: "I love a red flag with good punctuation.", emoji: "🚩", points: 10, reaction: "You saw the warning label and asked for a sample.", reactionEmoji: "🧪" },
    ],
  },
  {
    id: "sometime",
    category: "CALENDAR DELUSIONS",
    prompt: "They say, “We should do this sometime.” You reply…",
    hint: "“Sometime” is not a date. It is a fog machine.",
    options: [
      { id: "time-1", label: "“Thursday or Saturday? I’m free.”", emoji: "📅", points: 0, reaction: "A specific plan. Some people fear your power.", reactionEmoji: "🗓️" },
      { id: "time-2", label: "“For sure!” and let the universe freestyle.", emoji: "🌌", points: 5, reaction: "The universe has poor calendar management.", reactionEmoji: "🪐" },
      { id: "time-3", label: "Start a shared Pinterest board for the wedding.", emoji: "💍", points: 10, reaction: "You heard “sometime” and opened a registry.", reactionEmoji: "🛒" },
    ],
  },
  {
    id: "ex-story",
    category: "GHOSTS OF WI-FI PAST",
    prompt: "An ex views your story at 2:17 a.m. What do you do?",
    hint: "The view count is not a summons from the universe.",
    options: [
      { id: "ex-1", label: "Nothing. The internet may continue existing.", emoji: "😌", points: 0, reaction: "Peace has entered the group chat.", reactionEmoji: "🕊️" },
      { id: "ex-2", label: "Post a song lyric with plausible deniability.", emoji: "🎶", points: 5, reaction: "Cryptic, but with excellent production value.", reactionEmoji: "🎧" },
      { id: "ex-3", label: "Draft “hope you’re well” and workshop it for an hour.", emoji: "📝", points: 10, reaction: "A three-word text is now a limited series.", reactionEmoji: "📺" },
    ],
  },
  {
    id: "brutal-honesty",
    category: "FIRST-DATE WEATHER",
    prompt: "They open with, “Just so you know, I’m brutally honest.”",
    hint: "Honesty can be kind. “Brutal” is doing a lot of work here.",
    options: [
      { id: "honest-1", label: "Ask what they mean, then listen.", emoji: "👂", points: 0, reaction: "Communication! The rare deluxe edition.", reactionEmoji: "💎" },
      { id: "honest-2", label: "Mentally note that “brutal” is a choice.", emoji: "📌", points: 5, reaction: "Quietly collecting data like a professional.", reactionEmoji: "📊" },
      { id: "honest-3", label: "Prepare a witness statement for the group chat.", emoji: "🧾", points: 10, reaction: "The group chat has been placed on standby.", reactionEmoji: "🚨" },
    ],
  },
  {
    id: "not-ready",
    category: "SUBTEXT SUBMARINE",
    prompt: "Someone says, “I’m not ready for a relationship.” You…",
    hint: "Believe the words. You are not a renovation project.",
    options: [
      { id: "ready-1", label: "Thank them for being clear and move on.", emoji: "🚪", points: 0, reaction: "A boundary respected. Extremely attractive behavior.", reactionEmoji: "✅" },
      { id: "ready-2", label: "Ask what they are looking for instead.", emoji: "🧭", points: 5, reaction: "Asking directly? Bold, refreshing, terrifying.", reactionEmoji: "🗣️" },
      { id: "ready-3", label: "Hear “not ready” and open a project plan.", emoji: "📋", points: 10, reaction: "You are not their emotional onboarding team.", reactionEmoji: "🧑‍💼" },
    ],
  },
  {
    id: "silence",
    category: "AWKWARDNESS OLYMPICS",
    prompt: "A first-date silence lands with the force of a dropped cymbal.",
    hint: "A pause is not a performance review.",
    options: [
      { id: "silence-1", label: "Ask a real question and let it breathe.", emoji: "🌬️", points: 0, reaction: "You survived a pause without narrating it.", reactionEmoji: "🏅" },
      { id: "silence-2", label: "Take a sip of water with Oscar-level focus.", emoji: "🥤", points: 5, reaction: "That water has never felt more observed.", reactionEmoji: "🎭" },
      { id: "silence-3", label: "Ask their most controversial opinion about soup.", emoji: "🍜", points: 10, reaction: "A high-risk question. A broth-based gamble.", reactionEmoji: "🎲" },
    ],
  },
  {
    id: "soft-launch",
    category: "SOCIAL MEDIA THEATER",
    prompt: "You’re seeing someone new. How does the soft launch go?",
    hint: "Their face is not a mandatory plot twist.",
    options: [
      { id: "launch-1", label: "Keep it private until we both feel good about it.", emoji: "🔒", points: 0, reaction: "Mutual comfort: the hottest filter.", reactionEmoji: "✨" },
      { id: "launch-2", label: "Post two coffees and let the comments investigate.", emoji: "☕", points: 5, reaction: "The internet has been given one crumb.", reactionEmoji: "🕵️‍♀️" },
      { id: "launch-3", label: "Crop a shoulder so mysterious it needs its own agent.", emoji: "🕶️", points: 10, reaction: "The shoulder has a stronger PR team than most brands.", reactionEmoji: "📸" },
    ],
  },
  {
    id: "overshare",
    category: "EMOTIONAL SIDE QUESTS",
    prompt: "You just overshared on date one. What’s the recovery plan?",
    hint: "You are allowed to be a person, not a podcast episode.",
    options: [
      { id: "share-1", label: "Laugh, take a breath, ask them something.", emoji: "🌼", points: 0, reaction: "A clean recovery. The room remains habitable.", reactionEmoji: "🌱" },
      { id: "share-2", label: "Say, “I come with bonus director’s commentary.”", emoji: "🎬", points: 5, reaction: "Self-awareness: now available in surround sound.", reactionEmoji: "🔊" },
      { id: "share-3", label: "Apologize, then add three footnotes.", emoji: "📚", points: 10, reaction: "The apology has a bibliography. Impressive.", reactionEmoji: "🤓" },
    ],
  },
  {
    id: "big-gesture",
    category: "GRAND GESTURE DEPARTMENT",
    prompt: "You want to make a sweet romantic gesture. What’s the move?",
    hint: "Thoughtful beats theatrical. Asking first is allowed.",
    options: [
      { id: "gesture-1", label: "Ask what would make their week better.", emoji: "💛", points: 0, reaction: "Care with a feedback loop. Delightful.", reactionEmoji: "🥹" },
      { id: "gesture-2", label: "Bring their favorite snack and check for allergies.", emoji: "🍪", points: 5, reaction: "Romance, but make it considerate and snackable.", reactionEmoji: "🍯" },
      { id: "gesture-3", label: "Build a playlist and analyze every thumbs-up.", emoji: "🎼", points: 10, reaction: "One thumbs-up. Twelve tabs of interpretation.", reactionEmoji: "🔬" },
    ],
  },
];

export const personalityRanks: PersonalityRank[] = [
  {
    min: 0,
    max: 9,
    name: "Emotionally House-Trained",
    emoji: "🪴",
    description: "You can feel a feeling without immediately turning it into a three-part investigation. Remarkable.",
    roast: "Your red flags are probably just a well-organized list of errands.",
  },
  {
    min: 10,
    max: 19,
    name: "Green-Flag Intern",
    emoji: "🌱",
    description: "You communicate in complete thoughts and leave room for other people to be people.",
    roast: "You are one emotionally available hobby away from becoming suspiciously well-adjusted.",
  },
  {
    min: 20,
    max: 29,
    name: "Soft Launch Specialist",
    emoji: "☕",
    description: "You keep things breezy, post one ambiguous beverage, and let the internet write fan fiction.",
    roast: "Your relationship status is currently a cropped ceramic mug.",
  },
  {
    min: 30,
    max: 39,
    name: "Minister of Double Meanings",
    emoji: "🗣️",
    description: "You can hear a normal sentence and locate at least four possible subplots.",
    roast: "Even “see you soon” gets a forensic timeline and a soundtrack.",
  },
  {
    min: 40,
    max: 49,
    name: "Situationship Treasurer",
    emoji: "🧾",
    description: "You track emotional deposits, missed plans, and the one time they used a period instead of an emoji.",
    roast: "Your spreadsheet has a tab called “vibes” and conditional formatting.",
  },
  {
    min: 50,
    max: 59,
    name: "CEO of Bad Decisions",
    emoji: "🕶️",
    description: "You have a vision, a questionable pitch deck, and absolutely no intention of consulting legal.",
    roast: "Your personal growth plan is mostly a rebrand of the same three decisions.",
  },
  {
    min: 60,
    max: 69,
    name: "Certified Text Archaeologist",
    emoji: "🧤",
    description: "You excavate old messages for tone, intent, punctuation, and clues that were never there.",
    roast: "The museum asked you to stop labeling every “lol” as a primary source.",
  },
  {
    min: 70,
    max: 79,
    name: "Chaos With Read Receipts",
    emoji: "📲",
    description: "Your heart is sincere. Your follow-up message arrives with a directors’ cut and bonus scenes.",
    roast: "You do not double-text. You release companion content.",
  },
  {
    min: 80,
    max: 89,
    name: "Galactic Menace",
    emoji: "👾",
    description: "You turn a casual crush into an interstellar event with lore, theories, and a merch concept.",
    roast: "NASA detected your feelings from orbit and asked them to lower the brightness.",
  },
  {
    min: 90,
    max: 99,
    name: "Final Boss of Questionable Decisions",
    emoji: "🐉",
    description: "You have defeated common sense, unlocked the bonus level, and still clicked “reply.”",
    roast: "Your inner circle has a group chat called “we love them, but.”",
  },
  {
    min: 100,
    max: 100,
    name: "Apocalypse’s Plus-One",
    emoji: "☄️",
    description: "Every answer was a plot twist. The dating gods have revoked your side-quest privileges.",
    roast: "You maxed out the chaos meter. Please collect your tiny trophy and hydrate.",
  },
];

export function calculateScore(answerPoints: number[]): number {
  const total = answerPoints.reduce((sum, points) => sum + points, 0);
  return Math.round((total / (quizQuestions.length * 10)) * 100);
}

export function getPersonalityRank(score: number): PersonalityRank {
  const boundedScore = Math.min(100, Math.max(0, score));
  const match = personalityRanks.find((rank) => boundedScore >= rank.min && boundedScore <= rank.max);
  const fallback = personalityRanks[0];
  if (!match && !fallback) throw new Error("No personality ranks are configured.");
  return match ?? fallback;
}

export function shuffleQuestions(
  questions: QuizQuestion[],
  random: () => number = Math.random,
): QuizQuestion[] {
  const shuffled = [...questions];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapWith = Math.floor(random() * (index + 1));
    const current = shuffled[index];
    const swap = shuffled[swapWith];
    if (current !== undefined && swap !== undefined) {
      shuffled[index] = swap;
      shuffled[swapWith] = current;
    }
  }
  return shuffled;
}