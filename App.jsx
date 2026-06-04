import { useState, useRef, useEffect } from "react";

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// DESIGN TOKENS
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
const C = {
  bg:"#06060f", panel:"#0b0b18", card:"#0f0f1e", border:"#1c1c30",
  gold:"#c8a84b", goldL:"#e8d080", accent:"#7253a0", teal:"#3dbdbd",
  red:"#b84444", text:"#e4e1ee", muted:"#5e5b72", white:"#ffffff",
};

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// 60-DAY REAWAKEN CONTENT BANK
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
const DAYS = [
  { d:1,  q:"You are not lost. You are becoming.",                   sub:"The path that scared you most is the one that leads home.",       theme:"Identity",    genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Identity Shift", hook:"What if being lost was always the plan?",                                  cap:"That moment you realize 'lost' is just a chapter called becoming.",     poster:"DARK_GOLD"  },
  { d:2,  q:"Discipline is choosing your future self over your present comfort.", sub:"Every soft choice today is a hard consequence tomorrow.", theme:"Discipline",  genre:"Stoic Wisdom",            mode:"VIRAL",     trigger:"Motivation",    hook:"Your future self is watching every choice you make right now.",           cap:"One hard choice today. One lighter tomorrow.",                           poster:"CINE_DARK"  },
  { d:3,  q:"The pain you avoid becomes the wound that never heals.", sub:"Running from it only gives it more ground.",                    theme:"Pain",        genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Pain",          hook:"Every wound you run from grows behind your back.",                        cap:"Stop running. Start feeling. Start growing.",                            poster:"FOG_BLUE"   },
  { d:4,  q:"Silence is not empty. It is the fullest place you will ever enter.", sub:"Most people fear quiet because they fear themselves.", theme:"Silence",     genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"Most people are terrified of what they'll hear in silence.",              cap:"Sit still. What you're looking for is already in you.",                  poster:"MIDNIGHT"   },
  { d:5,  q:"No one is coming to save you. You are the rescue.",     sub:"The door you've been waiting to open only opens from the inside.", theme:"Ego",       genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Identity Shift",hook:"You keep waiting. But the door only opens from inside.",                  cap:"The rescue you've been waiting for? You are it.",                        poster:"DARK_GOLD"  },
  { d:6,  q:"Loneliness is a message, not a punishment.",            sub:"It is pointing you toward the depth you haven't found yet.",     theme:"Loneliness",  genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Pain",          hook:"What if your loneliness is trying to redirect you?",                      cap:"What if you were alone so you could finally hear yourself?",             poster:"SEPIA"      },
  { d:7,  q:"Time doesn't heal. Awareness does.",                    sub:"Years pass. Nothing changes without seeing the truth clearly.",  theme:"Time",        genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"You've been waiting for time to fix what only truth can.",               cap:"Stop waiting. Start seeing.",                                            poster:"CINE_DARK"  },
  { d:8,  q:"You were not built for comfort. You were built for transformation.", sub:"Every version of ease was hiding a version of you that never grew.", theme:"Growth", genre:"Motivational Realism", mode:"VIRAL", trigger:"Motivation", hook:"Every time you chose comfort, a version of you was buried.",              cap:"Comfort is a beautiful cage. The door is always open.",                  poster:"NEON_EDGE"  },
  { d:9,  q:"The version of you that quit is not you.",              sub:"That was fear borrowing your face for a moment.",               theme:"Identity",    genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Identity Shift",hook:"Somewhere inside you, the fighter is watching you scroll.",               cap:"That quitter was never you. You just forgot who you are.",                poster:"FOG_BLUE"   },
  { d:10, q:"Purpose is not something you find. It is something you forge.", sub:"It is made in the fire of your hardest decisions.",          theme:"Purpose",     genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Motivation",    hook:"Stop searching for your purpose. Start building it.",                    cap:"You don't find purpose. You forge it in the dark.",                      poster:"DARK_GOLD"  },
  { d:11, q:"Your ego is the distance between you and everything you want.", sub:"It disguises fear as pride and calls it protection.",         theme:"Ego",         genre:"Dark Philosophy",         mode:"VIRAL",     trigger:"Identity Shift",hook:"Everything you're protecting is keeping you trapped.",                   cap:"Drop the ego. Drop the wall. Just be.",                                  poster:"MIDNIGHT"   },
  { d:12, q:"Discipline is not punishment. It is the highest form of self-love.", sub:"Choosing hard things for yourself is the deepest respect.", theme:"Discipline", genre:"Stoic Wisdom",          mode:"DEEP",      trigger:"Reflection",    hook:"You punish yourself with laziness and mistake it for rest.",              cap:"Real self-love looks like showing up, not opting out.",                  poster:"SEPIA"      },
  { d:13, q:"Pain is compressed wisdom waiting to be understood.",   sub:"Every wound is a lesson that hasn't been read yet.",             theme:"Pain",        genre:"Dark Philosophy",         mode:"AWAKENING", trigger:"Pain",          hook:"Every scar is a sentence from a chapter that built you.",                cap:"You didn't survive that for nothing. Read the lesson.",                  poster:"CINE_DARK"  },
  { d:14, q:"You cannot change what you refuse to see.",             sub:"Awareness is the first act of freedom.",                        theme:"Awareness",   genre:"Psychological Awakening", mode:"DEEP",      trigger:"Reflection",    hook:"The blind spot is always the last place you look.",                      cap:"Open your eyes. The real ones.",                                         poster:"FOG_BLUE"   },
  { d:15, q:"The night is the only honest hour.",                    sub:"When the world goes quiet, the truth gets loud.",               theme:"Silence",     genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Curiosity",     hook:"3 AM hits different because the world stops lying.",                     cap:"Night strips away every mask. What's left is you.",                      poster:"MIDNIGHT"   },
  { d:16, q:"You're not overthinking. You're underliving.",          sub:"The thoughts on loop are begging you to take action.",          theme:"Identity",    genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Identity Shift",hook:"Those thoughts that won't stop? They're screaming at you to move.",      cap:"Stop replaying the life you want. Build it.",                            poster:"NEON_EDGE"  },
  { d:17, q:"Real growth destroys who you were. That's the point.", sub:"You cannot expand without dissolving the old shape.",           theme:"Growth",      genre:"Dark Philosophy",         mode:"AWAKENING", trigger:"Pain",          hook:"It hurts to grow because something has to die.",                         cap:"The old you is gone. Good.",                                             poster:"DARK_GOLD"  },
  { d:18, q:"You are the story you keep telling yourself.",          sub:"Change the story. Watch your entire life change with it.",     theme:"Identity",    genre:"Psychological Awakening", mode:"DEEP",      trigger:"Reflection",    hook:"What story is on loop in your mind right now?",                          cap:"Rewrite the narrative. You are the author.",                             poster:"SEPIA"      },
  { d:19, q:"Solitude is where strength is built. Noise is where it's borrowed.", sub:"The crowd gives energy. Silence creates it.",          theme:"Loneliness",  genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Reflection",    hook:"The greatest versions of people were built in silence.",                 cap:"Your alone time is constructing something. Trust it.",                   poster:"FOG_BLUE"   },
  { d:20, q:"Every hour spent in fear is an hour stolen from your life.", sub:"Time is the only currency that cannot be earned back.",       theme:"Time",        genre:"Dark Philosophy",         mode:"VIRAL",     trigger:"Curiosity",     hook:"You traded your hours for comfort. What did you receive?",               cap:"Every second costs. Spend them like you mean it.",                       poster:"CINE_DARK"  },
  { d:21, q:"Suffering without meaning is just pain. Give it meaning.", sub:"The same experience destroys some and builds others. The difference is context.", theme:"Pain", genre:"Dark Philosophy", mode:"AWAKENING", trigger:"Pain", hook:"Find what your pain is trying to teach you, before it teaches you the hard way.", cap:"Pain with purpose is power. Without it, it's prison.",              poster:"MIDNIGHT"   },
  { d:22, q:"Most people don't change. They just age.",              sub:"Years pass. Character doesn't shift unless you make it.",       theme:"Growth",      genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Identity Shift",hook:"How many years have passed since you last grew?",                        cap:"Age is automatic. Growth is a choice.",                                  poster:"DARK_GOLD"  },
  { d:23, q:"The ego never truly wins. It only delays the fall.",    sub:"Pride built on sand collapses beautifully.",                   theme:"Ego",         genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Reflection",    hook:"Your ego has been writing a story that ends badly.",                     cap:"The fall was always coming. Better to let go first.",                    poster:"NEON_EDGE"  },
  { d:24, q:"Discipline is the bridge between a dream and its reality.", sub:"The bridge is built one hard day at a time.",               theme:"Discipline",  genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Motivation",    hook:"Dreams don't come with timelines. Discipline does.",                     cap:"The gap between where you are and where you want to be? That gap has a name.", poster:"FOG_BLUE" },
  { d:25, q:"Self-awareness is the rarest intelligence on earth.",   sub:"Knowing yourself is harder than knowing everything else.",     theme:"Awareness",   genre:"Psychological Awakening", mode:"DEEP",      trigger:"Reflection",    hook:"You can know the world and still not know yourself.",                    cap:"How well do you actually know yourself?",                                poster:"SEPIA"      },
  { d:26, q:"The person you are becoming is worth every uncomfortable moment.", sub:"Discomfort is not the obstacle. It is the path.",        theme:"Growth",      genre:"Motivational Realism",    mode:"AWAKENING", trigger:"Motivation",    hook:"Every moment of discomfort is an investment.",                           cap:"Future you is already grateful. Present you just has to keep going.",    poster:"CINE_DARK"  },
  { d:27, q:"In silence, the ego has no script.",                    sub:"That's why so many people fill every second with noise.",      theme:"Silence",     genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"Go quiet long enough and the ego panics.",                               cap:"Sit in silence. Hear what's actually real.",                             poster:"MIDNIGHT"   },
  { d:28, q:"Your identity is either your prison or your power. You chose it.", sub:"Who you believe you are draws the borders of your life.", theme:"Identity", genre:"Psychological Awakening", mode:"VIRAL",   trigger:"Identity Shift",hook:"Who you believe you are determines everything you allow.",               cap:"Identity is a decision. You can make a new one today.",                  poster:"DARK_GOLD"  },
  { d:29, q:"Purpose reveals itself only to those who move toward it.", sub:"Clarity is not a precondition of action. It is the reward.", theme:"Purpose",    genre:"Stoic Wisdom",            mode:"AWAKENING", trigger:"Motivation",    hook:"Stop waiting for clarity before you act.",                               cap:"Move first. Purpose follows.",                                           poster:"NEON_EDGE"  },
  { d:30, q:"Every version of you had to end for this one to begin.",sub:"You've already survived every death of yourself.",             theme:"Identity",    genre:"Psychological Awakening", mode:"DEEP",      trigger:"Identity Shift",hook:"You've already died a hundred times. You survived every one.",           cap:"This version of you? It was earned.",                                    poster:"SEPIA"      },
  { d:31, q:"Loneliness is not the absence of people. It is the absence of meaning.", sub:"You can be surrounded by a crowd and still be utterly alone.", theme:"Loneliness", genre:"Dark Philosophy", mode:"DEEP", trigger:"Pain", hook:"You can be surrounded and still feel completely hollow.",               cap:"Find meaning. The loneliness begins to dissolve.",                       poster:"FOG_BLUE"   },
  { d:32, q:"The most dangerous prison has no bars.",                sub:"It's the one you built in your mind and furnished with fear.", theme:"Awareness",   genre:"Dark Philosophy",         mode:"VIRAL",     trigger:"Curiosity",     hook:"You built the cage yourself and called it your comfort zone.",           cap:"Look around you. Are you free, or just comfortable?",                    poster:"CINE_DARK"  },
  { d:33, q:"You don't need motivation. You need a new identity.",   sub:"Motivation is a feeling. Identity is a decision.",            theme:"Identity",    genre:"Psychological Awakening", mode:"VIRAL",     trigger:"Identity Shift",hook:"Motivation fades. Identity doesn't.",                                    cap:"Become the kind of person who just does it.",                            poster:"DARK_GOLD"  },
  { d:34, q:"Pain never lied to you. Hold that thought.",            sub:"It always told you exactly where you needed to look.",        theme:"Pain",        genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Pain",          hook:"Pain is the most honest conversation you'll ever have.",                 cap:"Your pain never lied. What has?",                                        poster:"MIDNIGHT"   },
  { d:35, q:"You cannot heal in the same space that broke you.",     sub:"Sometimes the bravest thing is a radical change of scenery.", theme:"Growth",      genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Reflection",    hook:"The environment that wounded you cannot also heal you.",                 cap:"Sometimes leaving is the most courageous act.",                          poster:"SEPIA"      },
  { d:36, q:"The clock does not negotiate with the unclear.",        sub:"It just keeps moving, indifferent to your hesitation.",      theme:"Time",        genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Motivation",    hook:"Time is moving whether you are or not.",                                 cap:"Get clear. Get moving. Time waits for no one.",                          poster:"NEON_EDGE"  },
  { d:37, q:"Ego is fear wearing the mask of confidence.",           sub:"Strip the mask and you'll always find a terrified person underneath.", theme:"Ego", genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"Behind every inflated ego is someone afraid of being seen.",            cap:"What are you actually afraid of?",                                       poster:"FOG_BLUE"   },
  { d:38, q:"Discipline without a reason is just suffering with steps.", sub:"Know your why. Then the work becomes inevitable.",            theme:"Discipline",  genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Reflection",    hook:"Grinding without direction is just pain with structure.",               cap:"Know your why. Then work like nothing can stop you.",                    poster:"CINE_DARK"  },
  { d:39, q:"Silence speaks the answers that noise drowns out.",     sub:"Stop filling every gap. The answer lives in the space.",     theme:"Silence",     genre:"Dark Philosophy",         mode:"AWAKENING", trigger:"Curiosity",     hook:"What is the silence in your life trying to tell you?",                  cap:"Stop talking. Stop scrolling. Just listen.",                             poster:"MIDNIGHT"   },
  { d:40, q:"Awareness without action is just suffering in HD.",     sub:"Seeing clearly and choosing to stay is still a choice.",     theme:"Awareness",   genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Identity Shift",hook:"Knowing the problem and living inside it anyway â€” that's a decision.",   cap:"You see it clearly now. So what are you going to do?",                  poster:"DARK_GOLD"  },
  { d:41, q:"Real growth is often invisible until suddenly it isn't.", sub:"The roots expand in darkness long before the tree rises.",  theme:"Growth",      genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Motivation",    hook:"You're growing in places you can't see yet. Trust that.",               cap:"Trust the process you cannot see yet.",                                  poster:"SEPIA"      },
  { d:42, q:"You are also the sum of every choice you didn't make.", sub:"Inaction is a decision with its own consequences.",          theme:"Identity",    genre:"Dark Philosophy",         mode:"AWAKENING", trigger:"Reflection",    hook:"What has your hesitation cost you?",                                    cap:"Every 'not yet' had a price you didn't see until later.",                poster:"NEON_EDGE"  },
  { d:43, q:"Purpose is the only real antidote to emptiness.",       sub:"That hollow feeling has a name â€” and a solution.",          theme:"Purpose",     genre:"Psychological Awakening", mode:"VIRAL",     trigger:"Curiosity",     hook:"That hollow feeling you carry? It has a name.",                         cap:"Find your reason. The void begins to fill.",                             poster:"FOG_BLUE"   },
  { d:44, q:"Night shifts your thoughts into truth. Don't waste it.", sub:"This is not insomnia. This is your soul demanding attention.", theme:"Silence",   genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"Why does everything feel more real at night?",                          cap:"Night doesn't lie. Neither should you â€” not even to yourself.",          poster:"MIDNIGHT"   },
  { d:45, q:"The pain you ignore becomes the loudest voice in the room.", sub:"Avoidance doesn't silence it. It amplifies it.",         theme:"Pain",        genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Pain",          hook:"That thing you keep avoiding? It keeps getting louder.",                cap:"Face it now. Or face it forever, on its terms.",                        poster:"CINE_DARK"  },
  { d:46, q:"Loneliness is sometimes the cost of standards worth having.", sub:"The higher you climb, the smaller the circle gets. That's not failure.", theme:"Loneliness", genre:"Stoic Wisdom", mode:"AWAKENING", trigger:"Identity Shift", hook:"The higher your standards, the lonelier the path. That's the tax.", cap:"Not everyone can walk where you're going. That's okay.",               poster:"DARK_GOLD"  },
  { d:47, q:"Every hour spent in fear is an hour you never get back.", sub:"Fear is not a warning. Most of the time, it's a liar.",      theme:"Time",        genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Motivation",    hook:"You've traded years for fear. What did it build?",                      cap:"Fear is a thief. Stop paying it.",                                       poster:"SEPIA"      },
  { d:48, q:"The ego never truly wins. It just delays the fall.",    sub:"Everything built on pride eventually collapses into truth.",  theme:"Ego",         genre:"Dark Philosophy",         mode:"DEEP",      trigger:"Reflection",    hook:"Your ego has been protecting you from the growth you need.",            cap:"Let it fall. What's underneath is stronger.",                            poster:"NEON_EDGE"  },
  { d:49, q:"Discipline is the most loving thing you can do for yourself.", sub:"You care for yourself most in the moments you choose the hard path.", theme:"Discipline", genre:"Stoic Wisdom", mode:"AWAKENING", trigger:"Motivation", hook:"You love yourself most when you do the hard thing.",                cap:"Self-love looks like effort, not just rest.",                             poster:"FOG_BLUE"   },
  { d:50, q:"The person who knows themselves fears almost nothing.", sub:"Self-knowledge is the most powerful weapon ever built.",     theme:"Awareness",   genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Reflection",    hook:"Self-knowledge is the rarest and most dangerous thing to possess.",     cap:"Know yourself. Fear collapses.",                                         poster:"MIDNIGHT"   },
  { d:51, q:"Growth requires the courage to be profoundly uncomfortable.", sub:"You are not failing. You are simply in the hardest part.", theme:"Growth",   genre:"Motivational Realism",    mode:"VIRAL",     trigger:"Motivation",    hook:"You're not failing. You're in the part everyone else quit at.",         cap:"Lean into the discomfort. That's exactly where you're being made.",     poster:"CINE_DARK"  },
  { d:52, q:"Real transformation happens in silence, not in performance.", sub:"The crowd never sees the real work. It happens alone.",  theme:"Identity",    genre:"Psychological Awakening", mode:"DEEP",      trigger:"Identity Shift",hook:"Your real change is invisible to everyone but you.",                    cap:"The world won't see it until you already are it.",                       poster:"DARK_GOLD"  },
  { d:53, q:"Purpose turns pain into fuel. Same pain. Different fire.", sub:"Everything depends on what you do with the experience.",  theme:"Purpose",     genre:"Dark Philosophy",         mode:"AWAKENING", trigger:"Pain",          hook:"Same pain. Different meaning. Completely different life.",              cap:"Reframe the pain. Reclaim the power it was always holding.",             poster:"SEPIA"      },
  { d:54, q:"Silence is where the ego rests and the soul finally speaks.", sub:"You have to go quiet to hear what's actually true.",    theme:"Silence",     genre:"Psychological Awakening", mode:"DEEP",      trigger:"Reflection",    hook:"Go quiet long enough and something deeper speaks.",                     cap:"The real you is whispering. Are you still enough to hear it?",          poster:"NEON_EDGE"  },
  { d:55, q:"Most people die with their music still locked inside them.", sub:"What are you keeping inside that the world was supposed to hear?", theme:"Purpose", genre:"Motivational Realism", mode:"VIRAL",  trigger:"Curiosity",     hook:"What are you holding inside that the world needs to hear?",             cap:"Don't let your music die with you.",                                     poster:"FOG_BLUE"   },
  { d:56, q:"You are not your thoughts. You are what you choose to do with them.", sub:"The mind produces thoughts automatically. Your response is where freedom lives.", theme:"Awareness", genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Identity Shift", hook:"Your mind produces thoughts. Your choices produce your life.", cap:"Thoughts pass. Your decisions remain.",                                  poster:"MIDNIGHT"   },
  { d:57, q:"The loneliness at night is your soul asking for something deeper.", sub:"That 3 AM emptiness is not emptiness. It is a hunger with direction.", theme:"Loneliness", genre:"Dark Philosophy", mode:"DEEP", trigger:"Pain", hook:"That 3 AM hollow feeling is not emptiness. It's asking.", cap:"Your soul is asking for more. It always was.",                           poster:"CINE_DARK"  },
  { d:58, q:"Every scar you hide is a story you owe yourself.",      sub:"Stop concealing what built you.",                           theme:"Pain",        genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Reflection",    hook:"Stop hiding what made you who you are.",                                cap:"Your wounds are part of the architecture. Wear them.",                   poster:"DARK_GOLD"  },
  { d:59, q:"Time always reveals what character quietly confirms.",  sub:"Who you are in private eventually becomes your public legacy.", theme:"Time",      genre:"Stoic Wisdom",            mode:"DEEP",      trigger:"Reflection",    hook:"The truth always surfaces. Always.",                                    cap:"Be the person time vindicates, not exposes.",                            poster:"SEPIA"      },
  { d:60, q:"You started this journey. Now you have become it.",     sub:"60 days ago, a different version of you began. Look how far that person came.", theme:"Growth", genre:"Psychological Awakening", mode:"AWAKENING", trigger:"Identity Shift", hook:"60 days ago you were different. Look at you now.", cap:"This is not the end. This is who you became.",                          poster:"DARK_GOLD"  },
];

// 
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// POSTER TEMPLATES â€” 8 distinct visual styles
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
const POSTER_TEMPLATES = {
  DARK_GOLD: {
    name: "Dark Gold",
    bg: "linear-gradient(160deg,#0a0800 0%,#150f00 50%,#0d0b00 100%)",
    accentColor: "#c8a84b",
    textColor: "#f0e6c8",
    subColor: "#9a7e3a",
    lineColor: "#c8a84b",
    tagColor: "#c8a84b",
    overlay: "radial-gradient(ellipse at 30% 20%, rgba(200,168,75,0.08) 0%, transparent 60%)",
    font: "'Playfair Display', Georgia, serif",
    subFont: "'DM Sans', sans-serif",
    layout: "CENTER",
  },
  CINE_DARK: {
    name: "Cinematic Dark",
    bg: "linear-gradient(180deg,#04040e 0%,#0c0c20 60%,#050510 100%)",
    accentColor: "#ffffff",
    textColor: "#ffffff",
    subColor: "#8888aa",
    lineColor: "#4444aa",
    tagColor: "#6666cc",
    overlay: "radial-gradient(ellipse at 70% 80%, rgba(80,80,200,0.12) 0%, transparent 60%)",
    font: "'Cinzel', 'Playfair Display', serif",
    subFont: "'DM Sans', sans-serif",
    layout: "BOTTOM_HEAVY",
  },
  FOG_BLUE: {
    name: "Fog & Blue",
    bg: "linear-gradient(135deg,#060d18 0%,#0a1428 50%,#060c18 100%)",
    accentColor: "#5aaccc",
    textColor: "#d8ecf4",
    subColor: "#4a8ca8",
    lineColor: "#3a7a9a",
    tagColor: "#5aaccc",
    overlay: "radial-gradient(ellipse at 50% 0%, rgba(90,172,204,0.10) 0%, transparent 70%)",
    font: "'Playfair Display', serif",
    subFont: "'DM Sans', sans-serif",
    layout: "CENTER",
  },
  MIDNIGHT: {
    name: "Midnight",
    bg: "linear-gradient(160deg,#030308 0%,#080818 100%)",
    accentColor: "#aa88ff",
    textColor: "#e8e4ff",
    subColor: "#7766bb",
    lineColor: "#6655aa",
    tagColor: "#aa88ff",
    overlay: "radial-gradient(ellipse at 80% 20%, rgba(170,136,255,0.10) 0%, transparent 60%)",
    font: "'Cinzel', serif",
    subFont: "'DM Sans', sans-serif",
    layout: "TOP_HEAVY",
  },
  SEPIA: {
    name: "Warm Sepia",
    bg: "linear-gradient(160deg,#120d08 0%,#1e1408 50%,#100c06 100%)",
    accentColor: "#d4944a",
    textColor: "#e8d4b8",
    subColor: "#9a7040",
    lineColor: "#8a6038",
    tagColor: "#d4944a",
    overlay: "radial-gradient(ellipse at 20% 80%, rgba(212,148,74,0.08) 0%, transparent 60%)",
    font: "'Playfair Display', serif",
    subFont: "'DM Sans', sans-serif",
    layout: "CENTER",
  },
  NEON_EDGE: {
    name: "Neon Edge",
    bg: "linear-gradient(135deg,#030308 0%,#0a050f 100%)",
    accentColor: "#00ffcc",
    textColor: "#eeffee",
    subColor: "#009966",
    lineColor: "#00cc88",
    tagColor: "#00ffcc",
    overlay: "radial-gradient(ellipse at 50% 50%, rgba(0,255,200,0.06) 0%, transparent 70%)",
    font: "'Bebas Neue', 'Arial Narrow', sans-serif",
    subFont: "'DM Sans', sans-serif",
    layout: "CENTER",
  },
};

//
â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// HELPERS
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
const THEMES_LIST = ["Identity","Discipline","Pain","Loneliness","Ego","Time","Growth","Purpose","Silence","Awareness"];
const MODES_LIST  = ["AWAKENING","VIRAL","DEEP","SHORT"];

function hashtags(theme, mode) {
  const base = ["#motivation","#mindset","#selfgrowth"];
  const themeMap = {
    Identity:["#identityshift","#selfdiscovery","#reawaken"],
    Discipline:["#discipline","#hardwork","#consistency"],
    Pain:["#healing","#paintopower","#resilience"],
    Loneliness:["#loneliness","#solitude","#innergrowth"],
    Ego:["#egocheck","#stoicism","#lettinggo"],
    Time:["#timeawareness","#nowornever","#urgency"],
    Growth:["#personaldevelopment","#growthmindset","#evolve"],
    Purpose:["#purpose","#findyourwhy","#lifegoals"],
    Silence:["#silence","#innerpeace","#mindfulness"],
    Awareness:["#selfawareness","#consciousness","#awakening"],
  };
  const viral = ["#nightthoughts","#deepthoughts","#overthinkers","#darkphilosophy","#stoicwisdom","#psychologicalawakening"];
  return [...base, ...(themeMap[theme]||[]), ...viral.slice(0,3)].join(" ");
}

function buildReel(item) {
  return {
    hook: `ðŸŽ¯ HOOK (0â€“4 seconds)\n\n"${item.hook}"\n\n[Visual: Black screen. Hard white text. No music. Let silence breathe for 2 full seconds before cut.]`,
    scenes: `ðŸŽ¬ SCENE BREAKDOWN\n\nâ”Œâ”€ SCENE 1 â€” Hook Visual (0â€“6s) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\nâ”‚ Visual: Slow zoom on lone silhouette near a window or empty street at night.\nâ”‚ On screen: "${item.hook}"\nâ”‚ Audio: Complete silence. Do NOT add music yet.\nâ”‚ Feeling: Tension. Curiosity gap opens.\nâ””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\n\nâ”Œâ”€ SCENE 2 â€” Emotional Build (6â€“18s) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\nâ”‚ Visual: Close-up of hands in the dark. Bokeh city lights behind glass.\nâ”‚ Voiceover: "${item.q}"\nâ”‚ Audio: Single low piano note enters. Heartbeat SFX underneath.\nâ”‚ Feeling: Weight. Recognition. "This is me."\nâ””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\n\nâ”Œâ”€ SCENE 3 â€” Psychological Shift (18â€“28s) â”€â”€â”€â”€â”€â”€â”€â”€\nâ”‚ Visual: Hard cut to black. Single text line fades in slowly.\nâ”‚ On screen: "${item.sub}"\nâ”‚ Audio: Cinematic swell begins. Music rises slightly.\nâ”‚ Feeling: Realization. The deeper truth lands.\nâ””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\n\nâ”Œâ”€ SCENE 4 â€” Final Impact (28â€“38s) â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€\nâ”‚ Visual: Fade to near-black. Only quote remains on screen.\nâ”‚ Voiceover: Repeat the hook line. Slower. Pause after every word.\nâ”‚ Audio: Music cuts entirely. 1.5 seconds of pure silence.\nâ”‚ Feeling: Impact. They sit with it. Scroll stops.\nâ””â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€`,
    voiceover: `ðŸŽ™ VOICEOVER GUIDE\n\nTone: Slow. Intentional. Human. Each word carries weight.\nNo rush. Pause is your most powerful tool.\n\nâ–¸ LINE 1: "${item.hook}"\n  â†’ Deliver flat. No emotion yet. Let it land.\n  â†’ [Pause 2 seconds]\n\nâ–¸ LINE 2: "${item.q}"\n  â†’ Slower. Break it into pieces.\n  â†’ Breathe between clauses.\n  â†’ [Pause 1.5 seconds]\n\nâ–¸ LINE 3 (Reflection): "${item.sub}"\n  â†’ Lower volume. Near-whisper.\n  â†’ [Pause 1 second]\n\nâ–¸ LINE 4 (Closer â€” optional): "Now you know. What will you do with it?"\n  â†’ Final flat delivery. No inflection.\n  â†’ [Let silence fill the last 2 seconds. Do NOT cut early.]`,
    audio: `ðŸ”Š AUDIO + SFX DESIGN\n\nMood: Cinematic introspection. Not hype â€” weight.\n\nâ–¸ INTRO (0â€“6s): Complete silence. This is intentional and powerful.\nâ–¸ SCENE 2 (6s): Single piano note. Low frequency bass drone beneath.\nâ–¸ SFX: Soft heartbeat at 70â€“75 BPM under Scene 2.\nâ–¸ SFX: Wind ambiance â€” barely audible â€” under Scene 3.\nâ–¸ SCENE 3 (18s): Cinematic swell. Slow rise over 10 seconds.\nâ–¸ FINAL LINE: Hard music cut. 1.5s dead silence. Let it echo.\nâ–¸ OUTRO: Soft pad chord fades in under branding tag.\n\nReferences: Hans Zimmer ambient style / lo-fi orchestral / Nils Frahm`,
    editing: `âœ‚ EDITING STYLE\n\nRule: Slow is powerful. Every unnecessary cut removes emotion.\n\nâ–¸ Scene 1 â†’ Scene 2: Hard cut. No fade. Jarring by design.\nâ–¸ Scene 2: Slow push-in zoom (1.02Ã— scale over 10 seconds)\nâ–¸ Scene 3: Text word-by-word sync with voiceover.\nâ–¸ Scene 4: Dissolve to near-black. Slow.\nâ–¸ Typography: Centered. White text. Thin weight. 80â€“90% opacity.\nâ–¸ Subtitle style: Word by word, not sentence by sentence.\nâ–¸ Final frame: Hold for 2.5 seconds before fade out.\nâ–¸ Branding: Bottom-center, small, last 5 seconds only.\nâ–¸ Aspect ratio: 9:16 for Reels. 1:1 for Feed.`,
  };
  }
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// LIVE POSTER COMPONENT (renders in-browser, styled canvas)
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function LivePoster({ item, size = 360 }) {
  const tpl = POSTER_TEMPLATES[item.poster] || POSTER_TEMPLATES.DARK_GOLD;
  const isTopHeavy = tpl.layout === "TOP_HEAVY";
  const isBottomHeavy = tpl.layout === "BOTTOM_HEAVY";

  return (
    <div style={{
      position:"relative", width:size, height:size,
      background:tpl.bg, borderRadius:16, overflow:"hidden",
      boxShadow:`0 0 80px ${tpl.accentColor}28, 0 0 0 1px ${tpl.accentColor}22`,
      flexShrink:0,
    }}>
      {/* radial overlay */}
      <div style={{ position:"absolute", inset:0, background:tpl.overlay, pointerEvents:"none" }} />
      {/* grain */}
      <div style={{ position:"absolute", inset:0, opacity:0.035,
        backgroundImage:"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/feTurbulence%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/svg%3E\")",
        backgroundSize:"200px" }} />

      {/* DAY badge */}
      <div style={{
        position:"absolute", top:20, left:22,
        fontSize:10, fontWeight:800, letterSpacing:3,
        color:tpl.accentColor, opacity:0.85,
        fontFamily:tpl.subFont, textTransform:"uppercase",
      }}>DAY {item.d}</div>

      {/* REAWAKEN brand top-right */}
      <div style={{
        position:"absolute", top:20, right:22,
        fontSize:9, fontWeight:700, letterSpacing:4,
        color:tpl.accentColor, opacity:0.45,
        fontFamily:tpl.subFont, textTransform:"uppercase",
      }}>REAWAKEN</div>

      {/* accent line */}
      <div style={{
        position:"absolute",
        top: isTopHeavy ? size*0.15 : isBottomHeavy ? size*0.55 : "50%",
        left:"50%", transform:"translate(-50%,-50%)",
        width:36, height:1.5,
        background:`linear-gradient(90deg,transparent,${tpl.accentColor},transparent)`,
        marginTop: isTopHeavy ? 0 : isBottomHeavy ? 0 : -size*0.18,
      }} />

      {/* Main content block */}
      <div style={{
        position:"absolute",
        top: isTopHeavy ? "28%" : isBottomHeavy ? "52%" : "50%",
        left:"50%",
        transform:"translate(-50%,-50%)",
        width:"80%",
        textAlign:"center",
      }}>
        {/* quote */}
        <div style={{
          fontFamily:tpl.font,
          fontSize: item.q.length > 60 ? 15 : item.q.length > 40 ? 17 : 20,
          fontWeight:700,
          color:tpl.textColor,
          lineHeight:1.55,
          letterSpacing:0.3,
          textShadow:`0 0 40px ${tpl.accentColor}44`,
          marginBottom:14,
        }}>"{item.q}"</div>

        {/* divider dot */}
        <div style={{ fontSize:10, color:tpl.accentColor, opacity:0.6, marginBottom:10 }}>â—†</div>

        {/* subtext */}
        <div style={{
          fontFamily:tpl.subFont,
          fontSize:10,
          color:tpl.subColor,
          lineHeight:1.7,
          letterSpacing:0.3,
          fontStyle:"italic",
          padding:"0 8px",
        }}>{item.sub}</div>
      </div>

      {/* Bottom branding */}
      <div style={{
        position:"absolute", bottom:18, left:0, right:0,
        display:"flex", justifyContent:"center", alignItems:"center", gap:10,
      }}>
        <div style={{ width:20, height:1, background:tpl.accentColor, opacity:0.3 }} />
        <div style={{ fontSize:9, color:tpl.accentColor, opacity:0.4, letterSpacing:3,
          fontFamily:tpl.subFont, textTransform:"uppercase" }}>ARTIFACT OS</div>
        <div style={{ width:20, height:1, background:tpl.accentColor, opacity:0.3 }} />
      </div>

      {/* corner glow */}
      <div style={{
        position:"absolute", bottom:0, right:0,
        width:100, height:100,
        background:`radial-gradient(circle at 100% 100%, ${tpl.accentColor}10, transparent 70%)`,
        pointerEvents:"none",
      }} />
    </div>
  );
}

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// MINI COMPONENTS
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function Tag({ children, color = C.gold }) {
  return <span style={{ background:color+"1a", color, border:`1px solid ${color}33`,
    borderRadius:4, padding:"2px 8px", fontSize:10, fontWeight:700, letterSpacing:1.5,
    textTransform:"uppercase", display:"inline-block", whiteSpace:"nowrap" }}>{children}</span>;
}

function Block({ label, content }) {
  return (
    <div style={{ marginBottom:16 }}>
      <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>{label}</div>
      <pre style={{ margin:0, whiteSpace:"pre-wrap", wordBreak:"break-word", fontFamily:"'DM Mono','Fira Mono',monospace",
        fontSize:12, lineHeight:1.9, color:C.text, background:C.panel, borderRadius:8,
        padding:"14px 16px", border:`1px solid ${C.border}` }}>{content}</pre>
    </div>
  );
}

function Card({ children, style={} }) {
  return <div style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12,
    padding:"18px 20px", ...style }}>{children}</div>;
}

function SectionTitle({ icon, text }) {
  return <div style={{ fontSize:11, color:C.gold, fontWeight:700, letterSpacing:2.5,
    textTransform:"uppercase", marginBottom:14, display:"flex", gap:8, alignItems:"center" }}>
    <span>{icon}</span>{text}
  </div>;
}

// 
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// POSTER GALLERY TAB
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function PosterGallery({ onSelectDay }) {
  const [filter, setFilter] = useState("All");
  const styles = ["All", ...Object.values(POSTER_TEMPLATES).map(t=>t.name)];
  const filtered = filter === "All" ? DAYS : DAYS.filter(d => POSTER_TEMPLATES[d.poster]?.name === filter);

  return (
    <div>
      {/* Style Filter */}
      <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
        {styles.map(s=>(
          <button key={s} onClick={()=>setFilter(s)} style={{
            background: filter===s ? C.gold+"22" : C.card,
            color: filter===s ? C.gold : C.muted,
            border:`1px solid ${filter===s ? C.gold+"44" : C.border}`,
            borderRadius:8, padding:"7px 14px", cursor:"pointer", fontSize:11,
            fontWeight:700, letterSpacing:1, textTransform:"uppercase", transition:"all .15s"
          }}>{s}</button>
        ))}
      </div>

      {/* Template Showcase */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:16, marginBottom:28 }}>
        {Object.entries(POSTER_TEMPLATES).map(([key, tpl])=>(
          <div key={key} style={{ cursor:"pointer" }} onClick={()=>setFilter(tpl.name)}>
            <div style={{ background:tpl.bg, borderRadius:10, aspectRatio:"1/1",
              display:"flex", alignItems:"center", justifyContent:"center",
              border:`1px solid ${tpl.accentColor}33`, marginBottom:6, overflow:"hidden", position:"relative" }}>
              <div style={{ position:"absolute", inset:0, background:tpl.overlay }} />
              <div style={{ fontFamily:tpl.font, fontSize:11, color:tpl.textColor, textAlign:"center",
                padding:10, lineHeight:1.5, position:"relative" }}>Style<br/><span style={{color:tpl.accentColor,fontSize:13,fontWeight:700}}>{tpl.name}</span></div>
            </div>
          </div>
        ))}
      </div>

      {/* All Posters Grid */}
      <div style={{ fontSize:11, color:C.muted, letterSpacing:2, textTransform:"uppercase", marginBottom:14 }}>
        â–¸ ALL {filtered.length} POSTERS â€” click to open full content package
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:14 }}>
        {filtered.map(item=>(
          <div key={item.d} onClick={()=>onSelectDay(item.d)} style={{ cursor:"pointer", transition:"transform .15s" }}
            onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
            onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
            <LivePoster item={item} size={160} />
            <div style={{ marginTop:6, fontSize:10, color:C.muted, textAlign:"center", letterSpacing:1 }}>D{item.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// 60-DAY PLANNER TAB
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function Planner({ onSelectDay }) {
  const [search, setSearch] = useState("");
  const [ft, setFt] = useState("All");
  const [fm, setFm] = useState("All");

  const inp = { background:C.panel, border:`1px solid ${C.border}`, borderRadius:8,
    color:C.text, padding:"9px 14px", fontSize:13, outline:"none", fontFamily:"inherit" };

  const filtered = DAYS.filter(d => {
    const s = search.toLowerCase();
    return (!s || d.q.toLowerCase().includes(s) || d.theme.toLowerCase().includes(s) || d.hook.toLowerCase().includes(s))
      && (ft==="All" || d.theme===ft)
      && (fm==="All" || d.mode===fm);
  });

  return (
    <div>
      <div style={{ display:"flex", gap:10, flexWrap:"wrap", marginBottom:20, alignItems:"center" }}>
        <input placeholder="Search quotes, themes, hooksâ€¦" value={search}
          onChange={e=>setSearch(e.target.value)} style={{ ...inp, width:240 }} />
        <select value={ft} onChange={e=>setFt(e.target.value)} style={inp}>
          <option>All</option>{THEMES_LIST.map(t=><option key={t}>{t}</option>)}
        </select>
        <select value={fm} onChange={e=>setFm(e.target.value)} style={inp}>
          <option>All</option>{MODES_LIST.map(m=><option key={m}>{m}</option>)}
        </select>
        <span style={{ color:C.muted, fontSize:11 }}>{filtered.length} / 60 days</span>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))", gap:14 }}>
        {filtered.map(d=>(
          <div key={d.d} onClick={()=>onSelectDay(d.d)}
            style={{ background:C.card, border:`1px solid ${C.border}`, borderRadius:12,
              padding:"16px 18px", cursor:"pointer", transition:"border-color .15s, background .15s",
              position:"relative", overflow:"hidden" }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor=C.gold+"44"; e.currentTarget.style.background=C.gold+"0a"; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor=C.border; e.currentTarget.style.background=C.card; }}>
            {/* big day watermark */}
            <div style={{ position:"absolute", top:10, right:14, fontSize:32, fontWeight:800,
              color:C.gold+"1a", fontFamily:"'Cinzel',serif", lineHeight:1, userSelect:"none" }}>
              {String(d.d).padStart(2,"0")}
            </div>
            <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:8 }}>D{d.d}</div>
            <div style={{ fontSize:13, fontWeight:600, lineHeight:1.55, color:C.text, marginBottom:10, paddingRight:34 }}>"{d.q}"</div>
            <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:8 }}>
              <Tag>{d.theme}</Tag>
              <Tag color={d.mode==="VIRAL" ? C.red : d.mode==="AWAKENING" ? C.accent : C.teal}>{d.mode}</Tag>
            </div>
            <div style={{ fontSize:11, color:C.muted, lineHeight:1.6, fontStyle:"italic" }}>Hook: "{d.hook}"</div>
          </div>
        ))}
      </div>
    </div>
  );
      }

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// CONTENT VIEW â€” full package for one day
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function ContentView({ dayNum, onBack }) {
  const [sec, setSec] = useState("poster");
  const item = DAYS.find(d=>d.d===dayNum);
  if (!item) return <div style={{ color:C.muted, textAlign:"center", padding:60 }}>Select a day first.</div>;
  const reel = buildReel(item);
  const tpl = POSTER_TEMPLATES[item.poster] || POSTER_TEMPLATES.DARK_GOLD;

  const tabs = [
    {k:"poster",  l:"ðŸ–¼ Poster"},
    {k:"reel",    l:"ðŸŽ¬ Reel Script"},
    {k:"caption", l:"âœ Caption"},
    {k:"hashtags",l:"# Hashtags"},
    {k:"notion",  l:"ðŸ“ Notion"},
  ];

  return (
    <div>
      {/* breadcrumb */}
      <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:18 }}>
        <button onClick={onBack} style={{ background:"none", border:"none", color:C.muted,
          cursor:"pointer", fontSize:13, padding:0 }}>â† Back</button>
        <span style={{ color:C.border }}>|</span>
        <span style={{ color:C.gold, fontWeight:700, fontSize:13 }}>D{item.d} â€” {item.theme}</span>
      </div>

      {/* Header card */}
      <Card style={{ marginBottom:20 }}>
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:12 }}>
          <Tag>D{item.d}</Tag>
          <Tag>{item.theme}</Tag>
          <Tag color={C.accent}>{item.genre}</Tag>
          <Tag color={item.mode==="VIRAL"?C.red:item.mode==="AWAKENING"?C.accent:C.teal}>{item.mode}</Tag>
          <Tag color={C.teal}>{item.trigger}</Tag>
        </div>
        <div style={{ fontFamily:"'Playfair Display', Georgia, serif", fontSize:20, fontWeight:700,
          color:C.gold, lineHeight:1.5 }}>"{item.q}"</div>
        <div style={{ marginTop:8, fontSize:13, color:C.muted, fontStyle:"italic" }}>{item.sub}</div>
      </Card>

      {/* Section tabs */}
      <div style={{ display:"flex", gap:0, marginBottom:20,
        borderBottom:`1px solid ${C.border}`, overflowX:"auto" }}>
        {tabs.map(({k,l})=>(
          <button key={k} onClick={()=>setSec(k)} style={{
            padding:"9px 18px", background:"none",
            border:"none", borderBottom:`2px solid ${sec===k?C.gold:"transparent"}`,
            color: sec===k ? C.gold : C.muted,
            cursor:"pointer", fontSize:11, fontWeight:700, letterSpacing:1.5,
            textTransform:"uppercase", transition:"all .15s", whiteSpace:"nowrap",
          }}>{l}</button>
        ))}
      </div>

      {/* â”€â”€ POSTER TAB â”€â”€ */}
      {sec==="poster" && (
        <div style={{ display:"grid", gridTemplateColumns:"auto 1fr", gap:28, alignItems:"start" }}>
          <LivePoster item={item} size={340} />
          <div>
            <Card style={{ marginBottom:14 }}>
              <SectionTitle icon="ðŸŽ¨" text="Poster Design Specs" />
              <div style={{ display:"grid", gap:8 }}>
                {[
                  ["Style",       tpl.name],
                  ["Layout",      tpl.layout],
                  ["Typography",  tpl.font],
                  ["Accent Color",tpl.accentColor],
                  ["Mood",        `${item.theme} / ${item.trigger}`],
                  ["Brand Tag",   `ARTIFACT OS â€” D${item.d}`],
                ].map(([k,v])=>(
                  <div key={k} style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <span style={{ fontSize:10, color:C.muted, letterSpacing:1, textTransform:"uppercase", width:100, flexShrink:0 }}>{k}</span>
                    <span style={{ fontSize:12, color:C.text }}>{v}</span>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <SectionTitle icon="ðŸ§ " text="Psychological Design Logic" />
              <div style={{ fontSize:12, color:C.muted, lineHeight:1.9 }}>
                This poster uses the <strong style={{color:C.gold}}>{tpl.name}</strong> palette â€” designed to trigger{" "}
                <em style={{color:C.text}}>scroll-stop response</em> in the 16â€“30 demographic.
                Dark backgrounds create <em style={{color:C.text}}>depth perception</em>, slowing the scroll reflex.
                The accent color (<span style={{color:tpl.accentColor, fontWeight:700}}>{tpl.accentColor}</span>) creates{" "}
                <em style={{color:C.text}}>cognitive contrast</em> that forces eye fixation on the quote.
                The grain overlay adds <em style={{color:C.text}}>cinematic premium feel</em> â€” psychologically associated with high-value content.
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* â”€â”€ REEL TAB â”€â”€ */}
      {sec==="reel" && (
        <div>
          <Block label="ðŸŽ¯ Hook" content={reel.hook} />
          <Block label="ðŸŽ¬ Scene Breakdown" content={reel.scenes} />
          <Block label="ðŸŽ™ Voiceover Guide" content={reel.voiceover} />
          <Block label="ðŸ”Š Audio + SFX Design" content={reel.audio} />
          <Block label="âœ‚ Editing Style" content={reel.editing} />
        </div>
      )}

      {/* â”€â”€ CAPTION TAB â”€â”€ */}
      {sec==="caption" && (
        <div>
          <Block label="âœ Full Caption" content={`${item.cap}\n\n${item.q}\n\nWhen did you first feel this? ðŸ‘‡`} />
          <Card>
            <SectionTitle icon="ðŸ§ " text="Caption Structure Breakdown" />
            {[
              ["Opening Line", item.cap, "Stops the scroll. Creates instant emotional relevance."],
              ["Core Quote", item.q, "The philosophical payload. Lands the idea in the chest."],
              ["Engagement Question", "When did you first feel this? ðŸ‘‡", "Triggers comments. Activates community. Boosts algorithm."],
            ].map(([k,v,d])=>(
              <div key={k} style={{ borderLeft:`3px solid ${C.gold}44`, padding:"10px 14px",
                background:C.panel, borderRadius:"0 8px 8px 0", marginBottom:10 }}>
                <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:4 }}>{k}</div>
                <div style={{ fontSize:13, color:C.text, marginBottom:4, lineHeight:1.6 }}>"{v}"</div>
                <div style={{ fontSize:11, color:C.muted }}>{d}</div>
              </div>
            ))}
          </Card>
        </div>
      )}

      {/* â”€â”€ HASHTAGS TAB â”€â”€ */}
      {sec==="hashtags" && (
        <div>
          <Block label="#ï¸âƒ£ Full Hashtag Set" content={hashtags(item.theme, item.mode)} />
          <Card>
            <SectionTitle icon="ðŸ“Š" text="Hashtag Strategy" />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
              {[
                ["Broad Reach","#motivation #mindset #selfgrowth","Max impressions. High competition."],
                ["Niche Audience","Theme-specific tags","Engaged niche. High save rate."],
                ["Viral Triggers","#nightthoughts #overthinkers","Trend-riding. Algo-friendly."],
              ].map(([k,v,d])=>(
                <div key={k} style={{ background:C.panel, borderRadius:8, padding:"12px 14px" }}>
                  <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", marginBottom:5 }}>{k}</div>
                  <div style={{ fontSize:11, color:C.teal, lineHeight:1.8 }}>{v}</div>
                  <div style={{ fontSize:11, color:C.muted, marginTop:5 }}>{d}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    
      {/* â”€â”€ NOTION TAB â”€â”€ */}
      {sec==="notion" && (
        <Block label="ðŸ“ Notion Database Entry" content={
`TITLE: D${item.d} â€” ${item.q.slice(0,50)}â€¦
DAY: ${item.d}
THEME: ${item.theme}
GENRE: ${item.genre}
MODE: ${item.mode}
TRIGGER: ${item.trigger}
POSTER STYLE: ${tpl.name}

QUOTE:
"${item.q}"

SUBTEXT:
"${item.sub}"

HOOK:
"${item.hook}"

CAPTION:
${item.cap}

${item.q}

When did you first feel this? ðŸ‘‡

HASHTAGS:
${hashtags(item.theme, item.mode)}

REEL STATUS: Script Ready
POSTER STATUS: Pre-Built âœ“`} />
      )}
    </div>
  );
}

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// DASHBOARD
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function Dashboard({ onSelectDay }) {
  const recent = DAYS.slice(0,6);
  return (
    <div>
      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:28 }}>
        {[
          { l:"Total Days",   v:"60",  icon:"ðŸ“…", col:C.gold },
          { l:"Poster Styles",v:"6",   icon:"ðŸ–¼",  col:C.accent },
          { l:"Themes",       v:"10",  icon:"ðŸŽ­",  col:C.teal },
          { l:"Reel Scripts", v:"60",  icon:"ðŸŽ¬",  col:C.red },
        ].map(s=>(
          <Card key={s.l}>
            <div style={{ fontSize:22, marginBottom:6 }}>{s.icon}</div>
            <div style={{ fontSize:30, fontWeight:800, color:s.col, fontVariantNumeric:"tabular-nums", lineHeight:1 }}>{s.v}</div>
            <div style={{ fontSize:10, color:C.muted, letterSpacing:1.5, textTransform:"uppercase", marginTop:4 }}>{s.l}</div>
          </Card>
        ))}
      </div>

      {/* Poster style showcase */}
      <Card style={{ marginBottom:20 }}>
        <SectionTitle icon="ðŸ–¼" text="Pre-Built Poster Styles" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:10 }}>
          {Object.entries(POSTER_TEMPLATES).map(([key,tpl])=>(
            <div key={key} style={{ borderRadius:8, overflow:"hidden", aspectRatio:"1/1",
              background:tpl.bg, display:"flex", alignItems:"center", justifyContent:"center",
              border:`1px solid ${tpl.accentColor}33`, position:"relative" }}>
              <div style={{ position:"absolute", inset:0, background:tpl.overlay }} />
              <div style={{ position:"relative", textAlign:"center", padding:4 }}>
                <div style={{ fontSize:8, color:tpl.accentColor, fontWeight:700, letterSpacing:1, textTransform:"uppercase" }}>{tpl.name}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent days */}
      <Card>
        <SectionTitle icon="âš¡" text="Quick Access â€” Recent Days" />
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:10 }}>
          {recent.map(d=>(
            <div key={d.d} onClick={()=>onSelectDay(d.d)}
              style={{ background:C.panel, borderRadius:8, padding:"12px 14px",
                cursor:"pointer", borderLeft:`3px solid ${C.gold}55`, transition:"border-color .15s" }}
              onMouseEnter={e=>e.currentTarget.style.borderLeftColor=C.gold}
              onMouseLeave={e=>e.currentTarget.style.borderLeftColor=C.gold+"55"}>
              <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, marginBottom:5 }}>D{d.d} Â· {d.theme}</div>
              <div style={{ fontSize:12, color:C.text, lineHeight:1.55 }}>"{d.q}"</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// AI GENERATOR
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
function AIGen() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("VIRAL");
  const [theme, setTheme] = useState("Identity");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const inp = { background:C.panel, border:`1px solid ${C.border}`, borderRadius:8,
    color:C.text, padding:"10px 14px", fontSize:13, outline:"none", fontFamily:"inherit" };

  async function go() {
    if (!input.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          messages:[{role:"user", content:`You are ARTIFACT OS â€” a viral Instagram content engine for youth aged 16â€“30 (night thinkers, overthinkers, mindset seekers).

Mode: ${mode} | Theme: ${theme}
Quote/Topic: "${input}"

Generate a COMPLETE content package with these exact sections:

ðŸŽ¯ HOOK
One punchy attention-grabbing line (max 10 words). Creates emotional tension or curiosity gap.

ðŸŽ¬ SCENE BREAKDOWN
4 scenes: Hook Visual â†’ Emotional Build â†’ Psychological Shift â†’ Final Impact. Each with visual direction.

ðŸŽ™ VOICEOVER
Broken sentences. Natural human pacing. Emotional tone. Delivery notes included.

ðŸ”Š AUDIO + SFX
Music style, SFX cues, atmosphere. Cinematic and intentional.

âœ‚ EDITING STYLE
Pacing, cuts, transitions, text style. Production-ready.

âœ CAPTION
Opening line + reflection + engagement question.

# HASHTAGS
10 mixed: broad + niche + viral triggers.

Be raw, psychologically sharp, cinematic. No generic advice. Production-ready output only.`}]
        })
      });
      const d = await res.json();
      setResult(d.content?.map(b=>b.text||"").join("") || "No response.");
    } catch(e) { setResult("âš  Connection error. Please try again."); }
    setLoading(false);
  }

  return (
    <div>
      <Card style={{ marginBottom:20 }}>
        <SectionTitle icon="ðŸ¤–" text="AI Content Generator" />
        <div style={{ color:C.muted, fontSize:12, lineHeight:1.8, marginBottom:16 }}>
          Enter any quote, topic, or idea. ARTIFACT OS generates a complete viral production package using Claude AI.
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:14 }}>
          <div>
            <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>Content Mode</div>
            <select value={mode} onChange={e=>setMode(e.target.value)} style={{ ...inp, width:"100%" }}>
              {MODES_LIST.map(m=><option key={m}>{m}</option>)}
            </select>
          </div>
          <div>
            <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>Theme</div>
            <select value={theme} onChange={e=>setTheme(e.target.value)} style={{ ...inp, width:"100%" }}>
              {THEMES_LIST.map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div>
          <div style={{ fontSize:10, color:C.gold, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:6 }}>Your Quote / Topic / Idea</div>
          <textarea rows={3} value={input} onChange={e=>setInput(e.target.value)}
            placeholder={`e.g. "Most people die without truly living" or "self-doubt at 3am" or "ego vs growth"`}
            style={{ ...inp, width:"100%", resize:"vertical" }} />
        </div>
        <div style={{ marginTop:14 }}>
          <button onClick={go} disabled={loading} style={{
            background: loading ? C.border : `linear-gradient(135deg,${C.gold},${C.goldL})`,
            color: loading ? C.muted : "#000",
            border:"none", borderRadius:8, padding:"11px 28px", cursor: loading?"not-allowed":"pointer",
            fontSize:12, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", transition:"all .2s",
          }}>{loading ? "âš™ Generatingâ€¦" : "âš¡ Generate Full Package"}</button>
        </div>
      </Card>

      {loading && (
        <div style={{ textAlign:"center", color:C.gold, padding:48 }}>
          <div style={{ fontSize:28, marginBottom:10 }}>âš™ï¸</div>
          <div style={{ fontSize:13, letterSpacing:2, textTransform:"uppercase" }}>Building your content packageâ€¦</div>
        </div>
      )}
      {result && (
        <Card>
          <SectionTitle icon="ðŸ“¦" text="Generated Content Package" />
          <pre style={{ whiteSpace:"pre-wrap", wordBreak:"break-word", fontFamily:"'DM Sans',sans-serif",
            fontSize:13, lineHeight:1.9, color:C.text, margin:0 }}>{result}</pre>
        </Card>
      )}
    </div>
  );
}

// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
// ROOT APP
// â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”â”
export default function App() {
  const [tab, setTab]       = useState("dashboard");
  const [selDay, setSelDay] = useState(null);

  function gotoDay(d) { setSelDay(d); setTab("content"); }

  const TABS = [
    { id:"dashboard", label:"Dashboard",   icon:"ðŸ " },
    { id:"planner",   label:"60-Day Plan", icon:"ðŸ“…" },
    { id:"posters",   label:"Poster Bank", icon:"ðŸ–¼" },
    { id:"content",   label:"Full Package",icon:"ðŸŽ¬" },
    { id:"ai",        label:"AI Generator",icon:"ðŸ¤–" },
  ];

  return (
    <div style={{ minHeight:"100vh", background:C.bg, color:C.text,
      fontFamily:"'DM Sans', system-ui, sans-serif", fontSize:14 }}>

      {/* â”€â”€ HEADER â”€â”€ */}
      <div style={{ background:`linear-gradient(180deg,${C.panel} 0%,${C.bg} 100%)`,
        borderBottom:`1px solid ${C.border}`, position:"sticky", top:0, zIndex:100,
        display:"flex", alignItems:"center", padding:"0 24px", gap:0 }}>
        <div style={{ fontFamily:"'Cinzel','Playfair Display',serif", fontSize:18, fontWeight:700,
          color:C.gold, letterSpacing:4, textTransform:"uppercase",
          padding:"15px 28px 15px 0", whiteSpace:"nowrap" }}>
          âš¡ ARTIFACT OS
        </div>
        <nav style={{ display:"flex", gap:2, overflowX:"auto" }}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background: tab===t.id ? C.gold+"1a" : "transparent",
              color: tab===t.id ? C.gold : C.muted,
              border: `1px solid ${tab===t.id ? C.gold+"44" : "transparent"}`,
              borderRadius:8, padding:"8px 16px", cursor:"pointer",
              fontSize:12, fontWeight:700, letterSpacing:0.5,
              transition:"all .15s", whiteSpace:"nowrap",
            }}>{t.icon} {t.label}</button>
          ))}
        </nav>
        {selDay && tab==="content" && (
          <div style={{ marginLeft:"auto", fontSize:11, color:C.gold, letterSpacing:2,
            textTransform:"uppercase", whiteSpace:"nowrap" }}>
            D{selDay} ACTIVE
          </div>
        )}
      </div>

      {/* â”€â”€ BODY â”€â”€ */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"28px 20px" }}>
        {tab==="dashboard" && <Dashboard onSelectDay={gotoDay} />}
        {tab==="planner"   && <Planner onSelectDay={gotoDay} />}
        {tab==="posters"   && <PosterGallery onSelectDay={gotoDay} />}
        {tab==="content"   && <ContentView dayNum={selDay} onBack={()=>setTab("planner")} />}
        {tab==="ai"        && <AIGen />}
      </div>
    </div>
    ):
  );
