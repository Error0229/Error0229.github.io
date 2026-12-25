/**
 * Every project on the page. The project section and the skill graph both read
 * this list, so a change here shows up in both.
 *
 * category  Which filter tab it sits under: 'web3', 'fullstack', 'ai', 'game',
 *           'tools' or 'other'.
 * made      How the code was written:
 *             'hand'      Hand-coded: I wrote all of it
 *             'assisted'  AI-assisted: AI helped, I still wrote some of it
 *             'built'     AI-built: AI wrote it and I barely read the code
 * cover     File name in images/projects/ (1200x675 WebP, the whole picture
 *           with its own background filling any space left over).
 * alt       What the cover shows.
 * graph     Skill ids from js/network-graph.js.
 */
window.PROJECTS = [
  {
    id: 'dirt',
    name: 'Dirt',
    year: '2026',
    category: 'fullstack',
    made: 'built',
    cover: 'dirt',
    alt: 'The Dirt notes app on a desktop and on a phone',
    summary: 'Write a thought down in under two seconds, on Windows, Android or the command line.',
    about: 'Short for "Do I Remember That?". A note app built around speed: open it, type or talk, and get back to what you were doing. Notes sync between devices, and the server cannot read them.',
    facts: [
      ['Privacy', 'End-to-end encrypted; the server only stores ciphertext'],
      ['Voice', 'Speech is turned into text on the device'],
      ['Status', 'Version 0.1.0 is released'],
      ['Stack', 'Rust, Dioxus, axum, PostgreSQL']
    ],
    source: 'https://github.com/Error0229/dirt',
    live: 'https://dirt.catjam.dev',
    graph: ['rust', 'dioxus', 'axum', 'postgresql']
  },
  {
    id: 'lyryc',
    name: 'Lyryc',
    year: '2025–26',
    category: 'tools',
    made: 'built',
    cover: 'lyryc',
    alt: 'A Japanese lyric with furigana, half highlighted, above its English translation',
    summary: 'Synced lyrics that float over your other windows, with translation and furigana.',
    about: 'A Windows app and browser extension that shows the lyrics of the song playing in your browser, in a strip that stays on top of other windows. Each word lights up as it is sung.',
    facts: [
      ['Translation', 'Uses your own AI provider: OpenAI, Anthropic, Gemini or a local Ollama'],
      ['Japanese', 'Adds furigana above kanji'],
      ['No waiting', 'Prepares the next songs in a YouTube Music queue ahead of time'],
      ['Stack', 'Rust, Tauri, React, TypeScript, SQLite']
    ],
    source: 'https://github.com/Error0229/Lyryc',
    graph: ['rust', 'tauri', 'react', 'typescript', 'tailwind']
  },
  {
    id: 'groundline',
    name: 'Groundline',
    year: '2026',
    category: 'other',
    made: 'built',
    cover: 'groundline',
    alt: 'Satellite map of the San Joaquin Valley with sinking areas marked and a GPS comparison chart',
    summary: 'A map of sinking ground made from NASA-ISRO radar data and checked against GPS.',
    about: 'A team entry for NASA Space Apps 2026. It turns free NISAR satellite radar into a map of the San Joaquin Valley that anyone can open, and shows how close each reading is to a GPS station on the ground.',
    facts: [
      ['Finding', 'At least 170,900 people live on ground that sank 5 cm or more in a year'],
      ['Accuracy', 'In Madera, GPS reads −5.8 cm and the map around it −5.9 cm'],
      ['Filtering', 'Farmland is left out, because crops disturb the radar signal'],
      ['Stack', 'Python data pipeline, JavaScript map']
    ],
    source: 'https://github.com/Error0229/groundline',
    live: 'https://error0229.github.io/groundline',
    graph: ['python', 'javascript']
  },
  {
    id: 'blind-fortune-teller',
    name: 'Blind Fortune Teller',
    year: '2026',
    category: 'other',
    made: 'built',
    cover: 'blind-fortune-teller',
    alt: 'A birth chart readable on your own device, beside the scrambled pattern everyone else sees',
    summary: 'Fortune-telling on encrypted data: nobody sees your birthday, not even the server.',
    about: 'You send an encrypted birthday, a fortune teller supplies an encrypted rulebook, and the reading is computed without decrypting either one. You never see the formula and they never see you.',
    facts: [
      ['Encryption', 'CKKS homomorphic encryption, run on the Niobium Fog'],
      ['Correctness', '0 of 60 displayed scores differ from the unencrypted version'],
      ['Speed', '5 to 9 seconds per reading'],
      ['Stack', 'C++, Python, HTML']
    ],
    source: 'https://github.com/Error0229/blind-fortune-teller',
    graph: ['cpp', 'python']
  },
  {
    id: 'compo',
    name: 'Compo',
    year: '2024–25',
    category: 'other',
    made: 'hand',
    cover: 'compo',
    alt: 'A short Python function beside the x86-64 assembly Compo generates for it',
    summary: 'A compiler that turns a subset of Python into x86-64 assembly.',
    about: 'Written from scratch in OCaml. It reads Python source, checks the types, and writes assembly directly, with its own stack frames and heap-allocated lists and strings.',
    facts: [
      ['Tests', 'Passes all 105 supplied tests'],
      ['Front end', 'ocamllex lexer and Menhir parser'],
      ['Back end', 'Typed syntax tree straight to assembly, linked with a small C runtime'],
      ['Stack', 'OCaml, Menhir, Dune, x86-64 assembly']
    ],
    source: 'https://github.com/Error0229/Compo',
    graph: ['ocaml', 'x86asm', 'menhir', 'dune']
  },
  {
    id: 'naive-framework',
    name: 'ARC (Naive-Framework)',
    shortName: 'Naive-Framework',
    year: '2024–25',
    category: 'ai',
    made: 'hand',
    cover: 'arc',
    alt: 'Architecture diagram of the framework: a director switches one agent between environments',
    summary: 'Trains one agent across several Atari games instead of one agent per game.',
    about: 'My senior capstone, built with one teammate. Agents trained on one game usually fail on the next, so this framework maps different Atari games to one shared interface and switches or blends them during training.',
    facts: [
      ['Award', 'The paper received the IETAC Outstanding Paper Award'],
      ['Training', '10-million-step runs'],
      ['Algorithms', 'Rainbow and others, through DI-engine'],
      ['Stack', 'Python, PyTorch, DI-engine, Gymnasium']
    ],
    source: 'https://github.com/NTUT-RL-Lab/Naive-Framework',
    graph: ['python', 'diengine', 'pytorch', 'gymnasium']
  },
  {
    id: 'csf',
    name: 'cs-f',
    year: '2025–26',
    category: 'tools',
    made: 'built',
    cover: 'cs-f',
    alt: 'cs-f logo beside the list of languages it formats',
    summary: 'A DevToys extension that formats code in 46 languages, offline.',
    about: 'Paste code into DevToys and it is formatted as you type. Every formatter ships inside the extension, so nothing has to be installed and nothing leaves your computer.',
    facts: [
      ['Downloads', '3,400+ on NuGet, across seven releases'],
      ['Settings', '571 formatter options, grouped by language'],
      ['Formatters', 'Ruff for Python, dprint and its plugins for most others'],
      ['Stack', 'C#, .NET 8']
    ],
    source: 'https://github.com/Error0229/cs-f',
    graph: ['csharp', 'dotnet']
  },
  {
    id: 'spory',
    name: 'spory',
    year: '2026',
    category: 'tools',
    made: 'built',
    cover: 'spory',
    alt: 'The spory dashboard holding the battery at 67% until a scheduled charge',
    summary: 'Holds your laptop battery at 67%, then fills it just before you leave.',
    about: 'Keeping a laptop at 100% wears the battery out. spory holds a lower limit while you are plugged in and starts charging in time to reach your target by the hour you set.',
    facts: [
      ['MSI laptops', 'Sets the charge limit in the firmware'],
      ['Other laptops', 'Reminds you when to plug in and unplug'],
      ['Stack', 'Python, Windows background service']
    ],
    source: 'https://github.com/Error0229/spory',
    graph: ['python']
  },
  {
    id: 'copium',
    name: 'COPIUM',
    year: '2026',
    category: 'tools',
    made: 'built',
    cover: 'copium',
    alt: 'A page with a skull that reads: You and YouTube need some time apart.',
    summary: 'Closes YouTube when you overstay, roasts you, and sends you to LeetCode.',
    about: '"Classmates Offered Positions; I\'m Unemployed, Mom." A browser extension that sets time limits on YouTube, Bilibili and social sites, and is not polite about it.',
    facts: [
      ['Roasts', '1,260 lines in English, Chinese and Japanese'],
      ['Limits', 'Per day or per sitting, with a cooldown'],
      ['Browsers', 'Chrome, Edge and Firefox'],
      ['Stack', 'JavaScript']
    ],
    source: 'https://github.com/Error0229/copium',
    graph: ['javascript']
  },
  {
    id: 'agrism',
    name: 'Agrism',
    shortName: 'agrism',
    year: '2026',
    category: 'fullstack',
    made: 'built',
    cover: 'agrism',
    alt: 'A field plan with nine crop beds, dashed blue water lines to each bed and an orange power line',
    summary: 'A farm planner for growers in Hualien, Taiwan, from home gardens to full farms.',
    about: 'Draw your fields on a map, plan what to plant each season, and get a daily task list that takes the local weather into account. The interface is in Traditional Chinese.',
    facts: [
      ['Planning', 'Crop beds, water lines and power lines on one map'],
      ['Checks', 'Warns when crops overlap or do not suit the field'],
      ['Records', 'Harvests, costs, soil and weather'],
      ['Weather', 'Suggests changes from the 7-day forecast'],
      ['Stack', 'Next.js, TypeScript, Convex']
    ],
    source: 'https://github.com/Error0229/agrism',
    live: 'https://agrism.catjam.dev',
    graph: ['nextjs', 'react', 'typescript', 'convex', 'tailwind']
  },
  {
    id: 'pulsar',
    name: 'Pulsar',
    year: '2025',
    category: 'tools',
    made: 'built',
    cover: 'pulsar',
    alt: 'Bars of a song, with the beats in orange, running into a vibrating mouse',
    summary: 'Lets you feel music in your hand, through a Logitech MX Master 4.',
    about: 'Pulsar listens to whatever your PC is playing and makes the mouse vibrate with it. It can follow the bass, the beat, the loudness or several frequency bands. It can also tap when the cursor changes shape, for example over a link.',
    facts: [
      ['Music', 'Bass, beat, loudness or multi-band'],
      ['Cursor', 'Its own vibration for links, text and edges'],
      ['Needs', 'Windows 10 or 11 with Logitech Options+'],
      ['Stack', 'C#, .NET 8, aubio, Logitech plugin SDK']
    ],
    source: 'https://github.com/Error0229/Pulsar',
    graph: ['csharp', 'dotnet']
  },
  {
    id: 'pepecard',
    name: 'PepeCard',
    year: '2025',
    category: 'web3',
    made: 'built',
    cover: 'pepecard',
    alt: 'A five by five board of face-down cards beside the player\'s token balance',
    summary: 'A card-flipping game played with crypto tokens: keep flipping or cash out.',
    about: 'You pay tokens to enter and flip cards on a 5 × 5 board. The reward grows faster with every safe card, and you choose when to leave with it. The rules run in a smart contract.',
    facts: [
      ['Tokens', 'Its own ERC-20 token, bought with test ETH'],
      ['Wallet', 'Connects through MetaMask'],
      ['Stack', 'Solidity, ethers.js, Next.js, TypeScript']
    ],
    source: 'https://github.com/Error0229/PepeCard',
    live: 'https://pepe-card.vercel.app',
    graph: ['nextjs', 'react', 'solidity', 'typescript', 'radixui', 'tailwind', 'ethersjs']
  },
  {
    id: 'eversnow',
    name: 'EverSnow',
    year: '2024–25',
    category: 'game',
    made: 'assisted',
    cover: 'eversnow',
    alt: 'The inventory screen: a girl in a blue winter coat, a grid of items and a snowy valley behind',
    summary: 'A story-driven action-adventure game with quests, combat and checkpoints.',
    about: 'A team project made in Unity. You take quests from characters, fight, and pick up again from checkpoints. Its conversations are written in a web editor I made for it.',
    facts: [
      ['Systems', 'Quests, inventory, dialog and combat'],
      ['Story data', 'Stored online in MongoDB'],
      ['Stack', 'Unity 6, C#']
    ],
    source: 'https://github.com/Error0229/EverSnow',
    graph: ['csharp', 'unity', 'mongodb']
  },
  {
    id: 'lcrpg',
    name: 'LCRPG',
    year: '2024',
    category: 'game',
    made: 'assisted',
    cover: 'lcrpg',
    alt: 'Round 3 of a match: a king swings his sword at a cat across a chess board, both with health bars, while the pieces fight',
    summary: 'Chess pieces with health bars: two players place them, then the pieces fight on their own.',
    about: 'Short for "Low Cost RPG", a midterm project. Each turn you draw three pieces and place them on the board. When both players are done, the pieces move and attack by themselves. Bring the other king down to zero health to win the match.',
    facts: [
      ['Skills', 'Random each round: attack, healing, double strike, shield, evasion'],
      ['Structure', 'A state machine runs the turns'],
      ['Stack', 'Unity 6, C#']
    ],
    source: 'https://github.com/Error0229/LCRPG',
    graph: ['csharp', 'unity']
  },
  {
    id: 'clipper',
    name: 'clipper',
    year: '2024',
    category: 'web3',
    made: 'assisted',
    cover: 'clipper',
    alt: 'The marketplace page with three video clips and their prices in ETH',
    summary: 'A marketplace for buying and selling video clips as NFTs.',
    about: 'Upload a clip, mint it as a token and trade it. You can also split one clip into two or fuse several into one. The video and its details are stored on IPFS, so they do not depend on one server.',
    facts: [
      ['Contract', 'ERC-721, based on OpenZeppelin'],
      ['Stack', 'Solidity, Hardhat, SvelteKit, Web3.js']
    ],
    source: 'https://github.com/Error0229/clipper',
    graph: ['solidity', 'svelte', 'sveltekit', 'hardhat', 'web3js', 'openzeppelin']
  },
  {
    id: 'b1ack',
    name: 'B1ack',
    year: '2024',
    category: 'tools',
    made: 'assisted',
    cover: 'b1ack',
    alt: 'A black dog beside the two toolbar icons: asleep when there is no PDF, a green tick when one is ready',
    summary: 'A browser extension that downloads course PDFs when the teacher forgot to allow it.',
    about: 'Adds the missing download button on iStudy, the course site of my university (NTUT). It uses Manifest V2, which Chrome has since dropped, so it may no longer work there.',
    facts: [
      ['Browsers', 'Firefox, and older Chrome, Edge and Brave'],
      ['Stack', 'JavaScript']
    ],
    source: 'https://github.com/Error0229/B1ack',
    graph: ['javascript']
  },
  {
    id: 'twp',
    name: 'TWP',
    shortName: 'twp',
    year: '2023–24',
    category: 'fullstack',
    made: 'hand',
    cover: 'twp',
    alt: 'Diagram of the TWP system: Echo, PostgreSQL, MinIO and a React front end',
    summary: 'The backend of an online marketplace where users sell to each other.',
    about: 'A team project named "Too White Powder". The Go server handles sign-in, the product data and the product images, and the whole system starts with one Docker Compose command.',
    facts: [
      ['API', 'REST with JWT sign-in, documented in Swagger'],
      ['Database', 'PostgreSQL, with type-checked queries generated by sqlc'],
      ['Images', 'Stored in MinIO'],
      ['Stack', 'Go, Echo, PostgreSQL, React, Docker']
    ],
    source: 'https://github.com/jykuo-love-shiritori/twp',
    graph: ['go', 'echo', 'react', 'postgresql', 'docker', 'minio']
  },
  {
    id: 'powerpoint2077',
    name: 'PowerPoint2077',
    year: '2023–24',
    category: 'tools',
    made: 'hand',
    cover: 'powerpoint2077',
    alt: 'The editor window with the words PowerPoint 2077 drawn on a slide out of single lines',
    summary: 'A small PowerPoint clone with undo, redo and saving to Google Drive.',
    about: 'A course project about design patterns and testing. You draw shapes on slides, undo any step, and save the deck to your own Google Drive.',
    facts: [
      ['Tests', '31 test classes, plus automated UI tests'],
      ['Stack', 'C#, .NET Framework 4.7, WinForms']
    ],
    source: 'https://github.com/Error0229/PowerPoint2077',
    graph: ['csharp', 'dotnet', 'winforms']
  },
  {
    id: 'vampire',
    name: 'Vampire Survivors KEKW',
    shortName: 'Vampire-Survivors',
    year: '2023',
    category: 'game',
    made: 'hand',
    cover: 'vampire-survivors',
    alt: 'The player surrounded by a crowd of enemies with damage numbers',
    summary: 'A C++ remake of Vampire Survivors that stays playable with a screen full of enemies.',
    about: 'A two-person course project on plain Win32 and DirectX, with no game engine. I wrote the parts that keep it running smoothly when the screen fills up.',
    facts: [
      ['Collisions', 'A quadtree, so each enemy is only checked against its neighbours'],
      ['Memory', 'Enemies and projectiles are reused instead of reallocated'],
      ['Stack', 'C++, Win32 GDI, DirectX']
    ],
    source: 'https://github.com/Error0229/Vampire-Survivors-KEKW',
    graph: ['cpp', 'directx']
  },
  {
    id: 'coviev2',
    name: 'Covie V2',
    shortName: 'CovieV2',
    year: '2023',
    category: 'ai',
    made: 'hand',
    cover: 'covie-v2',
    alt: 'Two scatter plots: average sentiment score by year, and its gap to the star rating',
    summary: 'Tells whether a movie comment is positive or negative, in several languages.',
    about: 'The follow-up to Covie. It replaces the first version\'s sentiment libraries with BERT language models.',
    facts: [
      ['Models', 'BERT and Flair, run on a GPU'],
      ['Stack', 'Python, Hugging Face, Hono on Cloudflare Workers']
    ],
    source: 'https://github.com/Error0229/CovieV2',
    graph: ['python', 'bert', 'huggingface', 'flair', 'honojs', 'cloudflare']
  },
  {
    id: 'mahjongai',
    name: 'Mahjong AI',
    shortName: 'MahjongAI',
    year: '2022',
    category: 'ai',
    made: 'hand',
    cover: 'mahjong-ai',
    alt: 'Layer diagrams of two neural networks: one picks the discard, the other decides on chow, pon and riichi',
    summary: 'A Japanese mahjong bot that learned from expert games.',
    about: 'Four neural networks play the game together, trained on expert records from Tenhou. It comes with a local mahjong game, and a simpler greedy bot to compare against.',
    facts: [
      ['Training data', 'About 10,000 expert games, chosen from 100,000+ that I crawled'],
      ['Input', 'The hand and table as a 34 × 121 grid'],
      ['Rules', 'Full riichi rules and scoring'],
      ['Stack', 'Python, TensorFlow, Keras']
    ],
    source: 'https://github.com/Error0229/MahjongAI2022',
    graph: ['python', 'tensorflow', 'keras']
  },
  {
    id: 'covie',
    name: 'Covie',
    year: '2022',
    category: 'fullstack',
    made: 'hand',
    cover: 'covie',
    alt: 'Reviews from Rotten Tomatoes, IMDb and Yahoo Movies feeding a negative to positive gauge',
    summary: 'Collects reviews of a movie from three sites and scores the mood of each.',
    about: 'A three-person course project. A few reviews can mislead you, so Covie gathers them from Rotten Tomatoes, IMDb and Yahoo Movies into one website.',
    facts: [
      ['Languages', 'Scores English and Chinese reviews separately'],
      ['Stack', 'Python, BeautifulSoup, Vue']
    ],
    source: 'https://github.com/Error0229/Covie',
    graph: ['python', 'vue']
  }
];
