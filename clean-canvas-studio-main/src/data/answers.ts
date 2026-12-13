/** One page per question people search for. The first paragraph answers it; everything after is proof. */
import type { ANSWER_PATHS } from "./answer-paths";

export type Answer = {
  path: (typeof ANSWER_PATHS)[number];
  question: string;
  /** Search title, up to about 60 characters. */
  title: string;
  description: string;
  short: string;
  sections: { h: string; p?: string; list?: string[] }[];
  proof: { label: string; to: string };
  cta: { label: string; to: string };
};

export const answers: Answer[] = [
  {
    path: "/ai-developer-philippines",
    question: "How do I hire an AI engineer in the Philippines?",
    title: "How to hire an AI engineer in the Philippines | Kien Serapio",
    description: "What to prepare, what to ask and what to check before you hire an AI engineer in the Philippines, from a founder who ships AI products.",
    short:
      "Start with the problem, not the technology. Write down one task that costs your team time, then ask each engineer to show an AI product real people use, how they tested it, and what went wrong. Begin with a small paid scoping phase before you commit to a full build.",
    sections: [
      {
        h: "What to prepare before you ask for a quote",
        list: [
          "The task, and who does it today",
          "A few real examples, with private details removed",
          "The tools it has to work with",
          "What a good result looks like, in a number if you have one",
          "Your deadline and your budget range",
        ],
      },
      {
        h: "What to ask every candidate",
        list: [
          "What have you shipped that people still use?",
          "How do you check that the AI’s answers are right?",
          "Who writes the code, and who do I talk to?",
          "Where does my data go?",
          "What happens after launch?",
        ],
      },
      {
        h: "How I’d answer",
        p: "I founded Wika PH, an AI-powered language app on the App Store and Google Play. I also built Dialecto, a tutor that answers in six Philippine languages without internet. I design the system, write the code and test the answers myself.",
      },
    ],
    proof: { label: "See How Dialecto Works", to: "/work/dialecto" },
    cta: { label: "Work with Me", to: "/contact" },
  },
  {
    path: "/ai-chatbot-for-business",
    question: "What does an AI chatbot for a small business cost?",
    title: "What does an AI chatbot for a small business cost?",
    description: "The four things that decide the price of a business AI chatbot, where to start small, and when you don’t need one at all.",
    short:
      "The price depends on four things: what the chatbot must know, what it can do, where it runs, and how wrong it’s allowed to be. Answering common questions from your own documents is the small version. Booking, payments and account changes cost more, because every action has to be tested.",
    sections: [
      {
        h: "What makes it cost more",
        list: [
          "Messy or changing information it has to learn from",
          "Actions, such as bookings, refunds or orders",
          "More channels: website, Messenger, WhatsApp",
          "Several languages",
          "Private data that needs access rules",
        ],
      },
      {
        h: "The costs after launch",
        p: "Every answer uses a paid AI model, so busy chatbots cost more to run. Someone also has to read the conversations, fix weak answers and keep the information current. Ask for both numbers, the build and the monthly cost.",
      },
      {
        h: "When you don’t need one",
        p: "If customers ask the same five questions, a clear page that answers them is cheaper and never makes anything up. Build the chatbot when the questions really vary.",
      },
    ],
    proof: { label: "See My AI Work", to: "/work?c=AI%20systems" },
    cta: { label: "Ask For A Quote", to: "/contact" },
  },
  {
    path: "/mvp-development-philippines",
    question: "How long does it take to build an app MVP?",
    title: "How long does it take to build an app MVP? | Kien Serapio",
    description: "A real timeline from a founder in the Philippines: Wika PH went from founding in March 2026 to a public launch that September.",
    short:
      "It depends on how much you leave out. An MVP is the smallest version that solves one problem for real people. Wika PH, my language app, took about six months from founding in March 2026 to its wide release on the App Store in September, including two months of beta.",
    sections: [
      {
        h: "The Wika PH timeline",
        list: [
          "March 2026: founded, and 1st Runner-Up at Developer Camp Manila",
          "July and August: a beta with 48 active learners",
          "September: wide release on the App Store",
          "October: launch on Google Play",
        ],
      },
      {
        h: "What the beta was for",
        p: "In July and August, 48 learners completed 281 lessons. In September, learners completed 14,356. A small beta meant we met the first problems with dozens of people instead of thousands.",
      },
      {
        h: "How to keep yours short",
        list: ["Pick one kind of user", "Pick one problem", "Use proven parts for logins and payments", "Put it in someone’s hands before it feels ready"],
      },
    ],
    proof: { label: "Read The Wika PH Story", to: "/work/wika-ph" },
    cta: { label: "Plan Your MVP", to: "/contact" },
  },
  {
    path: "/offline-ai",
    question: "Can AI run without the internet?",
    title: "Can AI run without the internet? Yes, here’s how",
    description: "Small AI models can run on a laptop or inside a browser with no connection. How Dialecto does it for six Philippine languages.",
    short:
      "Yes. Smaller AI models can run directly on a laptop, or inside a web browser, with no connection once they’re downloaded. They know less than the large online models, so they work best on one narrow job, with trusted reference material stored on the same device.",
    sections: [
      {
        h: "A working example",
        p: "Dialecto is a tutor I built for classrooms without internet. It runs Google’s Gemma model on an ordinary laptop, or inside the browser, and reads answers aloud in six Philippine languages.",
      },
      {
        h: "How a small model stays accurate",
        p: "Small models are weak in languages like Bikol and Kapampangan. So before Dialecto answers, it looks up matching words and real sentences on the device: 89,050 dictionary entries and 24,963 example sentences. The words it used appear on the screen.",
      },
      {
        h: "When offline makes sense",
        list: ["Schools, ships, farms and sites with poor signal", "Records that must not leave the building", "Heavy use, where paying per question adds up"],
      },
    ],
    proof: { label: "See Dialecto", to: "/work/dialecto" },
    cta: { label: "Talk About An Offline Project", to: "/contact" },
  },
  {
    path: "/ai-workshops-philippines",
    question: "Who can run an AI workshop in the Philippines?",
    title: "AI workshops and talks in the Philippines | Kien Serapio",
    description: "Kien Serapio runs AI talks and hands-on workshops for companies, communities and schools in the Philippines. Topics, past events and how to book.",
    short:
      "I do, for companies, communities and schools. I’m the Founder and CEO of Wika PH and an AI engineer, so I teach from products people use: a language app with 7,600 downloads, and a platform that cut routine tasks at Equilife Medical from about two hours to under 10 minutes.",
    sections: [
      {
        h: "Topics",
        list: [
          "How to build AI tools your team can trust",
          "From prompt to prototype: how I test an AI app",
          "AI ethics and career readiness for students",
          "Offline and on-device AI for education",
          "From idea to App Store as a young founder",
        ],
      },
      {
        h: "Where I’ve spoken",
        list: [
          "DEVCON Manila: “AI: Handa na ba tayo?” panel, 2026",
          "Batangas State University: CatalyCSt, 2026",
          "SK Pembo, Taguig: AI ethics and digital skills, 2026",
          "José Rizal University: AI Am Ready, 2025",
          "EARIST: COMSA Seminar, 2025",
        ],
      },
      {
        h: "What to send me",
        p: "The date, the place, how many people, what they already know, and what you want them to do differently afterward.",
      },
    ],
    proof: { label: "See Past Events", to: "/events" },
    cta: { label: "Invite Me To Speak", to: "/contact?subject=Speaking%20invitation" },
  },
];

export const answerByPath = (path: string) => answers.find((a) => a.path === path);
