export interface CompleteUniversityProfileEmailData {
  displayName?: string | null;
  onboardingUrl?: string;
}

export function renderCompleteUniversityProfileEmail({
  displayName = "Candidate",
  onboardingUrl = "https://jambprep.lecterniq.com/onboarding?step=2",
}: CompleteUniversityProfileEmailData = {}) {
  const name = displayName?.trim() || "Candidate";
  const subject = "Complete your JAMBPrep profile: Select your target university";

  const text = `Hello ${name},

We noticed that your JAMBPrep profile is missing your target higher institution (university, polytechnic, or college).

Selecting your first-choice institution is essential because it allows our diagnostic coach and CBT mock simulator to calibrate your target UTME score and practice recommendations against your university's official cut-off benchmarks.

You can now search and select from over 300+ NUC-accredited Federal, State, and Private universities in Nigeria by name or acronym (e.g. UNILAG, UNILORIN, OAU, ABU, KWASU, UI, Covenant).

Click the link below to select your university:
${onboardingUrl}

Best regards,
The JAMBPrep Team · by LecternIQ
`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Complete Your JAMBPrep Profile</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F6F8F5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0f172a; line-height: 1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #F6F8F5; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width: 560px; background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          
          <!-- Header Bar -->
          <tr>
            <td style="padding: 28px 32px 20px 32px; border-bottom: 1px solid #f1f5f9;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td>
                    <div style="font-size: 18px; font-weight: 700; color: #092E28; letter-spacing: -0.02em;">
                      <span style="display: inline-block; width: 20px; height: 20px; background-color: #116149; border-radius: 6px; vertical-align: middle; margin-right: 8px;"></span>
                      JAMBPrep <span style="font-size: 13px; font-weight: 400; color: #64748b;">· by LecternIQ</span>
                    </div>
                  </td>
                  <td align="right">
                    <span style="display: inline-block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; background-color: #ecfdf5; color: #116149; padding: 4px 10px; border-radius: 9999px; border: 1px solid #a7f3d0;">
                      Action Required
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body Content -->
          <tr>
            <td style="padding: 32px;">
              <h1 style="margin: 0 0 16px 0; font-size: 20px; font-weight: 700; color: #092E28; line-height: 1.3;">
                Complete your target university selection
              </h1>

              <p style="margin: 0 0 16px 0; font-size: 14px; color: #334155; line-height: 1.6;">
                Hello ${name},
              </p>

              <p style="margin: 0 0 16px 0; font-size: 14px; color: #334155; line-height: 1.6;">
                We noticed that your JAMBPrep profile is missing your <strong>target higher institution</strong> (university, polytechnic, or college).
              </p>

              <p style="margin: 0 0 20px 0; font-size: 14px; color: #334155; line-height: 1.6;">
                Selecting your first-choice institution is essential because it allows our diagnostic coach and CBT mock simulator to calibrate your target UTME score and practice recommendations against your university's official cut-off benchmarks.
              </p>

              <!-- Highlight Callout Box -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #116149; border-radius: 8px; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 14px 16px;">
                    <div style="font-size: 13px; font-weight: 600; color: #092E28; margin-bottom: 4px;">
                      Search over 300+ accredited institutions
                    </div>
                    <div style="font-size: 13px; color: #64748b; line-height: 1.5;">
                      You can now search by name or acronym (e.g. UNILAG, UNILORIN, OAU, ABU, KWASU, UI, Covenant) using our newly updated institution directory.
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Action Button -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom: 28px;">
                <tr>
                  <td align="center">
                    <a href="${onboardingUrl}" style="display: inline-block; background-color: #116149; color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 13px 32px; border-radius: 9999px; text-align: center;">
                      Select Your Target University &rarr;
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0; font-size: 12px; color: #64748b; line-height: 1.5;">
                Or copy and paste this link into your browser:<br>
                <a href="${onboardingUrl}" style="color: #116149; word-break: break-all;">${onboardingUrl}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 32px; background-color: #fafafa; border-top: 1px solid #f1f5f9; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                JAMBPrep by LecternIQ · Authentic UTME preparation & syllabus mastery.<br>
                Need help? Reply directly to this email.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, text, html };
}
