import { SmtpClient } from '../worker/services/smtp-client.ts';
import {
  renderFridayWeekendStudyEmail,
  renderMondayMotivationEmail,
  buildLifecycleMimeMessage,
} from '../worker/services/lifecycle-email-templates.ts';
import {
  FRIDAY_CAMPAIGN_VARIATIONS,
  MONDAY_CAMPAIGN_VARIATIONS,
} from '../worker/services/campaign-variations.ts';

const smtpConfig = {
  host: 'send.lecterniq.com',
  port: 465,
  user: 'noreply@send.lecterniq.com',
  pass: '1{$K;AfWHbG^1VC#',
};

const client = new SmtpClient(smtpConfig);

const targetEmail = process.argv[2] || 'abdulquddusakanbi42@gmail.com';

async function sendAll40() {
  console.log(`\n======================================================`);
  console.log(`Starting delivery of all 40 campaign emails to: ${targetEmail}`);
  console.log(`Total: 20 Friday Variations + 20 Monday Variations`);
  console.log(`======================================================\n`);

  let successCount = 0;
  let failCount = 0;

  // 1. Send all 20 Friday variations
  console.log('>>> Sending 20 Friday Weekend Study Variations...\n');
  for (let i = 0; i < FRIDAY_CAMPAIGN_VARIATIONS.length; i++) {
    const v = FRIDAY_CAMPAIGN_VARIATIONS[i];
    const indexStr = String(v.id).padStart(2, '0');

    try {
      const emailContent = renderFridayWeekendStudyEmail({
        studentName: 'Abdulquddus',
        pricingUrl: 'https://jambprep.lecterniq.com/pricing',
        practiceUrl: 'https://jambprep.lecterniq.com/practice',
        dashboardUrl: 'https://jambprep.lecterniq.com/dashboard',
        variation: v,
      });

      const { rawMessage } = buildLifecycleMimeMessage({
        from: smtpConfig.user,
        to: targetEmail,
        replyTo: 'support@lecterniq.com',
        subject: `[FRIDAY ${indexStr}/20] ${emailContent.subject}`,
        html: emailContent.html,
        text: emailContent.text,
      });

      const res = await client.sendMail({
        from: smtpConfig.user,
        to: targetEmail,
        rawMessage,
      });

      console.log(`[✓ ${indexStr}/20 Friday] Sent: "${v.subject}" (${res.response})`);
      successCount++;
    } catch (err) {
      console.error(`[✗ ${indexStr}/20 Friday] Failed: "${v.subject}":`, err.message || err);
      failCount++;
    }

    // Pace 600ms between emails
    await new Promise((r) => setTimeout(r, 600));
  }

  // 2. Send all 20 Monday variations
  console.log('\n>>> Sending 20 Monday Motivation Variations...\n');
  for (let i = 0; i < MONDAY_CAMPAIGN_VARIATIONS.length; i++) {
    const v = MONDAY_CAMPAIGN_VARIATIONS[i];
    const indexStr = String(v.id).padStart(2, '0');

    try {
      const emailContent = renderMondayMotivationEmail({
        studentName: 'Abdulquddus',
        pricingUrl: 'https://jambprep.lecterniq.com/pricing',
        practiceUrl: 'https://jambprep.lecterniq.com/practice',
        dashboardUrl: 'https://jambprep.lecterniq.com/dashboard',
        variation: v,
      });

      const { rawMessage } = buildLifecycleMimeMessage({
        from: smtpConfig.user,
        to: targetEmail,
        replyTo: 'support@lecterniq.com',
        subject: `[MONDAY ${indexStr}/20] ${emailContent.subject}`,
        html: emailContent.html,
        text: emailContent.text,
      });

      const res = await client.sendMail({
        from: smtpConfig.user,
        to: targetEmail,
        rawMessage,
      });

      console.log(`[✓ ${indexStr}/20 Monday] Sent: "${v.subject}" (${res.response})`);
      successCount++;
    } catch (err) {
      console.error(`[✗ ${indexStr}/20 Monday] Failed: "${v.subject}":`, err.message || err);
      failCount++;
    }

    // Pace 600ms between emails
    await new Promise((r) => setTimeout(r, 600));
  }

  console.log(`\n======================================================`);
  console.log(`Finished sending 40 campaign emails.`);
  console.log(`Delivered: ${successCount} | Failed: ${failCount}`);
  console.log(`======================================================\n`);
}

sendAll40().catch((err) => {
  console.error('Fatal dispatch error:', err);
  process.exit(1);
});
