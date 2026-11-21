/**
 * 20 Distinct Campaign Variations for Friday & Monday Re-engagement
 *
 * Rotates automatically every week based on ISO week number:
 * - Friday: Weekend momentum, overcoming distractions, 20-30m study challenge, beating resting competition.
 * - Monday: Fresh week countdown, 70 vs 500 questions math, score goals, university cutoff reality checks.
 */

export interface CampaignVariation {
  id: number;
  subject: string;
  preheader: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  badgeBorder: string;
  headline: string;
  paragraphs: string[];
  highlightBox?: {
    title: string;
    content: string;
  };
  statsBanner?: Array<{
    stat: string;
    label: string;
    color: string;
  }>;
  ctaText: string;
  ctaSubtext?: string;
}

export const FRIDAY_CAMPAIGN_VARIATIONS: CampaignVariation[] = [
  {
    id: 1,
    subject: "Your competition is resting this weekend. (Don't let them win)",
    preheader: "Even 25 minutes of smart practice between errands will protect your target UTME score.",
    badge: "Weekend Momentum",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Don't let your weekend slip into Monday with zero practice",
    paragraphs: [
      "It's Friday evening. After a long week of classes or lessons, it's completely normal to want to put your books away until next week. You probably have errands, chores, church or mosque, and family plans lined up.",
      "Here is the secret top scorers never say out loud: while over 90% of candidates pause completely from Friday to Sunday night, the students who secure 285+ use weekends to quietly build an unbreakable lead.",
      "You don't need 8 hours. Just 20 to 30 minutes of smart CBT questions each weekend day keeps your recall sharp, protects your streak, and cuts exam anxiety in half."
    ],
    highlightBox: {
      title: "The 25-Minute Rule:",
      content: "Spending just 25 minutes solving 20 past questions today stops your brain from forgetting formulas and keeps your study habit unbroken until Monday."
    },
    ctaText: "Claim Weekend Study Pass (₦1,000) →",
    ctaSubtext: "Unlimited access across all 4 subjects · 50% Early Bird Discount"
  },
  {
    id: 2,
    subject: "The 48-Hour Memory Leak (Why Monday revision feels so hard)",
    preheader: "Science says if you pause completely for 48 hours, you lose 40% of what you revised on Thursday.",
    badge: "Memory Retention",
    badgeBg: "#fef3c7",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "Why do formulas vanish between Friday night and Monday morning?",
    paragraphs: [
      "Have you ever spent 2 hours revising Physics formulas or English concord rules on Thursday, only to feel totally blank when looking at them again on Monday?",
      "Cognitive science calls this the 'Weekend Forgetting Curve'. When you go 48 hours without testing your recall, your brain archives active memories.",
      "The fix is simple: 1 quick practice run on Saturday and 1 on Sunday. With JAMBPrep Pro, you can drill 20 questions in 15 minutes right from your phone — even offline with zero mobile data."
    ],
    highlightBox: {
      title: "Stop Relearning the Same Topics:",
      content: "15 minutes of quick CBT practice this weekend saves you 3 hours of frustrating re-study next week."
    },
    ctaText: "Keep Your Recall Sharp (₦1,000/mo) →",
    ctaSubtext: "Practice offline anywhere, anytime with 0 data"
  },
  {
    id: 3,
    subject: "I know you have chores, events, and outings this weekend...",
    preheader: "Realistic UTME prep isn't about locking yourself in a room for 10 hours.",
    badge: "Realistic Prep",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "You don't need an empty weekend to build a 290+ score",
    paragraphs: [
      "Let's be completely realistic: weekends are packed. There are dishes to wash, clothes to iron, family visits, Sunday service, and friends you haven't seen all week.",
      "Telling yourself 'I will read for 8 hours on Saturday' almost always fails. By 4 PM, you're exhausted and haven't opened a single page.",
      "High scorers don't study for 8 hours on weekends — they use micro-sessions. 15 minutes on the bus, 20 minutes before dinner, 15 minutes before bed. That's 50 past questions solved without disrupting your weekend life."
    ],
    highlightBox: {
      title: "Micro-Study Strategy:",
      content: "3 small 15-minute sessions = 60 questions reviewed + 4 tricky traps solved. That's how champions are made."
    },
    ctaText: "Unlock Micro-Study Mode on Pro →",
    ctaSubtext: "Unlimited questions on your phone without daily caps"
  },
  {
    id: 4,
    subject: "Ever got into study groove, then BAM... 'Daily limit reached'?",
    preheader: "Don't let a 10-question free cutoff kill your weekend study momentum.",
    badge: "No Limits",
    badgeBg: "#fee2e2",
    badgeColor: "#b91c1c",
    badgeBorder: "#fca5a5",
    headline: "Nothing kills study flow faster than getting locked out after 4 minutes",
    paragraphs: [
      "You sit down on Saturday morning. You make up your mind to finally conquer Organic Chemistry or Calculus. You solve question 1, 2, 3... your brain is finally locked in and focused.",
      "Then question 10 arrives: 'Daily limit reached. Upgrade to Pro for unlimited questions.'",
      "Just like that, your momentum is gone. Why let a ₦1,000 barrier stand between you and your study flow on the only days you actually have free time?"
    ],
    highlightBox: {
      title: "The Weekend Bottleneck:",
      content: "On free tier, you only get 10 questions per day. On Pro, you can drill 200 questions until every concept is crystal clear."
    },
    ctaText: "Remove All Practice Limits (₦1,000) →",
    ctaSubtext: "Instant activation · 30 days unlimited access"
  },
  {
    id: 5,
    subject: "Saturday Mock Challenge: Can you finish 180 questions in 2 hours?",
    preheader: "Most students fail JAMB not because they don't know the book, but because of exam time panic.",
    badge: "Mock Challenge",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "The biggest shock on JAMB day isn't the questions — it's the timer.",
    paragraphs: [
      "Every year, thousands of brilliant candidates walk out of the CBT centre in tears. Why? They knew the answers, but the red countdown clock hit 0:00 before they could even finish their third subject.",
      "JAMB gives you 120 minutes for 180 questions across 4 subjects. That means you have roughly 40 seconds per question, including reading the passages!",
      "The only way to survive that timer is muscle memory. Take 1 full timed mock on JAMBPrep Pro this Saturday morning, and train your brain to finish with 15 minutes to spare."
    ],
    highlightBox: {
      title: "This Weekend's Mission:",
      content: "Simulate the authentic JAMB hall interface once this weekend. Test your speed before the real day tests you."
    },
    ctaText: "Take Full Timed Mock Simulator →",
    ctaSubtext: "Real 2-hour countdown · Full score breakdown"
  },
  {
    id: 6,
    subject: "₦1,000 for a plate of food vs. your university admission",
    preheader: "A single plate of food is gone in 15 minutes. Pro prep protects the next 4 years of your life.",
    badge: "Value Check",
    badgeBg: "#f5f3ff",
    badgeColor: "#6d28d9",
    badgeBorder: "#ddd6fe",
    headline: "What does ₦1,000 actually buy you in Nigeria today?",
    paragraphs: [
      "Think about it: ₦1,000 barely buys a plate of rice, a single shawarma, or 2 days of mobile data. By tomorrow morning, that money is completely gone and forgotten.",
      "Now think about what another year at home waiting for the next JAMB form costs: registration fee, mock fee, lesson fees, transport, and an entire wasted year of your youth.",
      "For just ₦1,000, JAMBPrep Pro gives you 30 full days of unlimited CBT mocks, 30+ years of past questions with verified step-by-step solutions, and offline mode. Invest in your admission today."
    ],
    highlightBox: {
      title: "Put Your Goals First:",
      content: "₦1,000 today is the difference between celebrating your name on the UNILAG or UI Merit List versus waiting for another year."
    },
    ctaText: "Activate 30 Days Pro for ₦1,000 →",
    ctaSubtext: "Cheaper than a meal · Priceless for your admission"
  },
  {
    id: 7,
    subject: "No data this weekend? Study offline anyway with JAMBPrep PWA",
    preheader: "Don't let network glitches in your area stop your revision.",
    badge: "Offline Power",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Unstable MTN, Airtel, or Glo network shouldn't hold back your score",
    paragraphs: [
      "We all know the frustration: you finally sit down to study on Saturday afternoon, and the mobile network drops to 2G or disappears completely.",
      "JAMBPrep was engineered specifically for Nigerian network realities. Once you open the app on Pro, your entire question bank and study notes cache directly into your phone.",
      "Turn on Airplane Mode, save your battery, turn off distracting notifications, and practice 100 questions with zero data."
    ],
    highlightBox: {
      title: "Study Anywhere, Anytime:",
      content: "No Wi-Fi? No problem. Pro subscribers can take full practice sessions completely offline."
    },
    ctaText: "Unlock 100% Offline Access (₦1,000) →",
    ctaSubtext: "Save mobile data · Zero distraction study"
  },
  {
    id: 8,
    subject: "The 10 English questions that cost candidates 20 marks every weekend",
    preheader: "Concord, idioms, and reading comprehension passages determine whether you score 50 or 85 in Use of English.",
    badge: "Subject Spotlight",
    badgeBg: "#fffbeb",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "English is compulsory for all 1.5M candidates. Are you losing marks here?",
    paragraphs: [
      "Whatever your 4 subjects are — whether you are Science, Arts, Commercial, or Social Sciences — English carries 60 compulsory questions and 100 total marks.",
      "Most students believe 'I speak good English, so I will pass'. Then JAMB tests Subjunctive mood, Concord with neither/nor, and nuanced comprehension inference, and scores drop below 50.",
      "On JAMBPrep Pro, our detailed explanations show you the exact grammatical rules examiners use to trick candidates, turning English into your highest-scoring subject."
    ],
    highlightBox: {
      title: "Score Multiplier:",
      content: "Scoring 80+ in English gives your aggregate an immediate 30-mark boost before your 3 other subjects are even counted."
    },
    ctaText: "Master English Past Questions on Pro →",
    ctaSubtext: "Includes full passages, idioms, and grammatical breakdown"
  },
  {
    id: 9,
    subject: "Stop practicing what you already know (It's a weekend trap)",
    preheader: "Solving easy questions feels good, but fixing weak topics is what gets you admitted.",
    badge: "Smart Diagnostics",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "Are you practicing for comfort, or practicing for admission?",
    paragraphs: [
      "It feels great to open topics you already mastered and get 10/10. It boosts your ego, but it adds zero marks to your actual JAMB aggregate.",
      "The questions that will make or break your score on exam day are the ones you usually skip: Electrolysis, Projectile Motion, Government systems, or Accounts balance sheets.",
      "JAMBPrep Pro has built-in Topic Mastery Diagnostics. We highlight your exact weak spots so you spend 20 focused weekend minutes repairing the holes in your knowledge."
    ],
    highlightBox: {
      title: "Targeted Revision:",
      content: "Don't waste time on topics you already know. Let our diagnostic engine show you where your marks are hiding."
    },
    ctaText: "Find Your Weak Topics on Pro →",
    ctaSubtext: "Personalized analytics and targeted practice"
  },
  {
    id: 10,
    subject: "Avoid the 'Sunday Night Guilt' (It's the worst feeling in the world)",
    preheader: "Spend 25 minutes on Saturday so you can enjoy your Sunday with complete peace of mind.",
    badge: "Peace of Mind",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "Nothing feels better on Sunday night than knowing you handled your business",
    paragraphs: [
      "We've all been there: Sunday night at 9:00 PM. The weekend is over, tomorrow is Monday morning, and that heavy cloud of guilt hits you because you didn't open your books once.",
      "You don't have to sacrifice your fun to be a serious candidate. Just give 25 minutes on Saturday morning to your 4 subjects.",
      "When Sunday evening comes, you can relax, watch football, chat with family, and sleep soundly knowing you took one step closer to your admission letter."
    ],
    highlightBox: {
      title: "Guilt-Free Weekends:",
      content: "25 minutes of disciplined CBT drills on Saturday buys you complete peace of mind all weekend long."
    },
    ctaText: "Claim Your Weekend Pass (₦1,000) →",
    ctaSubtext: "Unlimited access · 50% discount launch offer"
  },
  {
    id: 11,
    subject: "Can you answer 40 questions in 35 minutes? Test your speed now",
    preheader: "Speed is the #1 separator between 200 and 290 in computer-based testing.",
    badge: "Speed Drill",
    badgeBg: "#fef2f2",
    badgeColor: "#dc2626",
    badgeBorder: "#fecaca",
    headline: "If you hesitate for 30 seconds on each question, you run out of time",
    paragraphs: [
      "In the paper and pencil era, you could flick through the booklet and pick easy ones. In CBT, the timer is in your face, ticking second by second.",
      "If you spend 2 minutes trying to solve a tough calculation in Question 14, you sacrifice 4 easy questions waiting at the end of the exam.",
      "Speed comes from familiarity. When you've seen thousands of question variations on JAMBPrep Pro, your fingers choose the correct option in under 20 seconds."
    ],
    highlightBox: {
      title: "Speed Training:",
      content: "Master the 8-key shortcut layout and instant pattern recognition with unlimited mock drills."
    },
    ctaText: "Train Your CBT Speed on Pro →",
    ctaSubtext: "Unlimited practice runs across 30+ subjects"
  },
  {
    id: 12,
    subject: "Knowing the right answer isn't enough (You must know WHY)",
    preheader: "Why answer keys alone fail students, and how verified explanations save your aggregate.",
    badge: "Verified Solutions",
    badgeBg: "#f8fafc",
    badgeColor: "#334155",
    badgeBorder: "#cbd5e1",
    headline: "Most past question booklets have wrong answer keys. Don't memorize errors.",
    paragraphs: [
      "Have you noticed that physical past question booklets printed on roadside stalls often have blatant mistakes in the answer keys? Memorizing them is dangerous.",
      "On free tier, you only see whether you were right or wrong. But if you don't know WHY an option is correct, what happens when JAMB changes the numbers?",
      "Every question on JAMBPrep Pro comes with a complete step-by-step verified breakdown. We show you the formula, the working, and the exact reason why the distractors are incorrect."
    ],
    highlightBox: {
      title: "Deep Conceptual Clarity:",
      content: "Never guess again. Understand the logic behind every single question from 1994 to 2025."
    },
    ctaText: "Unlock Step-by-Step Solutions (₦1,000) →",
    ctaSubtext: "Full verified editorial explanations for all 4 subjects"
  },
  {
    id: 13,
    subject: "What candidates scoring 290+ do every Saturday morning",
    preheader: "The 7:30 AM Saturday habit that builds top-percentile scorers.",
    badge: "Champion Habits",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Success isn't an accident. It's what you do before 9:00 AM on Saturday.",
    paragraphs: [
      "Before the household wakes up, before the WhatsApp messages start blowing up, before the weekend errands begin...",
      "The students who consistently cross 290+ log in at 7:30 AM, solve 30 questions, review their mistakes, and close the app. By the time breakfast is ready, their revision for the day is 100% complete.",
      "You don't need superhuman willpower. You just need a platform that makes practice effortless and distraction-free."
    ],
    highlightBox: {
      title: "Saturday Morning Routine:",
      content: "30 questions before breakfast = unbeatable confidence all weekend."
    },
    ctaText: "Join the Saturday Morning 290+ Routine →",
    ctaSubtext: "Unlimited practice on JAMBPrep Pro (₦1,000/mo)"
  },
  {
    id: 14,
    subject: "You can't carry past question booklets to an event. But your phone is in your hand.",
    preheader: "Turn boring bus rides and waiting times into score boosters this weekend.",
    badge: "Study Anywhere",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "Turn wasted weekend hours into +15 marks on your aggregate",
    paragraphs: [
      "Think of all the wasted moments over a typical weekend: sitting in traffic, waiting for someone to get ready, sitting during event intervals, or lying in bed before sleeping.",
      "You obviously can't carry four heavy past question books and a notebook everywhere you go.",
      "With JAMBPrep Pro on your phone, your entire prep library is right in your pocket. Solve 10 questions while waiting in line, review 5 tricky vocabularies on the bus. It adds up to hundreds of questions every weekend."
    ],
    highlightBox: {
      title: "Pocket CBT Centre:",
      content: "Turn dead phone time into productive UTME revision that secures your university admission."
    },
    ctaText: "Put JAMBPrep Pro in Your Pocket (₦1,000) →",
    ctaSubtext: "Works as a fast, offline-ready app on any phone"
  },
  {
    id: 15,
    subject: "How to add +25 marks to your aggregate this weekend alone",
    preheader: "Focusing on just 2 high-yield syllabus topics this Saturday can change your admission tier.",
    badge: "Score Boost",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "You don't need to revise the whole syllabus this weekend. Just 2 topics.",
    paragraphs: [
      "A lot of candidates feel overwhelmed because they look at the entire 4-subject syllabus and panic. 'How will I ever finish all of this?'",
      "Here is the pro strategy: Pick just TWO high-yield topics this weekend. For example: Wave motion in Physics and Nitrogen compounds in Chemistry.",
      "Drill every single question JAMB has asked on those two topics over the last 15 years using JAMBPrep Pro. By Sunday night, those two topics are guaranteed marks for you."
    ],
    highlightBox: {
      title: "High-Yield Strategy:",
      content: "Mastering 2 topics per weekend = 16 mastered topics in 2 months. That is how 290+ scores are built."
    },
    ctaText: "Drill High-Yield Topics on Pro →",
    ctaSubtext: "Topic-by-topic practice with unlimited questions"
  },
  {
    id: 16,
    subject: "JAMB repeated 18 questions from this topic last year. Did you know?",
    preheader: "JAMB question banks recycle core question formats every single exam cycle.",
    badge: "Past Question Secret",
    badgeBg: "#fffbeb",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "The biggest secret about UTME: examiners don't invent new concepts.",
    paragraphs: [
      "JAMB has been setting exams since the 1970s. The syllabus topics don't change every year. Newton's laws are still Newton's laws. The structure of the cell is still the structure of the cell.",
      "What examiners do is rephrase, modify numbers, or invert options from past questions.",
      "If you've solved over 2,000 questions on JAMBPrep Pro, when you walk into the exam hall, over 70% of the questions will feel like old friends you've already solved ten times."
    ],
    highlightBox: {
      title: "Pattern Recognition:",
      content: "Free tier only shows 10 questions a day. Pro lets you see thousands of variations so nothing surprises you."
    },
    ctaText: "Unlock 30+ Years of Repeated Questions →",
    ctaSubtext: "₦1,000 / month · 50% Early Bird Discount"
  },
  {
    id: 17,
    subject: "Another weekend is about to disappear into history...",
    preheader: "Every weekend that slips by without practice is an opportunity you can never get back.",
    badge: "Time Reality",
    badgeBg: "#fee2e2",
    badgeColor: "#b91c1c",
    badgeBorder: "#fca5a5",
    headline: "Time does not pause because you have other plans this weekend",
    paragraphs: [
      "Notice how fast weeks fly by? One minute it was January, then February, and suddenly exam month is staring you in the face.",
      "The students who get 200 say: 'I will start reading seriously next week.' The students who get 300 say: 'Let me do 20 questions right now before I step out.'",
      "Don't let another Friday-to-Sunday slip into the past with zero study record. Open JAMBPrep, activate your Pro pass, and make this weekend count."
    ],
    highlightBox: {
      title: "Action Over Hesitation:",
      content: "A 20-minute study session today is infinitely better than 10 hours of planned revision that never happens."
    },
    ctaText: "Take Action & Activate Pro (₦1,000) →",
    ctaSubtext: "Unlimited CBT practice for 30 days"
  },
  {
    id: 18,
    subject: "Don't let computer screen unfamiliarity slow you down on exam day",
    preheader: "Training on an authentic CBT interface kills screen fatigue and mouse hesitation.",
    badge: "Exam Simulation",
    badgeBg: "#f8fafc",
    badgeColor: "#334155",
    badgeBorder: "#cbd5e1",
    headline: "Do you know what the actual JAMB 8-key system feels like?",
    paragraphs: [
      "Many candidates practice with paper books, and then on exam day, staring at a computer screen under pressure gives them a headache and slows down their click speed.",
      "JAMBPrep was built to replicate the actual computer screen conditions: button navigation, subject tabs, question flagging, and the relentless countdown timer.",
      "When you take your weekend mocks on our simulator, exam day feels completely normal. No panic, no confusion, just confident clicking."
    ],
    highlightBox: {
      title: "Familiarity Breeds Confidence:",
      content: "Simulate the exact CBT interface on your phone or laptop this weekend and eliminate exam-hall anxiety."
    },
    ctaText: "Experience Authentic CBT Simulator →",
    ctaSubtext: "Included with JAMBPrep Pro (₦1,000 / month)"
  },
  {
    id: 19,
    subject: "30 minutes tonight will make your Monday classes feel so easy",
    preheader: "Reviewing ahead on Sunday night gives you complete confidence when school starts tomorrow.",
    badge: "Ahead of the Curve",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "Walk into lessons on Monday already knowing the answers",
    paragraphs: [
      "Imagine walking into your tutorial centre or school class on Monday morning, the teacher writes a difficult problem on the board, and you already know the answer because you practiced it on Saturday.",
      "That confidence changes how you study. You stop feeling like you're playing catch-up, and you start feeling like an academic leader.",
      "It only takes 30 minutes of smart, unlimited past question drilling this weekend on JAMBPrep Pro."
    ],
    highlightBox: {
      title: "Lead Your Class:",
      content: "Stay 2 chapters ahead of your peers by practicing with verified step-by-step solutions."
    },
    ctaText: "Get Ahead on JAMBPrep Pro (₦1,000) →",
    ctaSubtext: "Instant activation · 50% launch discount"
  },
  {
    id: 20,
    subject: "One weekend of discipline now, 4 years of celebration later",
    preheader: "Remember why you started this journey: your chosen course, your dream university.",
    badge: "The Big Picture",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Picture your matriculation day at your dream university",
    paragraphs: [
      "Close your eyes for 5 seconds. Picture yourself in your matriculation gown on campus — whether it's UNILAG, UI, OAU, UNIBEN, or ABU. Your parents are smiling and taking photos.",
      "That moment is not bought with wishes. It is bought with the 25 minutes of discipline you invest on quiet weekends like this.",
      "Don't let short-term distractions rob you of your future. Upgrade to JAMBPrep Pro today for ₦1,000, practice without limits, and claim the score your dream course requires."
    ],
    highlightBox: {
      title: "The Ultimate Goal:",
      content: "A few weeks of consistent practice will define where you spend the next four years of your life. Make it count."
    },
    ctaText: "Invest in Your Dream University (₦1,000) →",
    ctaSubtext: "Unlimited access across all subjects · Cancel anytime"
  }
];

export const MONDAY_CAMPAIGN_VARIATIONS: CampaignVariation[] = [
  {
    id: 1,
    subject: "Someone just scored 312 on their JAMB mock. Was it you?",
    preheader: "New week, fresh exam countdown. Free accounts miss out on the #1 score booster.",
    badge: "Monday Kickoff",
    badgeBg: "#eff6ff",
    badgeColor: "#1e40af",
    badgeBorder: "#bfdbfe",
    headline: "Monday reality check: You are now 7 days closer to JAMB hall.",
    paragraphs: [
      "Happy Monday. Across Nigeria today, over 1.5 million students are registered to sit for UTME. But here is the hard data: only about 20% will score 200 or higher, and fewer than 5% will break the 290+ mark required for competitive university courses.",
      "The candidates scoring 290+ aren't superhuman. They simply train with full 180-question simulations and study the verified solution breakdown every time they miss a question.",
      "If you stay on the Free Tier this week, you are capped at 10 questions a day. In 7 days, you will only see 70 questions. That's not enough to cover the syllabus before exam day."
    ],
    statsBanner: [
      { stat: "70 vs 500", label: "Free vs Pro weekly questions", color: "#116149" },
      { stat: "180 Mocks", label: "Real 2-hr hall simulator", color: "#0284c7" },
      { stat: "100% Offline", label: "Study anywhere with 0 data", color: "#7c3aed" }
    ],
    ctaText: "Start Your 300+ Week Now (₦1,000) →",
    ctaSubtext: "Unlimited access for 30 days · Cheaper than a plate of food"
  },
  {
    id: 2,
    subject: "Your UTME countdown just lost 7 days (What did you achieve last week?)",
    preheader: "A new week has begun. Don't repeat last week's procrastination.",
    badge: "Countdown Alert",
    badgeBg: "#fef2f2",
    badgeColor: "#dc2626",
    badgeBorder: "#fecaca",
    headline: "Another week has vanished from your exam calendar",
    paragraphs: [
      "Look back honestly at the past 7 days: how many past questions did you actually solve? How many weak topics did you truly conquer?",
      "If you spent last week saying 'I will start properly tomorrow,' today is that tomorrow. The exam date does not shift for anyone.",
      "This Monday, give yourself the tools to succeed. With JAMBPrep Pro, you can drill 50 to 100 questions every day this week and cover 4 full syllabus topics before Friday."
    ],
    highlightBox: {
      title: "This Week's Goal:",
      content: "Complete 350 questions + 1 timed mock before Friday night. That will put you in the top 5% of candidates nationwide."
    },
    ctaText: "Upgrade to Pro for the Week (₦1,000) →",
    ctaSubtext: "Instant activation · 50% launch discount"
  },
  {
    id: 3,
    subject: "Why brilliant students still score 185 in JAMB (And how to avoid it)",
    preheader: "Intelligence is only 40% of JAMB success. The other 60% is CBT exam technique.",
    badge: "Exam Technique",
    badgeBg: "#fef3c7",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "Being smart in school does NOT guarantee 280+ in JAMB",
    paragraphs: [
      "We all know that top student from secondary school who got straight A's in class, entered the JAMB hall, and came out with 187. Everyone was shocked.",
      "Why does this happen? Because JAMB does not test who can write long theory notes. JAMB tests speed, trap detection, and psychological endurance under a 2-hour ticking timer.",
      "If you don't practice with realistic computer simulations and learn how examiners set distractors, raw intelligence won't save you. JAMBPrep Pro trains you on exam psychology, not just formulas."
    ],
    highlightBox: {
      title: "Master the CBT Format:",
      content: "Don't let poor exam technique destroy your academic brilliance. Practice with real simulations on Pro."
    },
    ctaText: "Master CBT Exam Technique on Pro →",
    ctaSubtext: "Unlimited full-length timed mocks and step-by-step solutions"
  },
  {
    id: 4,
    subject: "The 70 vs 500 weekly math: The secret behind 300+ scores",
    preheader: "Simple arithmetic shows why free-tier students get left behind.",
    badge: "The Math of Success",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "Do the simple math: How many questions will you solve this week?",
    paragraphs: [
      "Let's look at the numbers: On the free tier, you get 10 questions a day. 10 questions x 7 days = 70 questions for the whole week.",
      "A Pro student on JAMBPrep solves 50 to 80 questions a day = roughly 500 questions this week across all 4 subjects.",
      "In one month, the Pro student has solved 2,000 questions and reviewed hundreds of verified explanations. The free student has only solved 280. Who do you think will score 290+ on exam day?"
    ],
    statsBanner: [
      { stat: "70", label: "Free tier questions / week", color: "#94a3b8" },
      { stat: "500+", label: "Pro student questions / week", color: "#116149" },
      { stat: "7x Lead", label: "Advantage over free users", color: "#0284c7" }
    ],
    ctaText: "Switch from 70 to 500 Questions (₦1,000) →",
    ctaSubtext: "Remove all limits · 30 days unlimited access"
  },
  {
    id: 5,
    subject: "New Monday, clean slate: What is your target score for 2026?",
    preheader: "Set your target university and cut-off score today, then train to exceed it.",
    badge: "Goal Setting",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "You cannot hit a target that you haven't clearly defined",
    paragraphs: [
      "Ask most candidates 'What do you want to score?' and they say 'Anything high'. That is not a plan.",
      "What is your dream course? What was the departmental merit cut-off at UNILAG, UI, OAU, or ABU last year? If the cut-off was 275, you need to target 295 so you are completely safe.",
      "When you upgrade to JAMBPrep Pro, our diagnostic dashboard tracks your estimated aggregate in real time, showing you whether you are currently on pace to hit your target score."
    ],
    highlightBox: {
      title: "Set Your Standard:",
      content: "Aiming for 290+ gives you a safety cushion. Even on a bad day, you finish above 270 and secure admission."
    },
    ctaText: "Set Your Target & Track Progress on Pro →",
    ctaSubtext: "Personalized aggregate tracking for your specific course"
  },
  {
    id: 6,
    subject: "250 is no longer enough for competitive courses in 2026",
    preheader: "Medicine, Law, Nursing, and Computer Science cut-offs are higher than ever.",
    badge: "Cut-Off Reality",
    badgeBg: "#fef2f2",
    badgeColor: "#dc2626",
    badgeBorder: "#fecaca",
    headline: "Why a 'good' score of 240 might leave you without admission this year",
    paragraphs: [
      "Five years ago, a 240 in JAMB was celebrated. Today, over 50,000 candidates apply for Medicine or Nursing in a single university that only has 150 slots.",
      "In top universities, the merit cut-off for Law and Medicine routinely surpasses 280 to 300 aggregate. Scoring 245 simply means you are dumped into supplementary lists or offered courses you never wanted.",
      "Don't settle for 'average'. Train with JAMBPrep Pro so you break through the 285+ threshold and take your admission directly on the First Merit List."
    ],
    highlightBox: {
      title: "Merit List Guarantee:",
      content: "A 290+ score removes all stress. No waiting for connections, no lobbying. Your name appears on the first list."
    },
    ctaText: "Aim for Merit List on Pro (₦1,000/mo) →",
    ctaSubtext: "Full past questions and authentic mock simulations"
  },
  {
    id: 7,
    subject: "Stop guessing on past questions (Every guess costs you marks)",
    preheader: "Guessing during practice builds a false sense of security.",
    badge: "Deep Understanding",
    badgeBg: "#f8fafc",
    badgeColor: "#334155",
    badgeBorder: "#cbd5e1",
    headline: "If you guess option C and it's right, you haven't learned anything",
    paragraphs: [
      "Here is a common practice habit: You look at Question 18, you're not sure, you guess option C. The app says 'Correct!', and you smile and move to Question 19.",
      "That is dangerous. You didn't actually know why C was right. When JAMB tweaks that question on exam day, you will pick the wrong option and lose marks.",
      "On JAMBPrep Pro, every single question has a verified editorial explanation that proves why C is correct and why A, B, and D are traps. Turn your lucky guesses into real knowledge."
    ],
    highlightBox: {
      title: "Eliminate the Guesswork:",
      content: "Learn the exact formula and grammatical rule behind every single question with Pro explanations."
    },
    ctaText: "Unlock Verified Explanations (₦1,000) →",
    ctaSubtext: "Available across all 30+ UTME subjects"
  },
  {
    id: 8,
    subject: "This week's challenge: 1 Full Mock + 100 Topic Drills",
    preheader: "Commit to this weekly structure and watch your confidence skyrocket by Friday.",
    badge: "Weekly Mission",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "Your personal study blueprint for Monday through Friday",
    paragraphs: [
      "You don't need a complicated study timetable that you will abandon by Wednesday. You just need two clear goals this week:",
      "1. Solve 25 targeted questions every day from Monday to Thursday (100 total questions on your weakest topics).",
      "2. Take 1 full-length, timed 180-question mock exam on Friday evening to test your speed.",
      "With JAMBPrep Pro, you have the unlimited access and timer tools needed to complete this exact challenge and track your score improvement."
    ],
    highlightBox: {
      title: "The Weekly Formula:",
      content: "100 targeted drills + 1 full mock = 280 questions reviewed with instant feedback in 5 days."
    },
    ctaText: "Accept the Weekly Mock Challenge →",
    ctaSubtext: "Unlock unlimited practice and mocks for ₦1,000"
  },
  {
    id: 9,
    subject: "The subject you hate the most is dragging down your entire score",
    preheader: "You cannot afford to have a 45 in Physics or Literature if you want a 290 aggregate.",
    badge: "Weak Subject Repair",
    badgeBg: "#fef3c7",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "A chain is only as strong as its weakest link",
    paragraphs: [
      "Most candidates have one 'problem subject'. If you are Science, it might be Physics or Chemistry calculations. If you are Arts, it might be Government or Literature passages.",
      "Candidates love reading their favourite subject where they easily score 75. But if your 4th subject stays at 42, your total aggregate can never cross 260!",
      "Turn your worst subject into an asset. JAMBPrep Pro lets you isolate that specific subject, practice from 1994 to 2025 past questions, and read detailed breakdowns until it finally clicks."
    ],
    highlightBox: {
      title: "Fix the Bottleneck:",
      content: "Raising your weakest subject from 45 to 70 adds +25 marks to your aggregate instantly."
    },
    ctaText: "Conquer Your Hardest Subject on Pro →",
    ctaSubtext: "Topic-by-topic breakdowns and step-by-step math solutions"
  },
  {
    id: 10,
    subject: "Don't spend ₦14,000 buying 4 past question booklets. Use Pro for ₦1,000.",
    preheader: "Get 30+ years of past questions with verified answers for less than the cost of one booklet.",
    badge: "Huge Savings",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Smart students don't carry heavy, outdated paper books anymore",
    paragraphs: [
      "Walk into any bookstore today: a single past question booklet for Mathematics or English costs between ₦3,000 and ₦4,000. If you buy all 4 subjects, you spend over ₦14,000!",
      "And what do you get? Heavy paper booklets with faded ink, missing diagrams, and answer keys full of typos.",
      "JAMBPrep Pro gives you all 4 subjects, 30+ years of questions, verified explanations, real CBT timer simulations, and offline mode on your phone for just ₦1,000 / month."
    ],
    statsBanner: [
      { stat: "₦14,000+", label: "Cost of 4 paper booklets", color: "#dc2626" },
      { stat: "₦1,000", label: "JAMBPrep Pro for 30 days", color: "#116149" },
      { stat: "93% Saved", label: "Money saved for data/books", color: "#0284c7" }
    ],
    ctaText: "Save Money & Get Full Pro Access →",
    ctaSubtext: "All 4 subjects included · Instant phone access"
  },
  {
    id: 11,
    subject: "Start your Monday with a 7-day study streak (Consistency is power)",
    preheader: "Building a daily study habit is 10x more effective than cramming the night before.",
    badge: "Streak Power",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "The secret to 300+ is doing a little bit every single day",
    paragraphs: [
      "Cramming 10 hours on Sunday night before collapsing from exhaustion doesn't work. By Wednesday, you're burnt out and quit.",
      "The students who smash UTME records build streaks. 30 minutes every morning at 7:00 AM. 5 days in a row. 10 days. 30 days.",
      "JAMBPrep Pro tracks your daily streak and sends you daily 7:00 AM reminders so studying becomes automatic like brushing your teeth."
    ],
    highlightBox: {
      title: "Daily Consistency:",
      content: "30 minutes every day = 15 hours of high-focus revision per month. Zero burnout, maximum score."
    },
    ctaText: "Start Your 7-Day Streak on Pro (₦1,000) →",
    ctaSubtext: "Daily goal tracking and morning study reminders"
  },
  {
    id: 12,
    subject: "The onscreen calculator trick you must master before exam day",
    preheader: "JAMB does not allow physical calculators. Are you fast with the on-screen CBT tool?",
    badge: "CBT Secrets",
    badgeBg: "#f8fafc",
    badgeColor: "#334155",
    badgeBorder: "#cbd5e1",
    headline: "Don't let manual calculations steal 15 minutes of your exam time",
    paragraphs: [
      "In the exam hall, invigilators will confiscate any physical calculator you bring. You only have the basic on-screen software calculator built into the computer.",
      "If you haven't practiced using that software calculator under timed pressure, basic square root or fraction calculations will waste precious minutes.",
      "Our CBT simulator features the exact functional on-screen calculator layout used by JAMB. Practice with it on Pro so your calculations are instant and error-free."
    ],
    highlightBox: {
      title: "Calculation Speed:",
      content: "Practice using the authentic on-screen calculator on JAMBPrep Pro and save 15 minutes of calculation time."
    },
    ctaText: "Practice with CBT Calculator on Pro →",
    ctaSubtext: "Realistic CBT exam simulator with on-screen tools"
  },
  {
    id: 13,
    subject: "First Merit List: How to get your admission without 'connections'",
    preheader: "When your JAMB aggregate is 295, the university has no choice but to admit you first.",
    badge: "Merit Admission",
    badgeBg: "#eff6ff",
    badgeColor: "#1d4ed8",
    badgeBorder: "#bfdbfe",
    headline: "Score so high that nobody can deny you your admission",
    paragraphs: [
      "Everyone in Nigeria knows how stressful university admissions can be. People run around looking for letters, calling contacts, and begging for supplementary quotas.",
      "Do you know who never begs for admission? The candidate with a 310 aggregate score.",
      "A top-percentile score forces the university admission portal to offer you your course automatically on the First Merit List. Make that your reality this year by preparing with JAMBPrep Pro."
    ],
    highlightBox: {
      title: "Freedom Through Excellence:",
      content: "Score so high that the admission office has no choice. Invest in your preparation today."
    },
    ctaText: "Aim for First Merit List on Pro (₦1,000) →",
    ctaSubtext: "Unlimited practice across all 4 subjects"
  },
  {
    id: 14,
    subject: "Have you covered even 40% of the syllabus? Check your dashboard.",
    preheader: "Most students are shocked to find they have only covered 15% of official topics.",
    badge: "Syllabus Audit",
    badgeBg: "#fffbeb",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "Don't enter the exam hall hoping JAMB won't ask certain topics",
    paragraphs: [
      "The biggest gamble students take is skipping topics they dislike and praying 'JAMB will not set questions from this chapter'.",
      "Then exam day arrives, and 5 questions in your main subject come from that exact skipped chapter. Just like that, 10 to 15 marks are gone forever.",
      "JAMBPrep Pro features complete syllabus coverage with verified questions categorized topic-by-topic. See your exact percentage progress and ensure zero blind spots."
    ],
    highlightBox: {
      title: "Zero Blind Spots:",
      content: "Audit your syllabus coverage on JAMBPrep Pro and systematically conquer every single official topic."
    },
    ctaText: "Check Your Syllabus Progress on Pro →",
    ctaSubtext: "Comprehensive topic-by-topic question banks"
  },
  {
    id: 15,
    subject: "Why taking regular mocks completely destroys exam day anxiety",
    preheader: "When you have taken 10 full-length mocks at home, the exam hall feels like home.",
    badge: "Kill Exam Fear",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "Fear and panic happen when something feels unfamiliar",
    paragraphs: [
      "Why do candidates shake and sweat when the exam starts? Because they've never experienced the pressure of 180 questions with a ticking clock in front of them.",
      "If you take a full-length CBT mock on JAMBPrep Pro every week, your subconscious mind treats it like routine. You know how to pace yourself, you know when to skip, and you know how to review.",
      "By the time the actual UTME date arrives, walking into the CBT hall feels as natural as walking into your living room."
    ],
    highlightBox: {
      title: "Mental Conditioning:",
      content: "Practice kills panic. Take regular full-length mocks on Pro and walk into your CBT hall completely relaxed."
    },
    ctaText: "Build Exam Immunity on Pro (₦1,000) →",
    ctaSubtext: "Unlimited full 180-question mock exams"
  },
  {
    id: 16,
    subject: "₦1,000 a month is just ₦33 a day (Less than a sachet of water)",
    preheader: "When you break down the numbers, Pro is the most affordable investment in Nigeria.",
    badge: "₦33 Per Day",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "Can you invest ₦33 a day in your future career?",
    paragraphs: [
      "₦1,000 for 30 days of unlimited access sounds small, but when you break it down, it's just ₦33 per day.",
      "A cold pure water sachet costs ₦30 or ₦50 in most parts of the country. A single biscuit is ₦100. Transport to lessons is ₦300+ daily.",
      "For just ₦33 a day, you get unlimited timed mocks, 30+ years of past questions, verified solutions, topic diagnostics, and offline study on your smartphone. Don't compromise your future over ₦33 a day."
    ],
    statsBanner: [
      { stat: "₦33", label: "Cost per day for Pro", color: "#116149" },
      { stat: "4 Subjects", label: "Full coverage included", color: "#0284c7" },
      { stat: "30+ Years", label: "Past questions & solutions", color: "#7c3aed" }
    ],
    ctaText: "Invest ₦33/Day in Your Admission (₦1,000) →",
    ctaSubtext: "Instant 30-day activation · Cancel anytime"
  },
  {
    id: 17,
    subject: "The 10 compulsory questions from the designated English reading text",
    preheader: "Don't lose easy marks on the official JAMB novel questions.",
    badge: "Compulsory Novel",
    badgeBg: "#fffbeb",
    badgeColor: "#b45309",
    badgeBorder: "#fde68a",
    headline: "JAMB tests character names, plot twists, and themes from the text",
    paragraphs: [
      "Every year, JAMB assigns a specific reading text / novel for the Use of English paper. 10 to 15 questions come directly from this text.",
      "These are the easiest marks in the entire exam! There are no difficult calculations or complex formulas — you just need to know the plot, the character motivations, and key themes.",
      "On JAMBPrep Pro, we have dedicated chapter-by-chapter summaries and past question drills specifically targeting the designated novel so you collect all 15 marks effortlessly."
    ],
    highlightBox: {
      title: "Guaranteed Marks:",
      content: "Master the designated novel drills on Pro and secure an easy 15/15 on that section."
    },
    ctaText: "Drill Designated Novel Questions on Pro →",
    ctaSubtext: "Chapter summaries and practice questions on Pro"
  },
  {
    id: 18,
    subject: "What is your weakest topic right now? (Our system already knows)",
    preheader: "Stop guessing your readiness. Let data pinpoint exactly where you need revision.",
    badge: "Smart Diagnostics",
    badgeBg: "#f8fafc",
    badgeColor: "#334155",
    badgeBorder: "#cbd5e1",
    headline: "Take the guesswork out of your study plan this Monday",
    paragraphs: [
      "When you study with physical books, you have no idea whether your accuracy in Mendelian Genetics or Chemical Equilibrium is 30% or 80%. You just hope for the best.",
      "JAMBPrep Pro tracks every single question you answer. Our diagnostic engine maps your accuracy across every syllabus topic and flags your red zones in clear charts.",
      "Instead of wasting hours reading chapters you already know, open your Pro dashboard and spend your study time only on the topics that directly increase your score."
    ],
    highlightBox: {
      title: "Data-Driven Preparation:",
      content: "Identify your exact weak topics with automated accuracy tracking and topic-level mastery reports."
    },
    ctaText: "See Your Weak Topics on Pro (₦1,000) →",
    ctaSubtext: "Instant diagnostic analytics on your student dashboard"
  },
  {
    id: 19,
    subject: "Surround your study with high scorers (Don't let doubters slow you down)",
    preheader: "Protect your mindset this week. People who say 'JAMB is too hard' aren't preparing properly.",
    badge: "Winning Mindset",
    badgeBg: "#f0fdf4",
    badgeColor: "#15803d",
    badgeBorder: "#bbf7d0",
    headline: "You are capable of scoring 290+ if you use the right tools",
    paragraphs: [
      "Every year, negative people will tell you: 'Nobody gets 300 in our school,' or 'JAMB will deduct marks anyway.'",
      "Those excuses belong to students who didn't prepare with real CBT tools, didn't practice under timed conditions, and didn't review verified past question explanations.",
      "Block out the noise this Monday. Focus on your personal practice. 100 questions a day, 1 mock a week, and steady progress on JAMBPrep Pro."
    ],
    highlightBox: {
      title: "Own Your Future:",
      content: "Your score is in your hands. Equip yourself with unlimited practice on JAMBPrep Pro and prove the doubters wrong."
    },
    ctaText: "Join Serious Candidates on Pro (₦1,000) →",
    ctaSubtext: "Unlimited access across all 4 subjects"
  },
  {
    id: 20,
    subject: "This Monday will never come back: Make the decision today",
    preheader: "Stop waiting for the 'perfect day' to begin serious revision. Today is that day.",
    badge: "Decisive Action",
    badgeBg: "#ecfdf5",
    badgeColor: "#047857",
    badgeBorder: "#a7f3d0",
    headline: "One month from now, you will wish you had started today",
    paragraphs: [
      "Procrastination is the silent dream-killer of thousands of UTME applicants. 'I will subscribe next week. I will start reading next month.'",
      "And before you know it, registration has closed, exam slips are printed, and you are 2 weeks away from the CBT centre with half the syllabus untouched.",
      "Break the cycle this Monday morning. For ₦1,000, unlock unlimited CBT mocks, 30+ years of past questions with verified step-by-step solutions, and full offline practice on JAMBPrep Pro."
    ],
    highlightBox: {
      title: "Start Today:",
      content: "Make this Monday the turning point of your UTME journey. Activate Pro and give your dream course everything you've got."
    },
    ctaText: "Start Your 300+ Week Now (₦1,000) →",
    ctaSubtext: "Instant activation · 50% discount · Cancel anytime"
  }
];

/**
 * Returns ISO week number for a given date.
 */
export function getIsoWeekNumber(d: Date = new Date()): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * Deterministically selects one of the 20 campaign variations based on the current ISO week.
 * Cycles smoothly from week 1 to 20, then repeats.
 */
export function getCampaignVariation(day: 'friday' | 'monday', date: Date = new Date()): CampaignVariation {
  const weekNum = getIsoWeekNumber(date);
  const list = day === 'friday' ? FRIDAY_CAMPAIGN_VARIATIONS : MONDAY_CAMPAIGN_VARIATIONS;
  const index = ((weekNum - 1) % list.length + list.length) % list.length;
  return list[index];
}
