export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  coverGradient: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "build-a-morning-routine-that-sticks",
    title: "Build a Morning Routine That Actually Sticks",
    excerpt:
      "Small, repeatable steps beat ambitious resets. Here is a framework you can adapt without burning out by Wednesday.",
    date: "2026-04-18",
    readTime: "6 min read",
    category: "Wellness",
    coverGradient: "from-amber-100 via-orange-50 to-rose-100",
    content: [
      "Most morning routines fail because they try to change everything at once. You do not need a two-hour block, cold plunges, or a perfect checklist. You need a sequence that is so small it feels almost too easy—and then you protect that sequence like an appointment with yourself.",
      "Start with one anchor habit: something you already do (make coffee, open the blinds) and attach a single new behavior to it. For example, after you start the kettle, you write three lines in a journal. The habit is not the journaling; the habit is “after kettle, I sit for ninety seconds.” Consistency builds the identity of someone who shows up.",
      "Stack gradually. Week two might add two minutes of stretching or a short walk before email. The goal is not optimization on day one; it is proof that you can repeat the pattern. Miss a day? Resume at the smallest version. Shame is what kills routines, not missed alarms.",
      "Finally, design your environment: clothes ready, phone on a different surface, one clear surface for your notebook. Friction is the silent enemy of new habits. Lower it, and your morning stops being a debate and becomes a gentle default.",
    ],
  },
  {
    slug: "how-to-read-more-without-guilt",
    title: "How to Read More Without the Guilt",
    excerpt:
      "Reading is not a contest. These habits help you finish more books while enjoying the ones you choose.",
    date: "2026-04-12",
    readTime: "5 min read",
    category: "Lifestyle",
    coverGradient: "from-sky-100 via-indigo-50 to-violet-100",
    content: [
      "Social media often frames reading as a productivity metric: pages per day, books per year. That mindset turns a restorative activity into homework. If you want to read more, start by releasing the scoreboard.",
      "Carry one book everywhere—in your bag, on your phone as an ebook, or both. Replace the default scroll: waiting in line, five minutes before sleep, the first sip of coffee. These micro-sessions add up faster than occasional marathon attempts.",
      "Quit books you are not enjoying. Life is too short for obligation reading unless it is truly required. Abandoning a mediocre book frees attention for something you will actually remember.",
      "Try alternating formats: audiobooks while walking, print when you want focus, digital when traveling. The medium matters less than continuity. Reading is still reading when it fits your real life.",
    ],
  },
  {
    slug: "simple-home-network-checkup",
    title: "A Simple Home Network Checkup Anyone Can Do",
    excerpt:
      "You do not need to be an IT pro to improve security and speed at home. Walk through this short checklist.",
    date: "2026-04-05",
    readTime: "7 min read",
    category: "Technology",
    coverGradient: "from-emerald-100 via-teal-50 to-cyan-100",
    content: [
      "Home networks collect dust in the background until something breaks. A yearly checkup prevents surprises and often improves performance without new hardware.",
      "First, update your router firmware and change the default admin password if you never did. Use a long passphrase for Wi‑Fi—not a short word with numbers tacked on. If your router supports a guest network, enable it for visitors and smart devices that do not need access to your computers.",
      "Second, audit connected devices. Most router apps show a device list. Remove anything unfamiliar after checking with housemates. Rename devices you recognize so the list stays readable.",
      "Third, place the router centrally and elevated. Walls and metal shelves absorb signal. If one room is always weak, a modest mesh node or wired access point beats endless reboots.",
      "Finally, back up important files off-site. Good network hygiene includes knowing what you would lose in a hardware failure. Cloud storage or an encrypted external drive takes minutes to set up and years to appreciate.",
    ],
  },
  {
    slug: "writing-emails-people-respond-to",
    title: "Writing Emails People Actually Respond To",
    excerpt:
      "Clarity and respect for the reader’s time go further than clever subject lines. Use this structure for better replies.",
    date: "2026-03-28",
    readTime: "5 min read",
    category: "Work",
    coverGradient: "from-stone-200 via-neutral-100 to-zinc-100",
    content: [
      "Busy people scan. Your first sentence should say what you need and why it matters to them. Avoid throat-clearing intros like “I hope this finds you well” unless you truly mean it; jump to the request.",
      "One email, one main question. If you have three unrelated items, consider separate messages or a numbered list with clear headers. Recipients triage faster when structure is obvious.",
      "Propose defaults. Instead of “let me know when you are free,” offer two time windows or a scheduling link. Defaults reduce cognitive load and speed decisions.",
      "End with a precise next step: who does what by when. Even informal messages benefit from a single closing line that clarifies ownership. You will get more replies, faster, with less follow-up ping-pong.",
    ],
  },
  {
    slug: "seasonal-cooking-without-recipe-anxiety",
    title: "Seasonal Cooking Without Recipe Anxiety",
    excerpt:
      "Learn a few flexible templates—sheet pans, grain bowls, simple soups—and let the market decide the ingredients.",
    date: "2026-03-20",
    readTime: "6 min read",
    category: "Food",
    coverGradient: "from-lime-100 via-green-50 to-emerald-50",
    content: [
      "Recipes are maps, not contracts. If you treat them as rigid scripts, grocery gaps become stress. Templates are looser: a ratio, a technique, a flavor direction.",
      "A reliable weeknight pattern is protein + vegetable + high heat. Toss everything in oil, salt, and one spice blend you like, then roast until caramelized. The exact vegetables change with the season; the method stays the same.",
      "Soups forgive almost everything. Sauté aromatics, add broth, simmer chopped produce until tender, blend or leave chunky. Finish with acid—lemon, vinegar, yogurt—to lift flat flavors.",
      "Keep a short pantry: good oil, salt, a few dried herbs, grains or pasta, stock cubes or bouillon. Fresh produce rotates; the pantry anchors. Shopping becomes “what looks good today” instead of a scavenger hunt for obscure items.",
    ],
  },
  {
    slug: "sleep-and-screens-a-practical-boundary",
    title: "Sleep and Screens: A Practical Boundary",
    excerpt:
      "You do not need a digital detox. Small boundaries around light and timing can noticeably improve rest.",
    date: "2026-03-12",
    readTime: "6 min read",
    category: "Wellness",
    coverGradient: "from-violet-200 via-purple-100 to-fuchsia-100",
    content: [
      "Screens are not evil; they are stimulating. The issue is using them in ways that delay sleep onset—bright light, infinite feeds, emotional threads at midnight.",
      "Pick a wind-down window, even thirty minutes, where the phone charges outside the bedroom. Not as punishment—as a signal that the day’s input has ended. Replace scrolling with something low-stimulation: paper book, stretch, light tidying.",
      "If you must use a device, enable night modes and reduce brightness, but know they are partial fixes. Content matters: video calls and stressful email activate you more than dim pixels alone.",
      "Track sleep for a week after a change. Subjective feeling matters, but so does consistency of wake time. A stable wake time anchors circadian rhythm better than perfect evenings alone.",
    ],
  },
];

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return posts.map((p) => p.slug);
}
