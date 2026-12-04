// ===========================================================================
// MOD LIST — this is the only file you edit to add or change a mod.
//
// Adding a mod:
//   1. Add an entry below.
//   2. Copy any folder in /mods (e.g. mods/audify), rename it to the new slug,
//      and change data-mod="…" plus the <title> and description in its index.html.
//
// Fields
//   slug         folder name; the page lives at /mods/<slug>/
//   name         display name
//   tagline      one line, shown on the card and at the top of the page
//   tags         short labels shown on the card (e.g. "VFX", "Port")
//   repo + tag   the GitHub release the Download button pulls the .jar from
//   thumbnail    square image
//   credit       (optional) who made the original, for unofficial ports
//   about        (optional) description; a blank line starts a new paragraph
//   features     (optional) bullet list
//   requires     (optional) replaces the default requirements list
//   sections     (optional) extra blocks: [{ title: "…", html: "<p>…</p>" }]
//   banner       (optional) wide image shown at the top of the About section
//   screenshots  (optional) [{ src: "https://….png", caption: "…" }]
// ===========================================================================

const SITE = {
  mc: "26.3",
  loader: "Fabric",
  fabricApiUrl: "https://modrinth.com/mod/fabric-api",
  fabricInstallerUrl: "https://fabricmc.net/use/installer/",
  discordUrl: "https://discord.gg/f4UkRFBQJy",
  tiktokUrl: "https://www.tiktok.com/@gduckmc",
  youtubeUrl: "https://www.youtube.com/@GDuck",
  // The mod shown in the big "Featured" card on the home page.
  featured: "audify"
};

const RAW = "https://raw.githubusercontent.com/peureumen/mods/refs/heads/main/";

const githubMods = [
  {
    slug: "jcraft",
    name: "JCraft",
    repo: "peureumen/mods",
    tag: "jcraftreleases",
    thumbnail: RAW + "jcraftthmb.png",
    tagline: "A free VFX/HUD mod for Minecraft 26.3.",
    tags: ["VFX", "HUD"]
  },
  {
    slug: "audify",
    name: "Audify",
    repo: "peureumen/mods",
    tag: "audifyreleases",
    thumbnail: RAW + "audifythmb.png",
    tagline: "A free SFX mod for Minecraft 26.3.",
    tags: ["SFX"]
  },
  {
    slug: "damage-indicators-3",
    name: "Damage Indicators 3.0",
    repo: "peureumen/mods",
    tag: "dmginreleases",
    thumbnail: RAW + "dmginthmb.png",
    tagline: "Unofficial Java port from Pixelbiester for Minecraft 26.3.",
    tags: ["HUD", "Port"],
    credit: "Unofficial Java port of Damage Indicators 3.0 by Pixelbiester."
  },
  {
    slug: "damage-effects",
    name: "Damage Effects",
    repo: "peureumen/mods",
    tag: "dmgeff",
    thumbnail: "https://github.com/peureumen/mods/blob/main/dmgeff.png?raw=true",
    tagline: "Unofficial Java port from Bayu for Minecraft 26.3.",
    tags: ["VFX", "Port"],
    credit: "Unofficial Java port of Damage Effects by Bayu."
  },
  {
    slug: "home-builder",
    name: "Home Builder",
    repo: "peureumen/mods",
    tag: "hmbuildreleases",
    thumbnail: RAW + "hmbild.png",
    tagline: "Build your dream home with Chief Chick and the Builder Crew!",
    tags: ["Building", "Port"],
    credit: "Unofficial Java port of the House Builder Add-On by Overtales Studio. Not affiliated with or endorsed by Overtales Studio.",
    banner: "https://content1.prod.catalog.playfab.com/pf-namespace-b63a0803d3653643/19448669-a1f2-443d-84b3-9735d94071d3/house_builder_addon_panorama_0.jpg",
    about:
      "Building your dream home has never been easier!\n\n" +
      "Tired of spending hours gathering blocks and building houses? Let someone else do the hard work!\n\n" +
      "Meet Chief Chick and the Builder Crew, your very own construction team. Choose from hundreds of ready-made structures, preview them before building, and watch as the crew brings your dream home or entire town to life.",
    requires: [
      "Minecraft Java Edition 26.3",
      "Fabric Loader 0.19.5 or newer",
      "Fabric API",
      "GeckoLib",
      "Java 25 or newer"
    ],
    sections: [
      {
        title: "What’s inside",
        html:
          "<h3>300+ structures to build</h3>" +
          "<p>Single houses, mega houses, nature structures, general structures and extra buildings and decorations. Every house comes furnished and ready to move in.</p>" +
          "<h3>Chief Chick &amp; the Builder Crew</h3>" +
          "<p>You’re not building alone. The crew handles the construction while you focus on designing your world.</p>" +
          "<h3>Builder Table</h3>" +
          "<ul><li>Browse available structures.</li><li>Check previews before building.</li><li>See construction costs and structure sizes.</li><li>Confirm or cancel your selected build.</li><li>Adjust construction speed in the settings.</li></ul>" +
          "<h3>Mega houses &amp; empty plots</h3>" +
          "<p>Build a Mega House and get six extra empty plots. Use Plot Tables to fill them with houses, farms, gardens, workshops and more, and shape your own little town.</p>" +
          "<h3>Trading &amp; economy</h3>" +
          "<p>Meet the Builder Villagers and their professions. Trade construction materials, nature blocks and other resources for the Emeralds and Emerald Blocks your next build needs.</p>" +
          "<h3>Guidebook</h3>" +
          "<p>An in-game guidebook explains how the mod works, lists structure info, and gives you access to the settings.</p>"
      },
      {
        title: "Settings",
        html:
          "<ul>" +
          "<li><strong>Build Speed:</strong> how quickly structures are constructed.</li>" +
          "<li><strong>Build Particles:</strong> toggle construction particles.</li>" +
          "<li><strong>Ignore Block:</strong> configure building restrictions.</li>" +
          "<li><strong>UI Scale:</strong> adjust the interface size.</li>" +
          "</ul>"
      }
    ]
  },
  {
    slug: "shouldersandbeyond",
    name: "Shoulders & Beyond",
    repo: "peureumen/mods",
    tag: "snbreleases",
    thumbnail: RAW + "snbthmb.png",
    tagline: "Punchy! Moves' shoulder surfing camera-like!",
    tags: ["Camera"]
  },
  {
    slug: "advanced-compass",
    name: "Advanced Compass++",
    repo: "peureumen/mods",
    tag: "advcomreleases",
    thumbnail: RAW + "advthmb.png",
    tagline: "Unofficial port of Advanced Compass to 26.3",
    tags: ["HUD", "Port"],
    credit: "Unofficial port of Advanced Compass."
  },
  {
    slug: "after-effects-plus",
    name: "After Effects+",
    repo: "peureumen/mods",
    tag: "afteffreleases",
    thumbnail: RAW + "aethmb.png",
    tagline: "Unofficial port of Combat Effects to 26.3",
    tags: ["VFX", "Port"],
    credit: "Unofficial port of Combat Effects."
  }
];
