import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN  ,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

app.event('member_joined_channel', async ({event, say}) => {
  if (event.channel === process.env.CHANNEL_ID){
    await say(`yo <@${event.user}>, welcome to insidejokeoftheyear! im jolly aly, the jolly and cooler version of aly.`)
  }
});


app.command('/jollytime', async ({command, ack, respond})=> {
  await ack();
  await respond({text : `hey <@${command.user_id}>, its time to get jolly! this advent, lets all dm aly with the word jolly and let's fill his dms!`, response_type: 'in_channel'});
});


app.command(`/about`, async ({command, ack, respond}) => {
  await ack();
  await respond({text : `hey <@${command.user_id}>, im jolly aly, the jolly and cooler version of aly.`, response_type: 'in_channel'});
});


app.event('app_mention', async ({event, say, client}) => {
  if (event.text?.toLowerCase().includes('jolly')) {
    await client.reactions.add({channel: event.channel, timestamp: event.ts, name: 'check-aly'})
    await say({text:"join the greatest inside joke in hc! lets all dm aly with the word jolly and let's fill his dms!", thread_ts: event.ts})
  }
});

export default { fetch: receiver.fetch};