import { world, system } from "@minecraft/server";

const TV_BLOCK = "tvtube:tv";
const powered = new Map(); // "x,y,z" -> true when the TV is on
let youtubeLink = "";

function locKey(block) {
  const l = block.location;
  return `${l.x},${l.y},${l.z}`;
}

// Set the link with: /scriptevent tvtube:link https://www.youtube.com/watch?v=xxxxx
system.afterEvents.scriptEventReceive.subscribe((ev) => {
  if (ev.id !== "tvtube:link") return;
  const source = ev.sourceEntity;
  if (!source || source.typeId !== "minecraft:player") return;
  const link = (ev.message || "").trim();
  if (!link) {
    source.sendMessage("§c[TV] Usage: /scriptevent tvtube:link <YouTube link>");
    return;
  }
  youtubeLink = link;
  world.sendMessage(`§a[TV] A screen was set to: §f${youtubeLink}`);
});

world.afterEvents.playerInteractWithBlock.subscribe((ev) => {
  const block = ev.block;
  if (!block || block.typeId !== TV_BLOCK) return;
  const player = ev.player;
  const key = locKey(block);
  const isOn = !powered.get(key);
  powered.set(key, isOn);

  if (isOn) {
    if (youtubeLink) {
      player.sendMessage(`§e[TV] §fThe TV turns on. §e▶ Now showing: §f${youtubeLink}`);
      player.sendMessage("§7[TV] Bedrock Edition cannot open websites or play video, so copy this link and open it in YouTube on your device.");
    } else {
      player.sendMessage("§e[TV] §fThe TV turns on, but no channel is set.");
      player.sendMessage("§7[TV] Set one with: /scriptevent tvtube:link <YouTube link>");
    }
  } else {
    player.sendMessage("§e[TV] §fThe TV turns off.");
  }
});

world.afterEvents.blockBreak.subscribe((ev) => {
  if (ev.brokenBlockPermutation.block.id === TV_BLOCK) {
    powered.delete(locKey(ev.block));
  }
});
