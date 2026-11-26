import postgres from 'postgres';
import fs from 'fs';

if (fs.existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

const dbUrl = process.env.DATABASE_URL || process.env.TRANSACTION_DATABASE_URL || process.env.DIRECT_DATABASE_URL;
if (!dbUrl) {
  console.error("Missing database URL");
  process.exit(1);
}

const sql = postgres(dbUrl, { max: 1 });

const SEED_ARTICLES = [
  {
    title: "JAMB 2026 Registration Guide: Official Dates, Profile Code, and Requirements",
    slug: "jamb-2026-registration-guide-dates-requirements-profile-code",
    excerpt: "Everything prospective UTME candidates need to know about the 2026 registration process, NIN profile creation via 55019, fee breakdown, and accredited CBT center warnings.",
    category: "news",
    status: "published",
    isPinned: true,
    readingTimeMinutes: 4,
    publishedAt: new Date(),
    content: `## Official JAMB 2026 UTME Registration Overview

The Joint Admissions and Matriculation Board (JAMB) conducts the Unified Tertiary Matriculation Examination (UTME) annually for candidates seeking admission into Nigerian universities, polytechnics, and colleges of education.

Getting your registration right the first time avoids costly profile mismatches, center re-allocation, or outright disqualification.

### 1. Essential Requirements Before Registration
Before heading to any accredited Computer Based Test (CBT) center, ensure you have the following:

- **National Identification Number (NIN):** A valid NIN is strictly mandatory. Ensure your date of birth, surname, and first name match your O-Level records.
- **Dedicated Phone Number:** Use a personal SIM card that will remain active throughout your entire admission cycle. Do not borrow a friend or agent's phone line.
- **Active Email Address:** You will need this to access the JAMB e-Facility portal and print examination slips.
- **Approved O-Level Results:** WAEC, NECO, or NABTEB with minimum 5 credits in relevant subjects (or awaiting result status).

### 2. How to Generate Your 10-Digit JAMB Profile Code
To generate your profile code, send an SMS from your registered phone number:

> Send **NIN** followed by a space and your **11-digit NIN** (e.g. \`NIN 12345678901\`) to **55019** or **66019**.

**Cost:** Ensure you have at least ₦50 airtime on your line (do not use borrowed airtime). You will receive a 10-character profile code via SMS. Keep this code secure.

### 3. Fee Breakdown & e-PIN Procurement
The cost of registration typically comprises:

- **UTME e-PIN without Mock:** ₦6,200
- **UTME e-PIN with Optional Mock Exam:** ₦7,700
- **Direct Entry (DE) e-PIN:** ₦6,200

> [!NOTE]
> Accredited CBT centers are strictly prohibited from charging extra service fees beyond the official bank draft/e-PIN price. Report any center charging unauthorized administrative fees.

### 4. Prescribed Reading Text for Use of English
All UTME candidates, regardless of their course or faculty, are tested on the designated English reading text. Dedicate time daily to study character analysis, themes, vocabulary, and chapter summaries.

---

### Practice With JAMBPrep Pro
Master your 4 registered subjects under realistic exam conditions. Practice with over 8,400 past questions, instant step-by-step explanations, and timed simulations.`
  },
  {
    title: "How to Solve the 5 Most Repeated Physics Electric Current Questions in UTME",
    slug: "how-to-solve-most-repeated-physics-electric-current-questions-jamb",
    excerpt: "Step-by-step mathematical breakdown of the top 5 electricity and internal resistance questions that appear consistently in JAMB Physics, complete with formulas.",
    category: "solution",
    status: "published",
    isPinned: false,
    readingTimeMinutes: 5,
    publishedAt: new Date(Date.now() - 86400000), // 1 day ago
    content: `## Conquering Current Electricity in JAMB Physics

Current electricity is one of the highest-yield topics in the official JAMB Physics syllabus, typically contributing between **4 to 6 questions** out of 40 in every examination paper.

Below, we break down the mathematical formulas and step-by-step solutions for the five most recurring conceptual problems.

---

### Question 1: Electromotive Force (E.M.F) & Internal Resistance
**Problem:** A cell of e.m.f $E$ and internal resistance $r$ supplies a current of $0.5\\text{ A}$ to a $4\\,\\Omega$ external resistor. When the external resistance is increased to $9\\,\\Omega$, the current drops to $0.25\\text{ A}$. Calculate the internal resistance $r$ and e.m.f $E$.

#### Step-by-Step Solution:
The fundamental relationship for a complete circuit with internal resistance is:
$$E = I(R + r)$$

From the first condition ($I_1 = 0.5\\text{ A}, R_1 = 4\\,\\Omega$):
$$E = 0.5(4 + r) = 2.0 + 0.5r \\quad \\text{--- (Equation 1)}$$

From the second condition ($I_2 = 0.25\\text{ A}, R_2 = 9\\,\\Omega$):
$$E = 0.25(9 + r) = 2.25 + 0.25r \\quad \\text{--- (Equation 2)}$$

Equating Equation (1) and Equation (2):
$$2.0 + 0.5r = 2.25 + 0.25r$$
$$0.5r - 0.25r = 2.25 - 2.0$$
$$0.25r = 0.25 \\implies r = 1\\,\\Omega$$

Substitute $r = 1\\,\\Omega$ back into Equation (1):
$$E = 0.5(4 + 1) = 0.5(5) = 2.5\\text{ V}$$

**Correct Answer:** Internal resistance $r = 1\\,\\Omega$, e.m.f $E = 2.5\\text{ V}$.

---

### Question 2: Parallel Resistor Current Division
**Problem:** Two resistors of $6\\,\\Omega$ and $3\\,\\Omega$ are connected in parallel across a $12\\text{ V}$ battery of negligible internal resistance. What is the current flowing through the $6\\,\\Omega$ resistor?

#### Step-by-Step Solution:
In a parallel circuit, the potential difference across each branch is identical:
$$V_1 = V_2 = V_{\\text{total}} = 12\\text{ V}$$

Applying Ohm’s Law directly to the $6\\,\\Omega$ branch:
$$I = \\frac{V}{R} = \\frac{12\\text{ V}}{6\\,\\Omega} = 2.0\\text{ A}$$

> [!NOTE]
> Candidates often waste time finding the equivalent parallel resistance $R_{\\text{eq}} = \\frac{6 \\times 3}{6 + 3} = 2\\,\\Omega$ before using current division. While mathematically sound, solving branch current directly via $I = \\frac{V}{R}$ saves 30 crucial seconds!

---

### Key Formulas to Memorize for UTME Physics:
- Ohm's Law: $V = IR$
- Electrical Power: $P = IV = I^2R = \\frac{V^2}{R}$
- Electrical Energy / Work Done: $W = VIt = I^2Rt = Pt$
- Resistance & Resistivity: $R = \\frac{\\rho L}{A}$ where $A = \\pi r^2$`
  },
  {
    title: "Mastering the JAMB 8-Key CBT Method: How to Finish 180 Questions Without a Mouse",
    slug: "mastering-jamb-8-key-cbt-method-without-mouse",
    excerpt: "Discover how using the keyboard shortcuts (A, B, C, D, N, P, S, R) on the official JAMB CBT interface saves you 15 to 20 minutes on exam day.",
    category: "tips",
    status: "published",
    isPinned: false,
    readingTimeMinutes: 3,
    publishedAt: new Date(Date.now() - 172800000), // 2 days ago
    content: `## Why Relying on a Mouse Slows You Down in JAMB

In the UTME, time management is just as important as academic preparation. Candidates are given **120 minutes (2 hours)** to answer **180 questions** across 4 subjects:

- **Use of English:** 60 questions
- **3 Elective Subjects:** 40 questions each (120 questions total)

That equates to **exactly 40 seconds per question**, including the time it takes to read passages, work through mathematical formulas, and shade your choice.

At many CBT centers, optical mice can be sticky, jittery, or poorly calibrated. Moving the cursor to click an option, and then dragging it down to click the "Next" button, wastes **4 to 6 seconds per question**. Over 180 questions, that translates to over **15 minutes of wasted time**.

---

### The Official 8-Key Keyboard Shortcuts

JAMB designed an 8-key shortcut system that works on all standard computer keyboards. You do not need to touch the mouse once the exam starts:

| Key | Action | What It Does |
| :---: | :---: | :--- |
| **A** | Choose Option A | Instantly selects option A |
| **B** | Choose Option B | Instantly selects option B |
| **C** | Choose Option C | Instantly selects option C |
| **D** | Choose Option D | Instantly selects option D |
| **N** | Next Question | Advances forward to the next question |
| **P** | Previous Question | Returns back to the previous question |
| **S** | Submit Exam | Prompts the final submission dialog (*Do not press until done!*) |
| **R** | Reverse / Return | Cancels the submission prompt and returns to questions |

---

### The 3-Finger Rhythm Method
Train your left and right hands during mock sessions:

1. **Left Hand:** Position fingers over **A, B, C, D**.
2. **Right Hand:** Position fingers over **N (Next)** and **P (Previous)**.
3. As soon as you spot the correct option in your mind, tap the letter with your left hand, immediately tap **N** with your right hand, and your screen instantly loads the next question without delay.

### Practice the 8-Key Method on JAMBPrep
JAMBPrep's desktop CBT interface fully supports the exact same 8-key navigation shortcuts. Train your muscle memory before exam day so you can work through questions with speed and confidence.`
  }
];

async function seed() {
  console.log("Seeding initial authentic blog posts...");

  for (const article of SEED_ARTICLES) {
    const existing = await sql`SELECT id FROM blog_posts WHERE slug = ${article.slug}`;
    if (existing.length > 0) {
      console.log(`- Updating existing article: ${article.slug}`);
      await sql`
        UPDATE blog_posts SET
          title = ${article.title},
          excerpt = ${article.excerpt},
          content = ${article.content},
          category = ${article.category},
          status = ${article.status},
          is_pinned = ${article.isPinned},
          reading_time_minutes = ${article.readingTimeMinutes},
          published_at = ${article.publishedAt},
          updated_at = NOW()
        WHERE slug = ${article.slug}
      `;
    } else {
      console.log(`+ Inserting article: ${article.slug}`);
      await sql`
        INSERT INTO blog_posts (
          title, slug, excerpt, content, category, status, is_pinned, reading_time_minutes, published_at
        ) VALUES (
          ${article.title}, ${article.slug}, ${article.excerpt}, ${article.content},
          ${article.category}, ${article.status}, ${article.isPinned}, ${article.readingTimeMinutes},
          ${article.publishedAt}
        )
      `;
    }
  }

  console.log("✓ Seeding completed successfully!");
  await sql.end();
}

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
