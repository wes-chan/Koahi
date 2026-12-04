import "server-only";

const DISCORD_API = "https://discord.com/api/v10";

export async function sendDiscord(embeds: object[]) {
  const res = await fetch(process.env.DISCORD_WEBHOOK!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ embeds: embeds }),
  });
  if (!res.ok){
    throw new Error(`Discord failed: ${res.status} ${await res.text()}`)
  }
  
}

export async function sendDM(discordId: string, embeds: object[]){
  const channelRes = await fetch(`${DISCORD_API}/users/@me/channels`, {
    method: "POST",
    headers: {"Content-Type": "application/json", "Authorization": `Bot ${process.env.BOT_TOKEN}`},
    body: JSON.stringify({ recipient_id: discordId})

  })

  if (!channelRes.ok){
    throw new Error(`Discord DMs failed: ${channelRes.status} ${await channelRes.text()}`)
  }

  const channel = await channelRes.json();

  const messageRes = await fetch(`${DISCORD_API}/channels/${channel.id}/messages`, {
    method: "POST",
    headers: {"Content-Type": "application/json", "Authorization": `Bot ${process.env.BOT_TOKEN}`},
    body: JSON.stringify({ embeds: embeds})
  })

  if (!messageRes.ok){
    throw new Error(`DM channel failed: ${messageRes.status} ${await messageRes.text()}`)
  }



}