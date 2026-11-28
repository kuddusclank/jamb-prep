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

const postData = {
  title: "JAMB Announces Tentative 2027 UTME & Direct Entry Timetable: Proposed Registration & Exam Dates",
  slug: "jamb-2027-tentative-timetable-registration-exam-dates",
  excerpt: "JAMB has released a tentative schedule of activities ahead of the 2027 UTME and Direct Entry exercise. Candidates are advised to note these proposed dates while bearing in mind that the calendar remains subject to official review and adjustments.",
  category: "news",
  status: "published",
  isPinned: true,
  readingTimeMinutes: 4,
  publishedAt: new Date(),
  content: `## Official Announcement: Tentative 2027 UTME & Direct Entry Timetable

The Joint Admissions and Matriculation Board (JAMB) has rolled out a tentative calendar of events ahead of the **2027 Unified Tertiary Matriculation Examination (UTME)** and **Direct Entry (DE)** admissions exercise.

> [!NOTE]
> **Advisory on Provisional Schedule:**  
> The timeline below reflects the tentative dates announced ahead of the 2027 examination cycle. As with all academic calendars, these proposed dates are **subject to change** or confirmation by the Joint Admissions and Matriculation Board (JAMB). Candidates should treat this roadmap as a planning guide while staying alert for official gazettes.

Whether you are a secondary school student preparing for your first attempt, an O-Level candidate writing with awaiting results, or a Direct Entry applicant upgrading from ND, NCE, or IJMB, understanding this provisional roadmap will help you pace your preparations effectively.

---

### Tentative 2027 Examination Timetable (Subject to Change)

| S/N | Activity | Proposed Scheduled Date |
| :---: | :--- | :--- |
| **1** | Sale of UTME Application Documents (e-PINs) | **3rd December 2026 – 19th January 2027** *(Tentative)* |
| **2** | Registration of UTME at Accredited CBT Centres | **9th December 2026 – 17th January 2027** *(Tentative)* |
| **3** | Close of Mock Exam Selection | **20th December 2026** *(Tentative)* |
| **4** | Final Close of Registration | **15th January 2027** *(Tentative)* |
| **5** | National Mock Examination | **20th February 2027** *(Tentative)* |
| **6** | Main Unified Tertiary Matriculation Examination (UTME) | **15th March – 25th March 2027** *(Tentative)* |
| **7** | Sale & Registration of Direct Entry (DE) | **18th January – 10th March 2027** *(Tentative)* |

---

### Key Observations & Critical Deadlines

> [!IMPORTANT]
> **Mock Exam Selection Closes Early (20th December 2026):**  
> Under this proposed timeline, the **Close of Mock Exam Selection is slated for 20th December 2026**—just 11 days after CBT centre registration opens. Candidates who wish to sit the optional mock exam to test their speed and CBT readiness in a real test hall must complete their registration before this early cutoff.

> [!WARNING]
> **Strict Window for CBT Center Registration:**  
> While the sale of e-PINs is slated through 19th January, physical biometric capturing and profile finalization at accredited CBT centres is proposed to close on **17th January 2027**. Candidates are strongly encouraged not to wait until the final days, as network congestion and biometric queues are common near registration deadlines.

> [!NOTE]
> **Direct Entry (DE) Registration is Restricted:**  
> Direct Entry registration is scheduled from **18th January to 10th March 2027**, and takes place **strictly at official JAMB State and Zonal Offices nationwide**. Private cybercafés and third-party commercial centres are not authorized to process DE applications.

---

### Pre-Registration Checklist: Get Ready in Advance

Because these dates remain tentative and subject to change, getting your prerequisites ready early guarantees you will not be caught off guard if registration windows are tightened:

1. **National Identification Number (NIN):** A valid NIN is strictly mandatory. Double-check that your date of birth, surname, and first name on your NIMC slip match your WAEC/NECO records exactly to prevent mismatch issues.
2. **Dedicated Mobile Line:** Obtain your 10-character Profile Code by sending \`NIN [Your 11-digit NIN]\` via SMS to **55019** or **66019** from a personal SIM card that will remain active throughout your entire university admission cycle.
3. **Verified Subject Combinations:** Confirm the mandatory 4-subject combination required by your target institution using the official JAMB brochure or the [JAMBPrep Course Combinations Tool](/combinations).
4. **O-Level Verification:** Ensure your minimum 5 credits (including Mathematics and English Language) are verified or properly marked as "Awaiting Result" (AR).

---

### Preparing for the March 2027 Examination Window

The provisional timetable sets the main UTME across a **10-day testing window from 15th to 25th March 2027**. 

Even if minor adjustments occur, candidates have approximately 15 weeks from the start of registration to the commencement of exams. Successful candidates do not wait for the final timetable before beginning their revision—start practicing with past questions, timing yourself with realistic 40-second pacing, and mastering your syllabus topics early.
`
};

async function insertPost() {
  console.log("Inserting or updating tentative 2027 timetable blog post...");
  
  // Upsert by slug
  const result = await sql`
    INSERT INTO blog_posts (
      title,
      slug,
      excerpt,
      content,
      category,
      status,
      is_pinned,
      reading_time_minutes,
      views_count,
      published_at,
      created_at,
      updated_at
    ) VALUES (
      ${postData.title},
      ${postData.slug},
      ${postData.excerpt},
      ${postData.content},
      ${postData.category},
      ${postData.status},
      ${postData.isPinned},
      ${postData.readingTimeMinutes},
      0,
      ${postData.publishedAt},
      NOW(),
      NOW()
    )
    ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      excerpt = EXCLUDED.excerpt,
      content = EXCLUDED.content,
      category = EXCLUDED.category,
      status = EXCLUDED.status,
      is_pinned = EXCLUDED.is_pinned,
      reading_time_minutes = EXCLUDED.reading_time_minutes,
      updated_at = NOW()
    RETURNING id, title, slug, status, is_pinned, published_at;
  `;

  console.log("Successfully inserted/updated post:", result[0]);
  await sql.end();
}

insertPost().catch((err) => {
  console.error("Failed to insert blog post:", err);
  process.exit(1);
});
