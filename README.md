# YouTube TV — Minecraft Bedrock Add-On

YouTube TV is a Minecraft Bedrock Edition add-on that adds a custom TV block to your worlds, letting you store a YouTube link as the "channel" and show it to players who tune in. The add-on includes a custom 3D TV model with screen and stand, a crafting recipe, light emission for a powered-screen look, and a script that toggles the TV on and off when clicked and displays the stored link in chat. Because Minecraft Bedrock add-ons cannot open web pages or stream video, the TV shares the YouTube link as chat text that players can copy and open in the YouTube app or a browser on their device.

## Install

1. Get the `.mcaddon` file (build it from the packs or download a packaged release).
2. Open the `.mcaddon` file on any device running Minecraft Bedrock Edition. Both packs import automatically.
3. Create or edit a world and enable the behavior pack **YouTube TV** and the resource pack **YouTube TV Resources**.
4. Turn on the **Beta APIs** experiment for the world (required for the script module).
5. Optionally add a screen texture PNG at `YouTube_TV_RP/textures/blocks/tv_screen.png` (see the included design note) until then the engine uses its fallback texture.

## Use

1. Craft a TV at a crafting table: three iron ingots on top, redstone dust in the center, white wool on the sides of the bottom row, and a glass pane in the bottom middle. You can also find the TV in the Construction inventory tab in creative mode.
2. Place the TV block anywhere in the world.
3. Set the channel with the scriptevent command (run by any player):
   ```
   /scriptevent tvtube:link https://www.youtube.com/watch?v=YOUR_VIDEO_ID
   ```
4. Click (or long-press) the TV to turn it on. If a link is set, it is shown to the clicking player in chat with a note to copy it and open it in YouTube. Click again to turn the TV off.
5. Each TV remembers its own on/off state; breaking a TV clears its state. Setting a new link with the command updates the channel for all TVs.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/4b84bee5-734f-4fd7-ae75-a6a3d0725406?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=4b84bee5-734f-4fd7-ae75-a6a3d0725406
