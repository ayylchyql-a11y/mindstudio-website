/**
 * 设计库每条效果的「橱窗」介绍 —— 公开页上、录屏下面的那一段。
 *
 * 写给两种读者：从 Google 搜到这里的人（所以要说清这是什么、用在哪、谁在用），
 * 和还没决定要不要联系我的潜在客户（所以要说它适合什么样的站）。
 *
 * 🩸 **只讲效果，不讲做法**。数值、结构、提示词都在门后面（data/effects.ts 的
 *    anatomy / tokens / prompt），这里一个都不许漏 —— 这段是任何人都看得到的。
 *
 * 只有英文：跟 anatomy / prompt 一个口径，目标查询本来就只有英文有量。
 * 每条一段，80 词上下；缺了哪条构建直接红（blurbOf 会抛）。
 */
import { kitBlurbs } from "./effects-kit";
import { paperBlurbs } from "./effects-paper";

const blurbs: Record<string, string> = {
  // 组件库（EasyUI）那批由 scratchpad/easyui/ms/assemble.mjs 生成，见 data/effects-kit.ts
  ...kitBlurbs,
  // 创意设计 · Shader（Paper Shaders）那批由 scripts/paper-shaders/assemble.mjs 生成，见 data/effects-paper.ts
  ...paperBlurbs,
  // ── animated icons (Lucide + original motions; trigger model after Lordicon) ──
  "frosted-glass-sheet":
    "A pass that floats up as frosted glass while the page behind goes soft, with twelve month cells that fill in turn to show how much of the year has gone. A calm way to show 'where am I in this plan' without leaving the screen.",
  "ring-count-sheet":
    "A pass that rises from the bottom and then draws a ring around the days left, the number counting up in step. The one figure that matters arrives last and is the first thing you read.",
  "tick-ruler-sheet":
    "A year shown as 53 weekly ticks that sweep from left to right and stop on today, with a hidden number that fills in one character at a time when you ask for it.",
  "photo-drawer-sheet":
    "Tap a dish and its photo grows out of the card into a panel, then a drawer slides up over its edge and the numbers fill in — three beats that keep the picture, the details and the place you came from all in view.",
  "flip-to-reveal":
    "A pass that turns over in place to show the code you need at the gate, and turns back when you're done — no new screen, nothing to find your way back from.",
  "pull-down-reveal":
    "A ticket with a tear-off stub: pull the handle and the bottom half comes away to show the code, or let go early and it snaps back. Information that's there when you need it and out of the way when you don't.",
  "focus-timer-island":
    "A focus timer that lives as a small bar above your tasks and grows when you need it: wider when you step away, a full card with pause and end when you tap it, back to a sliver when you leave it alone.",
  "step-sheet":
    "A booking sheet that walks through three steps without ever changing screens — each step slides in and the sheet quietly resizes to fit, ending on a clear confirmation.",
  "dark-mode-reveal":
    "A dark-mode switch that makes the change feel physical: the new theme spreads out from the switch you touched until it covers the whole card, and draws back into it when you switch off.",
  "tab-bar-expand":
    "A bottom navigation bar that keeps things calm by naming only the section you are in, with the highlight gliding and stretching to it as you move between tabs.",
  "scroll-fab-collapse":
    "A floating 'new' button that gets out of the way while you read down a list and comes back the moment you scroll up — less covered content, the action always within reach.",
  "copy-button-flip":
    "A copy button that answers you: the icon turns over into a check and a small 'Copied' tag appears, so there is never any doubt the code or address was copied.",
  "form-error-shake":
    "Form feedback that is hard to miss and quick to forgive: the empty field shakes, turns red and explains itself, and the warning disappears as soon as you type a valid answer.",
  "select-centered":
    "A dropdown that opens right where you are looking, with the current choice staying in place and the other options unfolding around it — the way good native menus behave.",
  "paper-plane-send":
    "A send button that shows the message leaving: the button folds itself into a paper plane and flies off, then says 'Sending…' and 'Trip sent' — a clear, cheerful confirmation for sharing a trip, sending an invite or submitting a booking.",
  "long-press-quick-menu":
    "A long-press menu for cards: hold a saved item and it lifts with its actions right beside it — share, duplicate, move — so common actions are one gesture away without cluttering every card with buttons.",
  "multi-select-action-bar":
    "Selecting several items at once without losing your place: the moment you tick something, a compact bar appears with the count and what you can do with them, and it goes away again when nothing is selected.",
  "filter-chips-results":
    "Search with quick category filters: tap a chip and the highlight glides to it while the results swap smoothly, so it always feels like the same list being refined rather than a page reloading.",
  "step-progress-bar":
    "A step-by-step progress bar that celebrates each finished step and tells you what comes next — useful for bookings, onboarding, checkouts and any task that takes a few stages.",
  "nav-stretch-label":
    "A bottom tab bar where the current tab opens up to show its name on a dark capsule — the classic way to keep five icons compact and still tell people where they are.",
  "nav-floating-island":
    "A tab bar with a raised round button for the current tab; the bar dips beneath it and nearby icons move aside. It gives a plain navigation bar a clear focal point, good for apps with one main action.",
  "nav-plucked-line":
    "A light, playful tab bar: a small bead runs along a line to the tab you pick and the line wobbles like a plucked string when it arrives. A little motion that makes switching tabs feel responsive.",
  "nav-frosted-lens":
    "A glass-style tab bar where a bright lens slides to the current tab and enlarges its icon — a fit for apps with a soft, translucent look.",
  "nav-flip-tiles":
    "A tab bar made of physical-looking tiles: the one you choose flips over to a gold face with its name. Tactile and easy to read, suited to brands with a warm, crafted feel.",
  "nav-orbit-center":
    "A tab bar where the selected item is always in the middle: the icons rotate around like a carousel to bring your choice to the centre, so your thumb always knows where the active tab is.",
  "nav-drawer-tabs":
    "Navigation as coloured index cards in a drawer — the current section is the card pulled up with its name showing. Friendly and instantly understandable, good for note, study or family apps.",
  "nav-spotlight":
    "A dark tab bar that lights the current tab from above like a small stage lamp, with the beam swinging over when you switch. A stylish option for media, music and night-mode interfaces.",
  "nav-split-islands":
    "A tab bar that splits into two pieces around a bright ball marking the current tab; the ball hops to your next choice and the pieces adjust. Eye-catching without getting in the way.",
  "nav-ink-blob":
    "A minimal black-and-white tab bar where the marker moves like a drop of ink, stretching toward the tab you pick and pulling itself back into a circle. Simple colours, memorable motion.",
  "pagination-styles":
    "Eight ways to move between the pages of a list — squares, pills, dots, boxes, a sliding track, a compact counter, a progress bar and numbered steps — each one working, with its own small animation when the page changes. A quick way to choose the one that fits a table, a gallery or a checkout.",
  "crystal-bloom-hero":
    "A landing page for a flower brand where a glass chrysanthemum slowly opens behind the headline, and the rest of the page — menu, title, figures and cards — drifts into focus piece by piece as it blooms. Pick one of three varieties and the figures count to their new values while the matching photo lights up. Made for brands that sell something beautiful and want the first screen to feel like an exhibition rather than a website.",
  "potion-dispenser":
    "A potion picker for a game, built from three chunky plastic keys and a big red button: tap a key to change the potion, the dose or its form, watch it turn red on the strongest choice, then hit the button and the pills fly. A playful, tactile control for games, kids\u2019 apps and anything that should feel like a toy rather than a form.",
  "neu-light-switch":
    "A light switch that feels like soft plastic: press it and it sinks under your finger, let go and it springs back as the knob glides across and turns green. Part of a set of six pale, tactile controls for smart-home apps, settings screens and any product that wants a calm, physical feel instead of flat toggles.",
  "neu-thermostat-dial":
    "A thermostat dial you can turn with a finger, with a slider underneath that moves in step: the lavender arc, the little indicator and the big temperature number all follow along. A gentle, tactile control for smart-home apps, climate panels and anywhere a value should feel like a real knob.",
  "neu-audio-player":
    "A soft round play button with a row of copper dots that rise into a rolling waveform when the music starts and settle back into dots when it stops, while a thin progress line creeps along. A calm, tactile player for meditation, podcast and wellness apps.",
  "neu-upload-well":
    "An upload button set into a recessed tray: press it and three little file cards drop into a slot one by one, a thin progress line fills with a live percentage, and a green check pops up when it is done. A friendly way to show that files are on their way, for document, cloud and form-heavy products.",
  "neu-booking-slots":
    "A booking picker made of soft keys: choose a day and it turns green while the time slots slide open below; choose a time and a small confirmation strip appears with the result. A tidy, tactile way to book a session, a table or an appointment on one small card.",
  "neu-quantity-stepper":
    "A quantity picker with two soft round keys and a big number between them: each press dents the key and the new number drops into place while the subtotal updates, and a key goes flat when you reach the limit. Made for shopping bags, menus and checkout screens.",
  "neumorphic-io-switch":
    "A toggle switch that feels like a piece of hardware: a studded metal knob slides across a recessed track, an orange backing follows it in, and a small ON lamp flickers to life once the switch has landed. Built entirely in CSS, it suits product pages, settings screens and dashboards that want a tactile, premium feel instead of a flat checkbox.",
  "anim-icon-library":
    "Over seventeen hundred everyday icons that move, a hundred of them acting out what they mean — a bell that rings, a bin that opens, scissors that snip — with search and an editor to choose how each one plays, how thick it is drawn and which colours it uses. Small motion that makes an interface feel alive and helps people notice the thing that matters.",
  "anim-icon-triggers":
    "Eight ways an animated icon can start moving — when it appears, on click, on hover, forever, while hovered, as a two-way change, there and back, and as a sequence — side by side, so choosing the right behaviour for a button, a menu or a status takes one look.",
  "anim-icon-in-context":
    "Animated icons doing real work inside an app: a bell that rings only while there is unread mail, a plane that flies when you subscribe, a bin that opens before a file is deleted, a check that draws itself to confirm. The difference between icons that decorate and icons that answer.",
  // ── icon morphing (morphicons.com, MIT) ──
  "morph-studio":
    "A playground where any line icon turns smoothly into any other — a menu into a close button, an arrow into a check, a heart into a star — across three popular icon sets, with the numbers behind each transition shown on screen. The motion engine behind icons that change instead of blinking: toggles, confirmations, state changes. Rebuilt from morphicons.com.",
  "morph-showcase":
    "The six icon changes people meet most in real apps — copy confirmed, password shown, dark mode on, play and mute, a field turning valid, a folder opening — each done as one icon reshaping itself rather than one image replacing another. Small, but it is the difference between an interface that flickers and one that answers. Rebuilt from morphicons.com.",
  "morph-mask":
    "An icon that is just a shape cut out of a coloured surface, morphing from one symbol to the next while the colour — here a gradient — stays perfectly still. For icon sets delivered as CSS masks and for brands that want their colour to show through the icon. Rebuilt from morphicons.com.",
  "morph-trend-chart":
    "A live price chart whose trend indicator bends from flat to rising to falling as the data turns, changing colour with the line. A small touch that makes a dashboard feel like it is reading the numbers for you — for trading, analytics and monitoring screens. Rebuilt from morphicons.com.",
  "morph-map-pins":
    "A map where each pin changes shape as it changes meaning: dropped, located, ready to save, saved — with a ripple across the whole map when you save. For store finders, delivery zones, travel planners and any map where people mark places. Rebuilt from morphicons.com on OpenStreetMap data.",
  // ── border-effects ──
  "iridescent-sweep-border":
    "A single band of rainbow light runs around the edge of a card, over and over, leaving a plain hairline behind it. It is the outline you see on AI products, crypto dashboards and premium upgrade panels — the cheapest way to say 'this one is special' without adding a badge or changing the layout. Because the whole thing is one gradient and one rotating angle, it costs nothing to run and works on any card, button or modal you already have.",
  "breathing-halo-border":
    "An outline that fades right down to nothing and comes back, with its glow rising and falling in step, roughly one breath every four and a half seconds. It marks a panel as live — a recording indicator, an active session, a call in progress, an assistant that is listening — without a spinner or a blinking dot. Quiet enough for a minimal interface, and the calmest of the five: nothing moves, only the light changes.",
  "particle-trace-border":
    "Hundreds of tiny sparks travel the outline of a panel and drift off into the dark, their colour set by where they are on the frame. Used for the moment something finishes or arrives: an upload that completed, data streaming in, a sci-fi HUD coming online. It also has a one-shot dissolve — press once and the whole ring leaves at the same time, which makes a good transition out of a loading state.",
  "nebula-flow-border":
    "Soft clouds of violet, cyan, pink and teal sit just outside a panel and drift along its edges, never quite repeating. This is the decorative frame used on brand pages, album art and product hero sections — the kind of border that gives a flat dark card atmosphere instead of decoration. It is slow on purpose: nothing about it asks for attention, it just stops the panel from looking like a rectangle.",
  "neon-node-border":
    "Four points of neon light — green, amber, magenta and blue — orbit the edge of a card and glow through it, so only parts of the frame are ever lit. High-contrast and cyberpunk rather than subtle: good for status indicators, highlighted plans, gaming and music interfaces, and anywhere a panel has to read as powered on. The lamps travel slowly enough to be ambient, and the same code speeds up into a loading state.",

  // ── creative ──
  "cyclone-369":
    "A real-time volumetric storm rendered entirely on the GPU, ported from a famous 369-character shader. It is the kind of piece that belongs on a landing page for a creative studio, an audio tool or anything that wants a living, slightly dangerous backdrop behind a single headline. Because it is a shader and not a video, it never loops visibly and costs nothing in bandwidth — the price is paid in GPU, which is why the sample also shows how to keep it cheap on phones.",
  "dunhuang-walk-in":
    "A web page you walk into rather than scroll past: every step takes you through another painted cave mouth, the rock you pass swelling and fading around you while the next scene already waits behind it. Seven scenes of the Nine-Coloured Deer legend in Dunhuang mural colours, ending with a flying apsara. A storytelling format for museums, cultural brands and launches that want visitors to arrive somewhere, not just read.",
  "holo-card":
    "A collectible trading card you can turn in your hands: the artwork has real depth, and the foil reacts to the angle you hold it at instead of shimmering on a timer. Built for product reveals, membership tiers, NFT-style drops and loyalty cards — anywhere a single object has to feel valuable. The same technique carries over to credit-card mockups and premium subscription pages, where a card that responds to the pointer does more than any badge or gradient.",
  "procedural-eyes":
    "Seven glass eyeballs that are entirely drawn by code: a broken lock, an eclipse, a working watch, dragon scale, a heartbeat, a flood and an ice cube. Each has two moods and a dramatic change between them. Good raw material for a game character, a music visual or a brand that wants something to stare back.",
  "eye-cyber":
    "A machine eye that loses its temper: the green target tears apart into a red cross, then a scan line puts it right. It suits security products, sci-fi games and status screens where healthy and broken must be told apart at a glance.",
  "eye-eclipse":
    "A solar eclipse happening inside an eye, with the moon as the pupil and the corona as the iris. A quiet, cinematic centrepiece for a film title, an album page or a launch countdown.",
  "eye-clock":
    "A mechanical watch set into a green glass eye, showing the visitor's own time. An unusual clock for a portfolio, a watchmaker's page or a screen that is left running on a wall.",
  "eye-dragon":
    "A calm round pupil that snaps into a burning slit while fire runs between the scales. Made for fantasy games, trailers and any moment where something has just woken up.",
  "eye-pulse":
    "A heartbeat line that panics, curls up and becomes a neon heart. It works for health and fitness apps, dating products and music players that want to show feeling rather than numbers.",
  "eye-love":
    "An eye that fills with water and empties again to show a heart where the pupil was. A playful piece for Valentine's campaigns, romance games and wedding sites.",
  "eye-ice":
    "Lightning splits a frozen eye and a small cube inside starts to turn. A strong reveal for a game item, a crypto or tech product, or the moment something gets unlocked.",
  "frosted-folders":
    "Three folders made of frosted glass, with photos, notes and clips you can fan out, flick through, add to or lock away. A warmer way to show an album, a client's proofs or a project archive than a grid of thumbnails.",
  "soft-glass-wall":
    "A whole interface kit on one board: thirty-two small controls in the same soft white glass, every one of them working. Good for judging how a consistent style feels across buttons, forms, menus and photos before committing to it for an app or a website.",
  "glass-control-center":
    "Quick settings in the style people know from their phone: round keys that light up in their own colour and tall bars for brightness and volume. Fits smart-home panels, media apps and any screen with a handful of on/off choices.",
  "glass-tag-input":
    "A tidy way to add and remove labels: the Add button turns into the text field on the spot, and the other tags make room. Useful for recipes, contacts, products, or any form that collects a few keywords.",
  "glass-countdown":
    "A calm countdown for launches, offers and events. Only the number that changes moves, it can be paused, and it stays accurate even if the page was left in the background.",
  "glass-pausable-upload":
    "An upload indicator that says what is happening in plain words — how many photos, how long is left — and can be paused with one press. For galleries, file sharing and any app that sends things over a slow connection.",
  "glass-like-button":
    "A like button with a small celebration: the heart fills, beats once and scatters a few specks, then stays put. Taking the like back is quiet. Drops into posts, recipes, products or photos.",
  "liquid-glass-player":
    "A music player card that looks and behaves like a real slab of glass: the moving wallpaper bends at its edges, and the text turns dark or light on its own so it stays readable. It then takes itself apart, layer by layer, to show how the look is built — useful for anyone weighing a glass style for an app, a widget or a landing page.",
  "liquid-orb":
    "The voice orb: a sphere of liquid glass that idles, thinks and breathes with sound, rendered in WebGPU. This is the visual language of AI assistants — the thing on screen while the model is listening — and it ships with a full bench of presets so the same orb can be tuned to a brand. It runs in M Translate's voice mode; on the web it suits assistant landing pages, voice-product demos and any interface that needs a face without drawing one.",

  // ── mobile-ui ──
  "done-burst-button":
    "A Done button that thanks you properly: it squeezes into a circle, draws a check and then bursts into a little ring of colour across the card. Finishing a focus session should feel like an event, and this is how small that event can be.",
  "check-linked-ring":
    "Tick one thing off today's list and the whole card answers — the ring fills a quarter, the number rolls forward and the colour warms up, until it turns bright lime when everything is done. Progress you can feel rather than read.",
  "stacked-lists-fan":
    "Four lists stacked like a deck so the page stays short, fanning out one card after another when you want to see inside and folding back the same way. A tidy answer for apps with several collections and little room.",
  "snap-cards-timeline":
    "A day planner where the blocks snap into place under your finger and fill with colour as they arrive, while a timeline beside them draws itself in only once each block has settled. Calm, deliberate motion for schedules and routines.",
  "inertia-wheel-picker":
    "A time picker that behaves like a real wheel: flick it and it keeps turning, slows down by itself and clicks into place, stretching like a rubber band if you push it past the end. The difference between choosing a time and fighting a form.",
  "circle-reveal-tabs":
    "Changing tabs as a circle that grows from your fingertip until the new page fills the screen, and grows back the same way when you return. It keeps people oriented — the new screen visibly comes from what they touched.",
  "typewriter-notes":
    "A writing app that feels like a real typewriter: every letter is struck onto the page by a little carriage that steps along a roller, a bell rings near the margin and Return throws the carriage back with a satisfying ratchet. A desk lamp mode turns the room dark and lights only the page you are writing on. Made for journaling, letters and distraction-free notes.",
  "pizza-builder":
    "A friend's working ordering prototype for a real pizzeria: choose a base, tap toppings from the shop's own price list and watch every portion fall onto the pizza in its own place while the price climbs. Adding to the order puts the pizza through a burst of fire and into the cart, and the order ends on a big-type screen for the waiter. Everything is drawn in code, with no photos. A reference for build-your-own menus — pizza, poke, burgers, salads — where seeing the dish fill up does the selling.",
  "m-alpha-relax":
    "My own relaxation app, rebuilt as a working replica of all five screens in light and dark: a calm, soft-light design where every card and button is pressed out of or into one grey-blue surface, with a single indigo colour for anything active. It really plays: binaural beats and isochronic tones sound in the browser, the ambient-sound dials turn under your finger, and the statistics are worked out from months of sample listening. A reference for wellness, meditation and sleep products that want to feel quiet rather than flat.",
  "slate-card-order":
    "A complete payment flow for ordering a premium metal card, rebuilt as a working replica: pick a finish from a carousel of cards that flip in, confirm the order, watch the card tap a payment terminal, and get a printed receipt stamped PAID. One card travels through every screen without a cut. A reference for fintech apps, membership upgrades and any checkout that should feel like handling a physical object rather than filling in a form.",
  "mind-space-ai-os":
    "A working replica of an ambient AI phone interface: three screens where the sky takes the colour of whatever you are doing, context cards carry live widgets inside them, and a single prompt bar is the only control. It is a study in what an operating system looks like when the model is the interface. Useful as a reference for AI-first product concepts, pitch prototypes and anyone designing a phone experience where the background itself communicates state.",
  "ambient-hue-follows-focus":
    "The background of the screen is not a fixed theme — it takes the hue of whatever currently has focus and glides to it, so the whole mood shifts without any element being recoloured. A quiet trick used by music players, meditation apps and AI assistants to make the interface feel aware of what you are looking at. It works in any app with a few strong accent colours, and it is one of the cheapest ways to make a screen feel alive.",
  "glass-stack-flip-reorder":
    "Switch a filter and a stack of frosted cards re-sorts itself: each card slides from where it was to where it now belongs, the one that lands on top turns dark, and the background takes its colour. This is the motion you see in well-made task managers, inboxes and finance apps when a list changes order — the eye can follow every item instead of watching the list blink. Ideal for dashboards, feeds and any sorted collection on mobile.",
  "overlap-row":
    "A row of avatars, each tucked a third of the way under the previous one, with a '+3' for the rest. Tap it and they fan out one by one with names underneath; tap again and they tuck back. The pattern is everywhere — collaborators on a document, guests on a booking, members of a group chat — and this version is the well-behaved one, with the fan-out that makes a crowded row readable on a phone.",
  "progress-fill":
    "There is no progress bar. The card's own background fills from the left as items get ticked, the text sitting on top unchanged, and at the finish the whole card lifts and glows once. It suits habit trackers, checklists, onboarding steps and order status — anywhere a bar would be one more element competing for space. A strong pattern for apps that want progress to feel like a state of the object, not a widget next to it.",
  "accordion-row":
    "Four vertical strips side by side, each showing only an icon, a number and a rotated label. Tap one and it widens to reveal its detail while the other three narrow; tap another and the width slides over. A compact way to show several categories at once on a phone — spending by type, workouts by kind, tasks by project — without a tab bar or a second screen. Common in fitness and finance apps; unusual enough to make a summary screen memorable.",
  "card-tray":
    "A main card with a darker tray tucked under its bottom edge, showing a single teaser line. Tap the tray and it slides out from under the card to reveal the detail — the main card never moves. It is the pattern for 'there is a little more here': today's sessions under a stats card, recent transactions under a balance, sub-tasks under a task. Works anywhere a card wants a secondary layer without a modal or a new screen.",
  "magnify-row":
    "A dock of small icons. Hold and slide across it: the icon under your finger grows, its neighbours a little, and the whole row ripples along with you while a title shows which one you are on; let go to select. It is the macOS dock gesture brought to touch, and it makes a row of eight tiny targets usable with a thumb. Suited to app launchers, emoji and reaction pickers, tool palettes and any dense horizontal picker on mobile.",
  "pull-summary":
    "A one-line strip of three numbers sits at the top of a list. Pull it down and it grows under your finger into the full stats panel, the list sliding down to make room; let go past the threshold and it snaps open, otherwise it springs back. A gesture-driven alternative to a stats tab, used in fitness, habit and productivity apps where the summary matters but should not take permanent space above the list.",

  // ── web-effects ──
  "receipt-print-stamp":
    "A receipt that prints out of a slot line by line, with the stutter of a real thermal printer, then gets a PAID stamp slammed onto it. It turns an order confirmation into a moment people screenshot. Suited to checkout success pages, booking confirmations, restaurant and café ordering, donation thank-yous — anywhere the end of a purchase should feel finished rather than just acknowledged.",
  "gooey-loader-button":
    "The pay button shrinks into a small capsule where two blobs merge and pull apart like liquid while the payment goes through, then opens back up with a check. It keeps the user's eye exactly where they tapped instead of throwing up a spinner somewhere else. For checkout and payment buttons, form submissions and any action that takes a couple of seconds and needs to feel alive while it does.",
  "flip-card-carousel":
    "A carousel of cards stood on end: swipe and the next one turns edge-on as it arrives, then settles flat on its own, while the title and price change with it. The motion makes each card feel like an object with weight rather than a slide in a strip. For choosing a plan or card tier, product variants, membership levels and any small set of options where the choice deserves a moment.",
  "cursor-gaze-tracking":
    "A plush mascot whose eyes follow the cursor anywhere on the page, brows leaning a beat later, the head tilting a touch, and a blink every few seconds. Character-driven landing pages, error pages, kids' products and playful brands use this to make a static illustration feel like it is watching you. It is a small effect with a large payoff: visitors move the mouse just to see it react, and that is time on the page.",
  "scroll-pinned-hero-recomposition":
    "The hero stays pinned while scrolling takes it apart: the two hands slide away from their touch point, the ring swells, the centred headline empties out and four fragments arrive in the corners — one composition becoming another without a cut. This is the signature move of product-launch and agency sites, where the first screen has to tell a story before the visitor reaches any copy. Best with one strong hero image and a single sentence of message.",
  "cursor-miniature-parallax":
    "A glass terrarium with a tiny scene inside. Move the cursor and the layers shift by depth — rocks one way, moss the other, the glass highlight against all of them — and a flick makes the smallest creature hop. It is a diorama in a box, the kind of hero that suits craft brands, indie games, nature and wellness products, or any site that wants a moment of delight above the fold without a video.",
  "scroll-orbit-turntable":
    "Scroll walks the camera a full circle around a figure on a pedestal: the title fades as the orbit begins, notes surface at the angles they belong to, and the closing line lands as the figure comes back to face you. This is how product pages for sneakers, watches, headphones and collectibles present a single object — every angle, on the visitor's own pace. It works with a 3D model or a photographed turntable sequence.",
  "hover-door-bloom":
    "Hover the car and the door swings open with flowers pouring out; leave and it all rewinds from wherever it got to. A hover reveal with a proper undo, which is what separates it from the ones that snap back. Suited to art projects, campaign microsites, automotive and fashion pages — anywhere one image can carry a surprise. The same mechanism works for any 'open it' metaphor: a box, a book, a gift.",
  "hover-tinted-service-list":
    "A list where every row owns a colour: hover one and the whole section repaints to it, the row steps forward, and the price, blurb and preview card follow. It turns a plain services or pricing list into something people run the cursor down just to watch it change. Used on agency, studio and consultancy sites for the services block; also strong for menus, treatment lists and course catalogues where each item has its own identity.",
  "scroll-vortex-transit":
    "Scroll pushes the camera into a cloud tunnel: the hero fades, the bands balloon past the edges, the dark eye grows until it fills the frame, and the next chapter is what is on the other side. A chapter transition for storytelling sites, game and film promos, and long-form product pages that want a real 'and then' between sections. It reads as travel rather than as a page scrolling.",
  "click-drop-overgrowth":
    "A glowing sphere floats above a soft shape. Click and it drops, lands with a squash, and from the point of impact a dark fur creeps over the surface with sparks and small flowers riding the front. It is an interactive hero for brands that trade on mood — fragrance, skincare, generative art, fashion — where one gesture from the visitor changes the whole scene. Also a memorable 404 or loading moment.",
  "scroll-helix-flythrough":
    "Scroll is one continuous dolly along a glowing double helix: the camera passes through three stations — wide, close enough to see single rungs, wide again from the other side — and the copy swaps at each. Biotech, health-tech, genomics and pharma sites use this kind of guided fly-through to explain something invisible; the same structure works for any product with a 'how it works' that has three steps.",
  "cursor-luminous-gateway":
    "A glowing doorway on a dusk horizon. The whole scene creeps toward you over several seconds, mist rises off the ground, and the cursor tilts the layers apart by depth. It is an atmospheric hero for games, events, fantasy and sci-fi launches, immersive experiences and 'coming soon' pages — the doorway is a natural call to action. Works from layered illustration or a photograph split into planes.",
  "bin-eats-label":
    "A delete button whose own label is the thing being deleted: the lid opens, the letters tumble in one at a time, and what is left is a circular icon with a progress ring around it. A micro-interaction for destructive actions in web apps, admin panels and mobile-style interfaces — it makes 'delete' feel deliberate and gives the undo window a visible shape. Small enough to add to an existing product.",
  "scroll-scrubbed-sequence":
    "A pinned stage where scroll position picks the frame instead of a clock. Nothing plays on its own — the reader is the transport control, and letting go stops it dead. This is the technique behind Apple-style product pages where a device assembles itself as you scroll. It suits hardware, packaging, architecture and any object photographed as a sequence; it also works for illustrated stories.",
  "chapter-headline-roller":
    "Scroll crosses a chapter line and the headline rolls over: old lines climb out of a clip window while the new ones rise in behind them, one row lagging the next. A section transition for portfolio and editorial sites, case studies and long landing pages — the headline announces where you are without a sticky nav. Pairs well with the scroll-brightened paragraph next door.",
  "scroll-word-brighten":
    "A paragraph lit word by word as it scrolls, with a soft front several words wide — light moving across the text rather than a cursor stepping through it. The manifesto effect: personal sites, studio 'about' pages and product philosophies use it to make a single paragraph feel read aloud. It slows the visitor down on the one block of copy that matters and costs almost nothing to run.",
  "interactive-liquid-distortion":
    "A tilted band of glass follows the pointer and refracts whatever is behind it, leaning into the direction of travel and straightening when you stop — without WebGL. It gives a hero image or a headline a physical, wet-glass quality that reads as expensive. Fashion, beauty, architecture and design studios use it; it also makes a strong cursor-follow effect for photography portfolios where the image itself should stay untouched.",
  "fullscreen-expansion-transition":
    "Scroll opens a small card out to full bleed. The card never scales — the window cut out of it does — so the artwork and type inside stay pixel-exact the whole way. The effect behind 'tap a card, it becomes the page' on editorial and portfolio sites, gallery sites and case-study indexes. It is the transition that makes a grid of projects feel like one continuous space instead of a list of links.",
  "scroll-driven-scene-transition":
    "Scroll scrubs between full-bleed scenes: the outgoing panel rotates away in 3D as the next one swings in, with the caption cross-fading rather than being rewritten. A chapter transition for image-led sites — travel, hospitality, real estate, campaigns — where each section is one photograph and one line. It gives a long page the rhythm of a slideshow while keeping normal scrolling.",
  "scroll-3d-carousel":
    "Panels sit on a cylinder around the viewer and scroll rotates the ring. It is a gallery you move through rather than past: product ranges, team members, testimonials, a season's collection. The version here is built to stay cheap on long pages, so it can be one section among many rather than the whole site. Strong on both desktop and touch; on a phone it becomes a swipe-through drum.",
  "scroll-snap-gallery":
    "Flick the row sideways and it settles exactly on the next item. No script, and the browser keeps its own momentum physics, which is why a hand-written version never feels quite right. The pattern behind every horizontal card row — menus, product shelves, story chips, photo strips — and the right default for any site that wants a carousel without a carousel library. Works identically on trackpad and touch.",
  "staggered-character-reveal":
    "Every glyph rises out of its own mask, a few milliseconds apart, and the headline assembles itself in front of the visitor. The classic entrance for hero titles on agency, studio and launch sites; it also works for section headings that come in on scroll. This version is built so the text still wraps on narrow screens and still reads as one line to a screen reader — the two things most copies of the effect get wrong.",
  "section-stacking-transition":
    "Each section sticks at the top and the next one climbs over it. The one underneath is never pushed — it is covered, dimmed and pushed back a little, which is what makes a stack read as depth instead of as a list. A long-page structure used by product sites, annual reports and service pages with four or five big blocks; each section feels like a card laid on the last.",
  "magnetic-button":
    "The button leans toward the cursor before you reach it, then springs back when you leave. A tiny effect with an outsized feeling of quality — the one people mean when they say a site feels 'responsive'. Suited to primary calls to action on landing pages, portfolio and agency sites, and navigation icons. It costs almost nothing and is safe to add to an existing site.",
  "aurora-drift":
    "Two blurred colour blobs drifting on mismatched periods, so the composition never visibly loops. The ambient background of AI products, SaaS landing pages and app stores' feature pages — colour that moves slowly behind a headline without images, video or canvas. Works in light and dark, takes any two brand colours, and stays cheap enough to run on every page.",
  "shimmer-headline":
    "A gradient sliding behind the letters, clipped to the glyphs, so the headline catches a light passing over it. The 'premium' text treatment: used on pricing tiers, AI product names, launch banners and loading states. It is a pure-CSS effect with no runtime cost, and the same technique makes skeleton placeholders and metallic logo text.",
  "flip-stack-carousel":
    "A short stack of cards in perspective, in front of a marquee line. Every couple of seconds the front card swings open like a door on its left edge and is sent to the back while the rest step forward. An auto-playing showcase for testimonials, features, app screens or a portfolio, where a plain slider would look generic. It reads as a physical deck being dealt, which keeps eyes on it.",
  "particle-sphere-dissolve":
    "A sphere of thousands of points turns slowly and tilts with the pointer. Click, and every point lets go — the sphere thins into a field of dust while the headline fades in underneath; click again and it gathers back. A hero transition for AI, data, science and technology brands: the globe-of-particles motif, but with a moment of interaction that the visitor controls. Runs on the GPU and stays smooth on laptops.",
  "floating-parallax-field":
    "Eight images scattered in the dark at different depths. Each drifts on its own slow rhythm, and when the pointer moves the near ones travel further than the far ones — depth also sets their size and brightness, so the space reads before anything moves. A hero for photography, fashion, galleries, event and film sites: a handful of images presented as a space you look into rather than a grid you scan.",
  "logo-bloom-transition":
    "Page to page through the brand mark: on click a star-shaped patch of light grows out of the button, blurs into a full-screen bloom at the moment the pages swap underneath, and fades out over the new page. A page transition that turns the logo into the wipe, for brand sites, agencies and campaigns where navigation itself should carry identity. Also covers the 'cover carousel' — the same bloom between slides.",

  // ── chart-widgets ──
  "activity-rings":
    "Three concentric rings, one goal each. They draw from zero on load while the numbers count up in step, and the ring that beats its goal keeps going round in a darker tint instead of stopping at 100%. The Apple Watch pattern, rebuilt for the web and for apps: daily goals, habits, budgets, team targets. It is the most legible way to show three progress values at once in a small space.",
  "streak-heatmap":
    "A year laid out as a wall of squares, five shades from nothing to a lot. The wall appears column by column, a missed day is ticked underneath so the break is visible without counting, and clicking any square pops that day's detail out beside it. The GitHub-contributions pattern, adapted for habit trackers, fitness logs, learning apps and any product that wants consistency to be visible at a glance.",
  "score-gauge":
    "One number, shown as a half-circle in three coloured bands. The needle sweeps in from the left, goes a little past the target and settles back; the number counts with it and the verdict beneath takes the colour of the band the needle lands in. For credit scores, health and sleep scores, performance ratings, site speed reports — any single number that comes with a judgement attached.",
  "bar-chart-period-switch":
    "Week to month without a redraw: bars that exist in both periods slide to their new height, extra ones rise from the baseline, missing ones sink away. Tap a bar and it lights up with its value while the rest dim. A bar chart for finance, analytics and fitness apps where the user switches range constantly — the continuity is what lets them keep their place in the data.",
  "focus-blocks-timeline":
    "A day as one path stepping between three levels — break, normal, deep — each block coloured by level and placed by time. Move along it and a cursor follows, the header shows the exact time and phase, and the block under the cursor stays lit while the rest dim. For focus and time-tracking apps, sleep stages, energy levels, machine states — anything that changes level over a day.",
  "range-line-morph":
    "1W / 1M / 1Y on one line. Switching range does not redraw: every point slides to where it is in the new data, the area fill follows, and the headline number counts across. The line never blinks. The stock-app and crypto pattern for balance, portfolio and metric charts, where a flash on every switch makes a product feel cheap and continuity makes it feel considered.",
  "draggable-goal-line":
    "A dashed goal across a bar chart with a handle you can drag. As it moves, every bar that clears it lights up and every bar that falls under it goes dark, and the 'days on goal' count in the header follows in real time. For budgets, step counts, sales targets and sleep goals — it turns setting a goal into a conversation with the data instead of typing a number in a form.",
  "stacked-share-bar":
    "A whole day as one bar split by share, with hairline gaps so the pieces stay countable. The parts grow in one after another, and tapping one pulls it up out of the bar with its name and percentage above. A compact alternative to a pie chart for spending categories, time allocation, storage usage and traffic sources — it fits in a card and reads left to right.",
  "share-ring":
    "A donut for a handful of categories, drawn slice by slice clockwise on load with the total in the hole. Hover a slice or its legend row and the slice pushes outward while the centre swaps to that category's name and share. The everyday breakdown chart for budgets, portfolios, storage and survey results — this version does the hover and legend linking that most implementations skip.",
  "bubble-chart-nudge":
    "One circle per category, area by amount, packed together. Tap one and it grows to show its number while the neighbours it now overlaps are pushed straight away from it — only as far as they need, and the rest stay put. A friendly way to compare a dozen categories in a finance, nutrition or analytics app; the nudge keeps everything readable while one bubble is being inspected.",
  "orbital-balance-ring":
    "Three parts of one budget drawn as a ring that fills as a whole: every arc grows from its own place while the total counts up, and the centre reads out one part at a time with that arc lit. It settles, folds away and draws again, and a tap on any arc or legend row holds that part. A calm way to show how one total is divided on a dashboard or a finance screen.",
  "current-study-curve":
    "A day of readings as a glowing line that never sits still: a probe walks it from morning to evening with the value floating above it while the curve rises out of a flat line and keeps drifting. At the end of the day it settles flat and starts over, and you can drag along it to read any moment. Made for live monitoring — flow, load, traffic — where the shape of the day matters.",
  "elastic-rank-bars":
    "Five days as five bars that grow in calendar order and, while still growing, slide past each other into ranking order — the tallest in front, each label travelling with its own bar. The best day stands out in a paler tone. A tap flips between calendar order and ranking order, so the same week answers both 'when' and 'which was best'.",
  "target-chase-gauge":
    "A half-circle gauge with two needles — the goal and the actual. The goal swings up and plants itself, then the actual chases it, lighting the scale as it climbs, and settles on target. Tap to set a new goal and the needle goes after it again. A clear way to show progress against a target in fitness, sales or operations dashboards.",
  "activity-field-matrix":
    "Four weeks of activity as a grid of squares that lights up in a diagonal wave. Then the busiest weekday opens as a card in the middle while the rest of the grid steps back, dims and softens around it. Tap any square to open its own weekday instead. A heatmap that shows the pattern first and the detail second, without leaving the card.",
  "traffic-mix-bars":
    "Three sources as three bars and three percentages that glide between a busy hour and a quiet one. The total and the mix move on their own timing — volume returns first, the split follows — and the three numbers always add up to exactly one hundred. Tap to try a different mix. For analytics screens where the share matters as much as the size.",

  // ── dashboard ──
  "dashboard-floating-panel":
    "A restaurant back office with a sidebar that does not touch the screen edges: a floating island with rounded corners and one soft shadow. The plainest of the six sidebar systems, and the one that makes an admin panel stop looking like a form. All six run on real content — a live menu, an order board, thirty days of figures — so the comparison is between sidebars, not between mock-ups. Suited to any SaaS or admin product.",
  "pinch-density":
    "One archive of plates, three ways to see it: a single full-bleed image, a three-column grid, or a list with thumbnails — and you move between them by pinching, the way you zoom a map. Nothing reloads or snaps; every picture glides from where it was to where it belongs. The pattern behind photo apps, file browsers and any gallery that has to work at a glance and up close. Rebuilt with real plates from a restaurant's kitchen.",
  "scroll-progress-rail":
    "A long document with a slim rail on the side that is more than a scrollbar: its markers sit exactly where each chapter starts, it fills as you read, and the percentage you see is the truth of where you are. Scroll back and it goes back; stop and it waits. Built for specs, long-form articles, course material and legal pages — anywhere a reader needs to know how far there is to go.",
  "velocity-motion-blur":
    "Fling a grid of photos and they streak in the direction you threw them, then sharpen as they slow. It is the visual cue that makes a screen feel like it has weight: fast scrolling looks fast. Suited to galleries, feeds and any image-heavy list on a product that wants to feel physical rather than paged. The effect switches itself off the moment the list rests, so it costs nothing while you read.",
  "stretch-header":
    "The hero image of a detail page that grows when you pull past the top, with the title fading so the picture takes over, and a soft return when you let go. It is the small gesture that separates a native-feeling product page from a web page: the content answers the finger instead of ignoring it. Common in property, travel, food and portfolio apps — anywhere a single photo leads.",
  "snap-to-guide":
    "Drag a card around a layout and it finds the column by itself: as it nears the centre line it clicks into place, a guide appears and a label confirms the alignment. Walk it away and it is free again. The behaviour of every good design tool and dashboard builder, distilled: the user places, the system aligns. Use it in editors, kanban boards, widget layouts and anything with a grid people rearrange.",
  "arc-reflow":
    "Switch a grid from two columns to three and, rather than sliding in straight lines, each tile takes a small arc to its new place, one just after the other, like cards being dealt. The same reflow, but it reads as intentional instead of mechanical. A signature move for settings screens, tool palettes and app launchers where the layout changes on the user's command.",
  "auto-contrast-overlay":
    "A floating title bar over a scrolling gallery that watches what is behind it and turns its text dark on bright photos and light on dark ones, gliding between the two as you scroll. No more unreadable white labels over a pale sky. For any page that floats controls over pictures — photo viewers, product galleries, travel and real-estate apps, magazine layouts.",
  "focus-mode-grid":
    "Tap one photo in a set and the rest step back: they dim, soften and shrink while the chosen one rises and brightens, so the eye has exactly one place to go. Tap again and the set comes back. A focus state for pickers, moodboards, comparison views and any selection grid where the choice should feel like a spotlight rather than a checkbox.",
  "dashboard-command-center":
    "A restaurant back office for the evening shift, on a dark ground with a single moving light behind sheets of glass. Navigation is an icon rail and a command bar you summon with a keystroke; the month is a heatmap you can touch, channels a ring that reacts to the pointer, the order board a kanban whose buttons lean toward the cursor. The look of trading desks and control rooms, applied to a working admin panel with live data, for products that are used at night and at speed.",
  "dashboard-editorial":
    "An admin panel typeset like a newspaper: warm paper, a serif for every number that matters, hairlines instead of cards, and no sidebar at all. The day’s takings lead the page as a headline, the latest orders read as a column, and hovering one tints the whole section in its colour. A style for owners who read reports rather than watch gauges, and for any dashboard that wants to feel considered instead of busy. Built on the same live restaurant data as the rest.",
  "dashboard-bento":
    "A back office made of tiles in three sizes, each a small instrument you can operate: rings for today’s targets, a service score gauge, a revenue goal line you drag, the best-selling dishes as bubbles that make room for each other, a liquid toggle for auto-confirmation, a stepper for the quoted waiting time. Every tile dips gently under the pointer. Colourful without being loud, the tone of modern productivity and finance apps, on real restaurant data.",
  "dashboard-ambient-ai":
    "The interface as a sky: one colour gradient that belongs to the section you are in and drifts toward whatever you point at, with white glass cards floating over it. At the bottom sits a prompt bar with a breathing orb, and the assistant behind it never acts on its own: ask it to pause orders or mark a dish sold out and it hands you a card to confirm. The design language of AI-first products, applied to a restaurant back office that really responds.",
  "dashboard-spatial-glass":
    "A personal-finance dashboard that floats in your room like a window on a headset: frosted glass over a real interior, a navigation rail and a tab dock that sit on the glass edges, and an assistant bar that types its own suggestion. Changing page is the memorable part — the new layout arrives as empty glass first, then every number and chart grows into it at once. Seven working pages, for fintech, spatial-computing and premium product concepts.",
  "dashboard-keyboard":
    "A back office built for people who never touch the mouse: a neutral, dense layout of tables and 1px lines where a highlight bar walks the rows from the keyboard, a side panel opens on Enter, orders advance with a single key and a command palette runs everything else. Riders are assigned from a pill of faces, the kitchen queue is reordered by dragging, and the closing checklist collapses when the last box is ticked. The tone of Linear and other operator tools, on live restaurant data.",
  "dashboard-terminal":
    "The whole restaurant in a green-on-black terminal. Charts are drawn with block characters from the real numbers, a log streams at the bottom like a server tail, and the command line is not decoration: you can list orders, confirm them, mark a dish sold out or pause the shop by typing, with tab completion and history. A style for developer tools, status pages and anything that wants to feel like infrastructure rather than an app.",
  "dashboard-brutal":
    "Thick black borders, hard offset shadows, flat candy colours and stickers set slightly off square: a back office that looks like a poster and feels like a machine. Big numbers you can read from across the kitchen, a gauge you spin with a finger, order cards whose actions fan out from a single button, a channel filter that physically shoves its neighbours aside, and a slide-to-confirm to close the till. The neo-brutalist look, applied to a working admin panel.",
  "dashboard-mobile-glass":
    "The owner’s phone: the same back office reduced to a pocket app with a translucent glass tab bar. Pull the revenue card to refresh and watch the droplets fuse, slide a tray of services out from under the orders card, open the channels like an accordion, drag a summary strip into a full panel and tick orders to fill the shift card. Every gesture is the real one, at phone scale, on the restaurant’s live menu and figures.",
  "dashboard-dark-rail":
    "The sidebar is the only dark thing on the page, so it carries all the weight: inactive items in quiet grey, the current one lit with an accent bar. The most common pattern in SaaS admin tools, here applied to a working restaurant back office with live data. A good default when the content area is dense and the navigation needs to stay out of the way.",
  "dashboard-glass-rail":
    "A blurred photograph under everything; the sidebar is frosted glass and the cards are the same glass a little more opaque so the numbers still read. The look of recent operating systems, applied to a back office. It suits hospitality, lifestyle and consumer-facing admin panels where the product itself is photogenic — and the sample is honest about what it costs on older machines.",
  "dashboard-rail-panel":
    "A narrow rail of module icons and a wider panel listing that module's own sections. Switching a module swaps the panel's list; picking a section filters the screen — orders by status, menu by category. The two-level navigation of large admin products (Slack, Linear, Notion-style), applied to a restaurant back office. The right choice when there are more than about eight destinations.",
  "dashboard-hover-expand":
    "Dark throughout. The rail rests narrow and opens wide on hover, labels fading in just after the width starts moving, so text never sits over the shrinking rail on the way out. The collapsing sidebar of dense tools — analytics, dev consoles, POS back offices — done with the timing that keeps it from flickering. Maximises content width without hiding the navigation.",
  "dash-bento-drag":
    "A dashboard where the modules are not fixed: pick one up, carry it across the grid, and the others step aside to make room before it snaps into place. The interaction behind every 'customise your dashboard' feature, done so it feels physical rather than like editing a layout file. For back offices, analytics homes and any product where different people care about different numbers.",
  "dash-expand-in-place":
    "Tap a chart and it grows out of its own spot into a full detail view, while the rest of the dashboard shrinks into a strip of thumbnails; close it and it goes back the way it came. You never leave the page, so you never lose your place. For analytics, project tracking and any dashboard whose cards have more to say than fits in a card.",
  "dash-global-filter":
    "One switch at the top — today, this week, this month — and every number on the page rolls to its new value together, from the headline counter to the charts and the log. It makes the whole dashboard feel like one instrument instead of a collage of widgets. For operations consoles, sales reports and any page where the date range is the first question.",
  "dash-glass-skeleton-switch":
    "A page change that never feels like a reload: the window stays still, the next page appears first as empty glass cards one after another, and only then do its contents fade in and start to grow. A timeline under the demo shows each phase as it happens, with a slow-motion switch and a version without the skeleton for comparison. For dashboards, admin tools and any app with tabs full of data.",
  "dash-count-draw-in":
    "Every value on the page grows together when it loads: counters run up, bars rise, a goal ring fills, two lines draw themselves and a donut sweeps round, all on one shared clock. Drag the scrubber to freeze the page at any instant and see how the pieces overlap. The finishing touch that makes a report feel alive rather than printed — for analytics, finance and reporting screens.",
  "dash-linked-hover":
    "Two charts that share a timeline answer to the same pointer: hover a day in one and the same day lights up in the other, joined by a guide line, while everything else steps back. It turns 'what happened on Tuesday' into a single gesture. For scheduling, production planning, sales-versus-traffic and any dashboard with more than one view of the same dates.",
  "dash-sticky-metrics":
    "The four numbers that matter start big at the top of the page, and as you scroll they shrink and slide into the header instead of disappearing. Scroll back and they unfold again. The page gets its room back without the key figures ever leaving the screen. For monitoring consoles, finance summaries and long reports with a headline row.",
  "dash-master-detail":
    "Click a row and a detail panel slides in from the side while the list compresses to stay visible next to it; the arrow keys flip between records instantly. Comparing one item with the next takes a keystroke, not a round trip. For inventories, CRMs, order lists and any table where people open records one after another.",
  "dashboard-grouped-nav":
    "Items grouped by area under tiny grey labels with generous space between groups. The list scrolls on its own between a pinned brand at the top and a pinned user area at the bottom, so the exit is always where the eye expects it. The pattern for admin products with many sections that fall into a few natural groups — here Sala, Gestione, Sistema for a restaurant.",

  // ── widgets (bencho.dev, MIT) ──
  "magnetic-select":
    "Seven chips in a cluster. Pick one and it swells while the others are shoved outward along the line that joins them, on springs that go wide before they go tall. A selector for tags, moods, sizes and filters that makes choosing feel physical. Rebuilt from Lorenzo Cabra's bencho.dev block, with the pull, bounce and give exposed on a bench so it can be tuned to a product's feel.",
  "liquid-toggle":
    "A toggle whose thumb is a drop of liquid: drag it and it stretches by exactly how fast you move, then fuses back into one body when it settles. The switch for settings screens and feature flags on products that have a soft, organic visual language. Rebuilt from bencho.dev with the spring and viscosity on a bench.",
  "slide-to-confirm":
    "A track with a round handle that follows the finger exactly; let go past the threshold and the handle morphs, growing backwards to cover the track it crossed. The 'slide to pay', 'slide to unlock', 'slide to delete' control — for payments, check-outs, deliveries and any action that should take a deliberate gesture rather than a tap. Rebuilt from bencho.dev.",
  "drag-stepper":
    "A − 24 + pill that is both a stepper and a slider, chosen by how long you hold: tap for one step, hold and the press turns into a sweep where dragging sideways moves the value. For quantities, durations, temperatures — anywhere a user sometimes wants ±1 and sometimes wants to fly to 90. Rebuilt from bencho.dev.",
  "slosh-slider":
    "A slider whose value has mass: the handle is rigid under your finger, but the fill sloshes behind it, overshoots into the end stop and rocks back before settling. For volume, brightness, temperature and any control where a bit of physicality reads as quality. Rebuilt from bencho.dev with viscosity, momentum, corner and tilt on a bench.",
  "radial-menu":
    "Press the + and a fan of tools opens over it; drag toward one and it is aimed, let go and it is chosen — opening, choosing and committing in one gesture. The pie menu of drawing and mapping apps, the compose button of social apps. Rebuilt from bencho.dev with stagger, tool count, radius and arc live.",
  "todo-tower":
    "A stack of todo cards that is a rigid-body simulation: drag one, throw it, watch the pile tip over when a card's centre of mass leaves the one beneath. A playful take on a task list for products that want a moment of joy — or a playground for physics-based UI. Rebuilt from bencho.dev with gravity, slip and card count live.",
  "range-dial":
    "A 24-hour ring of ticks with two handles for a span — bedtime to wake-up — that is free to cross midnight; the ticks inside darken and the centre reads the duration. The sleep-schedule control of health apps, also right for shift planning, quiet hours and booking windows. Rebuilt from bencho.dev with snapping and tick density live.",
  "escape-button":
    "A button that slides away from the cursor — and then stops. It dodges once per approach and gives in after a fixed number of tries, so the joke never becomes the dark pattern it imitates. For 404 pages, April fools, 'are you sure?' moments and marketing sites with a sense of humour. Rebuilt from bencho.dev.",
  "reorder-list":
    "A drag-to-reorder list where the held row is free rather than fenced to a rail, stretches along the axis it is thrown, and the rows briefly run together like liquid as they flow up to close a hole. For playlists, priorities, steps and any list the user arranges by hand. Rebuilt from bencho.dev.",
  "wheel-gauge":
    "A band of ticks over a wide sweep with a travelling wave whose amplitude grows with the reading — at zero it is a still gauge — and dragging around the ring sets the value. For humidity, volume, intensity and fan speed on smart-home and audio interfaces. Rebuilt from bencho.dev.",
  "checklist":
    "A checklist where each row is one spring and everything reads off it: the box fills from the centre, the tick is drawn not faded, the rule crosses the words in step — and when everything is ticked the floor goes out from under the list. For onboarding, tasks, packing lists and any 'done' moment worth celebrating. Rebuilt from bencho.dev.",
  "inline-confirm":
    "The button becomes its own dialog: 'Delete file' widens into 'Delete it? Delete / Keep', and after deleting the same footprint holds 'Deleted · Undo' with a burning timer. The destructive path with no modal and no toast — for admin panels, file managers, settings screens and any product tired of confirmation pop-ups. Rebuilt from bencho.dev.",
  "progress-ticks":
    "A percentage drawn as forty thin bars: the lit ones rise and fall like a waveform up to the reading, the rest stay flat and faint. Hover scrubs the value and it springs back; click to set. For upload progress, audio scrubbers, battery and storage meters in products with an instrument-panel aesthetic. Rebuilt from bencho.dev.",
  "tilt-card":
    "Every tilt card on the internet rises to meet the cursor. This one sinks: the point you are over goes away, the far side comes up, a dark dent tracks the pointer and the shadow tightens because a pressed thing has less air under it. For product cards, pricing tiers and feature tiles that should feel like buttons you are pressing. Rebuilt from bencho.dev.",
  "pull-to-refresh":
    "A balance card you pull down: droplets are drawn together as you pull and fuse into one body exactly at the threshold — the refresh is armed while your finger is still down, not on release. The pull-to-refresh of banking, feed and mail apps, with a visual that tells you exactly when you have pulled far enough. Rebuilt from bencho.dev.",
  "ring-carousel":
    "A carousel that is a ring, not a row: nothing ever leaves the frame and the swipe never runs out. The front card is big, the back rides up as it shrinks. For album covers, product colourways, avatars and any small set the user cycles through with a thumb. Rebuilt from bencho.dev.",
  "canvas-toolbar":
    "A floating tool pill — select, hand, frame, shape, pen, text — where the shape slot remembers whichever shape you last chose; hold it for the tray of shapes. The toolbar of design and whiteboard tools (Figma, tldraw, Excalidraw), rebuilt as a component with the hold-to-open tray. Rebuilt from bencho.dev.",
  "notify-me":
    "Press the button and the bell swings while the button stays down — the confirmation is the control itself, nothing to read, nothing to dismiss. For 'notify me', 'follow', 'remind me' and waitlist buttons on launch pages and product listings. Rebuilt from bencho.dev.",
  "selection-list":
    "A list of people with a round check on each row and a 'Send N requests' button that counts them; the order you clicked never leaks into the list. The multi-select pattern of invites, contact pickers and bulk actions — done so that the count and the selection can never disagree. Rebuilt from bencho.dev.",
  "assignees":
    "A pill of faces that grows when someone is added and nobody moves — there is simply more room; a grid mode packs four into the footprint of one. The assignee picker of project tools (Linear, Asana, Notion), rebuilt as a component. Rebuilt from bencho.dev.",
  "oklch-palette":
    "A palette generator that builds a ramp in one hue family — light to deep, an accent set in — and swaps every swatch at once through a circle with a liquid blur riding the motion. For theme pickers, brand tools and design-system documentation that wants colour to feel generated rather than listed. Rebuilt from bencho.dev.",
  "command-bar":
    "An input whose send button is part of the same body of liquid: type, and the button walks out from under the bar's right edge, necking thinner until it separates. The prompt bar of AI chat products and command palettes, with a transition that makes the send affordance appear rather than pop. Rebuilt from bencho.dev.",
  "dragging-ball":
    "One body deformed by its own speed: the ball lengthens into its direction of travel, swells on hover, pinches when grabbed and rounds back out on a spring when released. A study in what 'grab' should feel like — for drag handles, tokens, avatars and playful onboarding. Rebuilt from bencho.dev.",
  "create-menu":
    "The pill does not open a panel next to itself — it is the panel, seen small: press, and it spreads into the menu with width, height and corner on one curve. The '+' create button of notes, tasks and social apps, done as a single shape. Rebuilt from bencho.dev.",
  "aspect-ratio":
    "Three formats — 4:3, 1:1, 3:4 — with the same area, so switching reads as the same amount of picture held a different way, never as the picture growing. The crop and format picker of camera, story and post-composer screens. Rebuilt from bencho.dev.",
  "now-playing":
    "A player bar that opens into a card, driven by one number, with the cover as the hinge and the corners staying concentric all the way. The mini-player to full-player transition of music and podcast apps, rebuilt as one component. Rebuilt from bencho.dev.",
  "icon-bar":
    "A row (or column) of icons whose active pill moves in two phases: the leading edge jumps and the pill stretches to span both slots, then the trailing edge catches up with a slight overshoot. The tab bar and segmented control of mobile apps and toolbars — the stretch is what makes the switch feel tracked rather than teleported. Rebuilt from bencho.dev.",
};

/** 缺了哪条这里就抛 —— 两棵路由树在构建期都会调它，等于每条效果都有一道闸。 */
export function blurbOf(slug: string): string {
  const b = blurbs[slug];
  if (!b) throw new Error(`data/effect-blurbs.ts: no blurb for "${slug}"`);
  return b;
}
