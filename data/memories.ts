export interface Milestone {
  id: string;
  date: string;
  title: string;
  location: string;
  description: string;
  memoryNote?: string;
  image: string;
  voiceClip?: string;
  alignment: 'left' | 'right';
  songCue?: string;
}

export const ANNIVERSARY_CONFIG = {
  coupleNames: "Me & You",
  herName: "Her Name",
  startDate: "2024-12-05T00:00:00",
  songTitle: "Our Favorite Song",
  audioSrc: "/audio/bg-music.mp3",
  voiceNoteSrc: "/audio/voice-note.mp3",
  pageTurnSrc: "/audio/page-turn.mp3",
  heroImage: "/images/hero-cover.jpg",
  ogImage: "/images/og-preview.jpg",

  passcode: {
    enabled: false,
    code: "0512",
    hint: "The day we started"
  },

  loveLetter: {
    greeting: "My Dearest Love,",
    paragraphs: [
      "Two years ago, our road began, and every single mile with you has been my favorite adventure.",
      "From our quiet late-night talks to our biggest laughs, thank you for being my home and my best friend.",
      "Happy 2nd Anniversary, my love. Here is to forever."
    ],
    signOff: "Forever yours,"
  },

  reasons: [
    "The way you laugh at your own jokes before the punchline.",
    "You make ordinary days feel like events.",
    "You remember the tiny things I forget I said.",
    "Your kindness makes everyone around you better.",
    "The way your eyes light up when you talk about what you love.",
    "You're my favorite person to do absolutely nothing with.",
    "The little surprises you leave for me to find.",
    "How you always know exactly what I need to hear.",
    "Your laugh is the best sound in the world.",
    "You make me want to be a better person every day."
  ],

  milestones: [
    {
      id: "m1",
      date: "Day 01 • Where It Began",
      title: "The First Hello",
      location: "Where we met",
      description: "I still remember the exact moment I saw you. Everything changed from that day forward.",
      memoryNote: "Write the full story of that day here...",
      image: "/images/milestone-1.jpg",
      alignment: "left"
    },
    {
      id: "m2",
      date: "First Month • Butterflies",
      title: "Our First Date",
      location: "Special Place",
      description: "I was nervous. You were perfect.",
      memoryNote: "The memory of our first date still makes me smile...",
      image: "/images/milestone-2.jpg",
      alignment: "right"
    },
    {
      id: "m3",
      date: "Month 06 • First Adventure",
      title: "Our Favorite Trip",
      location: "Special Place",
      description: "Getting lost with you was the best part.",
      memoryNote: "We took a wrong turn and found the most beautiful view...",
      image: "/images/milestone-3.jpg",
      alignment: "left"
    },
    {
      id: "m4",
      date: "Year 01 • 365 Days",
      title: "One Year Down",
      location: "Anniversary Dinner",
      description: "A whole year of laughter and inside jokes.",
      memoryNote: "Celebrating our first year felt like a dream come true...",
      image: "/images/milestone-4.jpg",
      alignment: "right"
    },
    {
      id: "m5",
      date: "Year 01.5 • Silly Era",
      title: "Our Silliest Moment",
      location: "Somewhere we couldn't stop laughing",
      description: "The one we still bring up every time.",
      memoryNote: "We laughed until we cried and couldn't breathe...",
      image: "/images/milestone-5.jpg",
      alignment: "left"
    },
    {
      id: "m6",
      date: "Year 02 • Today",
      title: "730 Days of Us",
      location: "Right Here, Right Now",
      description: "I still fall for you a little more every day.",
      memoryNote: "Two years later and every day still feels like the first...",
      image: "/images/milestone-6.jpg",
      alignment: "right"
    }
  ] as Milestone[],

  gallery: [
    "/images/gallery-1.jpg",
    "/images/gallery-2.jpg",
    "/images/gallery-3.jpg",
    "/images/gallery-4.jpg",
    "/images/gallery-5.jpg",
    "/images/gallery-6.jpg",
    "/images/gallery-7.jpg",
    "/images/gallery-8.jpg"
  ],

  finale: {
    type: "voucher" as "voucher" | "scratch" | "bucketlist" | "video",
    voucherText: "Redeemable for: One Romantic Dinner Date Tonight",
    bucketList: [
      "Take a trip somewhere new",
      "Cook a new recipe together",
      "Watch a sunrise",
      "Learn something new together",
      "Have a picnic in a new park"
    ],
    videoSrc: "/video/surprise-clip.mp4"
  }
};
