import { SmtpClient } from '../worker/services/smtp-client.ts';
import {
  renderFridayWeekendStudyEmail,
  renderMondayMotivationEmail,
  buildLifecycleMimeMessage,
} from '../worker/services/lifecycle-email-templates.ts';

const smtpConfig = {
  host: 'send.lecterniq.com',
  port: 465,
  user: 'noreply@send.lecterniq.com',
  pass: '1{$K;AfWHbG^1VC#',
};

const client = new SmtpClient(smtpConfig);

const targetEmails = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const recipients = targetEmails.length > 0
  ? targetEmails
  : ['abdulquddusakanbi42@gmail.com', 'abdulquddusakanbi@gmail.com'];

async function run() {
  console.log(`Sending preview test emails to: ${recipients.join(', ')}`);

  for (const recipient of recipients) {
    console.log(`\n--- Preparing emails for ${recipient} ---`);

    // 1. Friday Campaign
    const fridayData = renderFridayWeekendStudyEmail({
      studentName: 'Abdulquddus',
      pricingUrl: 'https://jambprep.lecterniq.com/pricing',
      practiceUrl: 'https://jambprep.lecterniq.com/practice',
      dashboardUrl: 'https://jambprep.lecterniq.com/dashboard',
    });

    const fridayMime = buildLifecycleMimeMessage({
      from: smtpConfig.user,
      to: recipient,
      replyTo: 'support@lecterniq.com',
      subject: `[TEST PREVIEW - FRIDAY] ${fridayData.subject}`,
      html: fridayData.html,
      text: fridayData.text,
    });

    console.log(`Sending Friday test email: "${fridayData.subject}"...`);
    const friResult = await client.sendMail({
      from: smtpConfig.user,
      to: recipient,
      rawMessage: fridayMime.rawMessage,
    });
    console.log(`✓ Friday email delivered to ${recipient}:`, friResult.response);

    // Pause 1 second between deliveries
    await new Promise((r) => setTimeout(r, 1000));

    // 2. Monday Campaign
    const mondayData = renderMondayMotivationEmail({
      studentName: 'Abdulquddus',
      pricingUrl: 'https://jambprep.lecterniq.com/pricing',
      practiceUrl: 'https://jambprep.lecterniq.com/practice',
      dashboardUrl: 'https://jambprep.lecterniq.com/dashboard',
    });

    const mondayMime = buildLifecycleMimeMessage({
      from: smtpConfig.user,
      to: recipient,
      replyTo: 'support@lecterniq.com',
      subject: `[TEST PREVIEW - MONDAY] ${mondayData.subject}`,
      html: mondayData.html,
      text: mondayData.text,
    });

    console.log(`Sending Monday test email: "${mondayData.subject}"...`);
    const monResult = await client.sendMail({
      from: smtpConfig.user,
      to: recipient,
      rawMessage: mondayMime.rawMessage,
    });
    console.log(`✓ Monday email delivered to ${recipient}:`, monResult.response);

    // Pause 1 second between recipients
    await new Promise((r) => setTimeout(r, 1000));
  }

  console.log('\nAll test preview emails successfully dispatched!');
}

run().catch((err) => {
  console.error('Failed to send test emails:', err);
  process.exit(1);
});
