import React from "react";
import * as ReactDOM from "react-dom/client";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  useTime,
  useReducedMotion,
  animate as motionAnimate,
  LayoutGroup,
  useDragControls
} from "motion/react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
if (typeof window !== "undefined") {
  window.React = React;
  window.ReactDOM = ReactDOM;
}
const BYALAH_DB = {
  "partners": {
    "18130": "mohammed",
    "80726": "byalah friend",
    "80727": "Layla Al-Rashid",
    "80728": "Omar Al-Saud",
    "80729": "Noura Al-Qahtani",
    "80730": "Faisal Al-Harbi",
    "80731": "Sara M.",
    "80732": "Khalid A.",
    "80733": "Reem T.",
    "80734": "Yousef H.",
    "80735": "Dana K.",
    "80736": "Tariq S.",
    "80737": "Hessa N.",
    "80738": "Bader F.",
    "80739": "Lina Al-Qahtani"
  },
  "avatar_map": {
    "80727": 192872,
    "80728": 192874,
    "80729": 192876,
    "80730": 192878,
    "80731": 192880,
    "80732": 192882,
    "80733": 192884,
    "80734": 192886,
    "80735": 192888,
    "80736": 192890,
    "80737": 192892,
    "80738": 192894
  },
  "partner_img": [
    18130,
    80726,
    80739
  ],
  "cities": [
    {
      "id": 1,
      "name": "Riyadh",
      "name_ar": "الرياض",
      "emoji": "🕌",
      "sequence": 10
    },
    {
      "id": 2,
      "name": "Jeddah",
      "name_ar": "جدة",
      "emoji": "🌊",
      "sequence": 20
    },
    {
      "id": 3,
      "name": "Dammam",
      "name_ar": "الدمام",
      "emoji": "⛵",
      "sequence": 30
    },
    {
      "id": 4,
      "name": "AlUla",
      "name_ar": "العلا",
      "emoji": "🏜️",
      "sequence": 40
    },
    {
      "id": 5,
      "name": "Makkah",
      "name_ar": "مكة",
      "emoji": "🕋",
      "sequence": 50
    },
    {
      "id": 6,
      "name": "Madinah",
      "name_ar": "المدينة",
      "emoji": "🌙",
      "sequence": 60
    },
    {
      "id": 7,
      "name": "Abha",
      "name_ar": "أبها",
      "emoji": "⛰️",
      "sequence": 70
    },
    {
      "id": 8,
      "name": "Dubai",
      "name_ar": "دبي",
      "emoji": "🏙️",
      "sequence": 80
    },
    {
      "id": 9,
      "name": "Kuwait City",
      "name_ar": "مدينة الكويت",
      "emoji": "🏖️",
      "sequence": 90
    }
  ],
  "events": [
    {
      "id": 10,
      "name": "Lina's Graduation Party",
      "host_id": 80739,
      "host_name": "Lina Al-Qahtani",
      "cohost_ids": [],
      "start": "2026-06-09 17:00:00",
      "rsvp_deadline": null,
      "location": "Grand Mosque Hall",
      "address": "",
      "city_id": 7,
      "city": "Abha",
      "city_emoji": "⛰️",
      "description": "<p>With great pride and joy, we invite you to celebrate Lina's graduation. The evening begins with a short ceremony at 7pm, followed by dinner, music and toasts. Family, friends and mentors all welcome — come share in her milestone.</p><p><b>Dress:</b> Cocktail attire.</p>",
      "theme": "night",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 120,
      "cost_per_person": "Free",
      "dress_code": "Cocktail attire",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192964.jpg",
      "cover_clean_url": "assets/covers/192964.jpg",
      "share_url": ""
    },
    {
      "id": 4,
      "name": "Maya's 5th Birthday 🎈",
      "host_id": 80729,
      "host_name": "Noura Al-Qahtani",
      "cohost_ids": [],
      "start": "2026-06-11 17:00:00",
      "rsvp_deadline": null,
      "location": "Garden Villa, Al Shati",
      "address": "",
      "city_id": 3,
      "city": "Dammam",
      "city_emoji": "⛵",
      "description": "<p>Five whole years of giggles, glitter and grace. Bring your little ones for cake, face-painting and a magician at 6pm sharp.</p>",
      "theme": "classic",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 60,
      "cost_per_person": "Free",
      "dress_code": "Colorful & fun",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192956.jpg",
      "cover_clean_url": "assets/covers/192760.jpg",
      "share_url": ""
    },
    {
      "id": 8,
      "name": "Aqeeqah of Abdullah",
      "host_id": 80730,
      "host_name": "Faisal Al-Harbi",
      "cohost_ids": [],
      "start": "2026-06-13 18:00:00",
      "rsvp_deadline": null,
      "location": "Family Home, Al Aziziyah",
      "address": "",
      "city_id": 5,
      "city": "Makkah",
      "city_emoji": "🕋",
      "description": "<p>By the grace of Allah, we welcome our son Abdullah. Join us for a traditional aqeeqah meal — lamb, rice, and Arabic coffee.</p>",
      "theme": "classic",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 80,
      "cost_per_person": "Free",
      "dress_code": "Modest elegant",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192960.jpg",
      "cover_clean_url": "assets/covers/192766.jpg",
      "share_url": ""
    },
    {
      "id": 2,
      "name": "Layla & Sami's Engagement",
      "host_id": 80727,
      "host_name": "Layla Al-Rashid",
      "cohost_ids": [],
      "start": "2026-06-14 20:00:00",
      "rsvp_deadline": null,
      "location": "Al Faisaliah Ballroom",
      "address": "",
      "city_id": 1,
      "city": "Riyadh",
      "city_emoji": "🕌",
      "description": "<p>With joyful hearts, we invite you to share in the celebration of our engagement. The evening begins with mingling and refreshments, followed by dinner and music until midnight.</p><p><b>Parking:</b> Valet available at the main entrance.</p><p><b>Gifts:</b> Your presence is the greatest gift — but a card with kind wishes is always welcome.</p>",
      "theme": "warm_sky",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 200,
      "cost_per_person": "Free",
      "dress_code": "Formal — elegant attire",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192954.jpg",
      "cover_clean_url": "assets/covers/192761.jpg",
      "share_url": ""
    },
    {
      "id": 7,
      "name": "Baby Shower for Reem",
      "host_id": 80727,
      "host_name": "Layla Al-Rashid",
      "cohost_ids": [],
      "start": "2026-06-16 18:00:00",
      "rsvp_deadline": null,
      "location": "Private Hall, Al Hamra",
      "address": "",
      "city_id": 2,
      "city": "Jeddah",
      "city_emoji": "🌊",
      "description": "<p>An afternoon of sweets, games and stories — and yes, gender will be revealed at 5pm sharp. Wear something soft and pastel!</p>",
      "theme": "classic",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 35,
      "cost_per_person": "Free",
      "dress_code": "Soft pastels",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192959.jpg",
      "cover_clean_url": "assets/covers/192765.jpg",
      "share_url": ""
    },
    {
      "id": 3,
      "name": "Sunset Dinner Gathering",
      "host_id": 80728,
      "host_name": "Omar Al-Saud",
      "cohost_ids": [],
      "start": "2026-06-19 20:00:00",
      "rsvp_deadline": null,
      "location": "Rooftop, Corniche",
      "address": "",
      "city_id": 2,
      "city": "Jeddah",
      "city_emoji": "🌊",
      "description": "<p>An intimate sunset dinner overlooking the Red Sea. Set menu inspired by coastal Hijazi cuisine.</p><p>RSVP a week in advance so we can confirm the kitchen.</p>",
      "theme": "coastal",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 40,
      "cost_per_person": "Free",
      "dress_code": "Smart casual",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192955.jpg",
      "cover_clean_url": "assets/covers/192762.jpg",
      "share_url": ""
    },
    {
      "id": 11,
      "name": "Friends Reunion Night",
      "host_id": 80727,
      "host_name": "Layla Al-Rashid",
      "cohost_ids": [],
      "start": "2026-06-23 21:00:00",
      "rsvp_deadline": null,
      "location": "The Avenues, Lounge",
      "address": "",
      "city_id": 9,
      "city": "Kuwait City",
      "city_emoji": "🏖️",
      "description": "<p>Long overdue. Doors at 9, karak at 9:15, stories until late. Everyone welcome — bring whoever you miss.</p>",
      "theme": "karak",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 30,
      "cost_per_person": "Free",
      "dress_code": "Casual chic",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192963.jpg",
      "cover_clean_url": "assets/covers/192769.jpg",
      "share_url": ""
    },
    {
      "id": 5,
      "name": "Zayd Turns 7 🚀",
      "host_id": 80730,
      "host_name": "Faisal Al-Harbi",
      "cohost_ids": [],
      "start": "2026-06-25 17:00:00",
      "rsvp_deadline": null,
      "location": "Sky Zone, Riyadh Park",
      "address": "",
      "city_id": 1,
      "city": "Riyadh",
      "city_emoji": "🕌",
      "description": "<p>Suit up, astronaut — we're launching at 5pm. Trampolines, space-themed games, and a rocket cake await.</p>",
      "theme": "desert",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 50,
      "cost_per_person": "Free",
      "dress_code": "Play clothes",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192957.jpg",
      "cover_clean_url": "assets/covers/192763.jpg",
      "share_url": ""
    },
    {
      "id": 6,
      "name": "Graduation Celebration 🎓",
      "host_id": 80728,
      "host_name": "Omar Al-Saud",
      "cohost_ids": [],
      "start": "2026-06-30 19:00:00",
      "rsvp_deadline": null,
      "location": "Address Downtown",
      "address": "",
      "city_id": 8,
      "city": "Dubai",
      "city_emoji": "🏙️",
      "description": "<p>Four years, countless coffees, and one degree later — come help us celebrate. Cocktail attire; canapés and a short speech at 8pm.</p>",
      "theme": "night",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 120,
      "cost_per_person": "Free",
      "dress_code": "Cocktail attire",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192958.jpg",
      "cover_clean_url": "assets/covers/192764.jpg",
      "share_url": ""
    },
    {
      "id": 9,
      "name": "Ramadan Iftar Gathering",
      "host_id": 80729,
      "host_name": "Noura Al-Qahtani",
      "cohost_ids": [],
      "start": "2026-07-05 18:00:00",
      "rsvp_deadline": null,
      "location": "Anwar Al Madinah",
      "address": "",
      "city_id": 6,
      "city": "Madinah",
      "city_emoji": "🌙",
      "description": "<p>A warm community iftar — dates and karak first, then a full table at maghrib. Stay for taraweeh nearby if you wish.</p>",
      "theme": "desert",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 150,
      "cost_per_person": "Free",
      "dress_code": "Traditional",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192961.jpg",
      "cover_clean_url": "assets/covers/192767.jpg",
      "share_url": ""
    },
    {
      "id": 1,
      "name": "byalah Welcome",
      "host_id": 18130,
      "host_name": "mohammed",
      "cohost_ids": [],
      "start": null,
      "rsvp_deadline": null,
      "location": "",
      "address": "",
      "city_id": null,
      "city": "",
      "city_emoji": "",
      "description": "",
      "theme": "warm_sky",
      "effect": "none",
      "is_public": true,
      "state": "published",
      "capacity": 0,
      "cost_per_person": "",
      "dress_code": "",
      "playlist_url": "",
      "link_url": "",
      "cover_url": "assets/covers/192761.jpg",
      "cover_clean_url": "assets/covers/192761.jpg",
      "share_url": ""
    }
  ],
  "rsvps": [
    {
      "id": 50,
      "event_id": 8,
      "partner_id": 80726,
      "state": "no",
      "responded_at": "2026-06-02 06:16:18"
    },
    {
      "id": 46,
      "event_id": 11,
      "partner_id": 80732,
      "state": "maybe",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 40,
      "event_id": 10,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 35,
      "event_id": 9,
      "partner_id": 80738,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 31,
      "event_id": 8,
      "partner_id": 80737,
      "state": "maybe",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 25,
      "event_id": 7,
      "partner_id": 80736,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 20,
      "event_id": 6,
      "partner_id": 80735,
      "state": "no",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 16,
      "event_id": 5,
      "partner_id": 80734,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 10,
      "event_id": 4,
      "partner_id": 80733,
      "state": "maybe",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 5,
      "event_id": 3,
      "partner_id": 80732,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 1,
      "event_id": 2,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-30 20:53:14"
    },
    {
      "id": 47,
      "event_id": 11,
      "partner_id": 80733,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 41,
      "event_id": 10,
      "partner_id": 80732,
      "state": "maybe",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 36,
      "event_id": 9,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 32,
      "event_id": 8,
      "partner_id": 80738,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 26,
      "event_id": 7,
      "partner_id": 80737,
      "state": "maybe",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 21,
      "event_id": 6,
      "partner_id": 80736,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 17,
      "event_id": 5,
      "partner_id": 80735,
      "state": "no",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 11,
      "event_id": 4,
      "partner_id": 80734,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 6,
      "event_id": 3,
      "partner_id": 80733,
      "state": "maybe",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 2,
      "event_id": 2,
      "partner_id": 80732,
      "state": "going",
      "responded_at": "2026-05-29 20:53:14"
    },
    {
      "id": 48,
      "event_id": 11,
      "partner_id": 80734,
      "state": "no",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 42,
      "event_id": 10,
      "partner_id": 80733,
      "state": "going",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 37,
      "event_id": 9,
      "partner_id": 80732,
      "state": "maybe",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 33,
      "event_id": 8,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 27,
      "event_id": 7,
      "partner_id": 80738,
      "state": "going",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 22,
      "event_id": 6,
      "partner_id": 80737,
      "state": "maybe",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 18,
      "event_id": 5,
      "partner_id": 80736,
      "state": "going",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 12,
      "event_id": 4,
      "partner_id": 80735,
      "state": "no",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 7,
      "event_id": 3,
      "partner_id": 80734,
      "state": "going",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 3,
      "event_id": 2,
      "partner_id": 80733,
      "state": "maybe",
      "responded_at": "2026-05-28 20:53:14"
    },
    {
      "id": 49,
      "event_id": 11,
      "partner_id": 80735,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 43,
      "event_id": 10,
      "partner_id": 80734,
      "state": "no",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 38,
      "event_id": 9,
      "partner_id": 80733,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 34,
      "event_id": 8,
      "partner_id": 80732,
      "state": "maybe",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 28,
      "event_id": 7,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 23,
      "event_id": 6,
      "partner_id": 80738,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 19,
      "event_id": 5,
      "partner_id": 80737,
      "state": "maybe",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 13,
      "event_id": 4,
      "partner_id": 80736,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 8,
      "event_id": 3,
      "partner_id": 80735,
      "state": "no",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 4,
      "event_id": 2,
      "partner_id": 80734,
      "state": "going",
      "responded_at": "2026-05-27 20:53:14"
    },
    {
      "id": 44,
      "event_id": 10,
      "partner_id": 80735,
      "state": "going",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 39,
      "event_id": 9,
      "partner_id": 80734,
      "state": "no",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 29,
      "event_id": 7,
      "partner_id": 80732,
      "state": "maybe",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 24,
      "event_id": 6,
      "partner_id": 80731,
      "state": "going",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 14,
      "event_id": 4,
      "partner_id": 80737,
      "state": "maybe",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 9,
      "event_id": 3,
      "partner_id": 80736,
      "state": "going",
      "responded_at": "2026-05-26 20:53:14"
    },
    {
      "id": 45,
      "event_id": 10,
      "partner_id": 80736,
      "state": "maybe",
      "responded_at": "2026-05-25 20:53:14"
    },
    {
      "id": 30,
      "event_id": 7,
      "partner_id": 80733,
      "state": "going",
      "responded_at": "2026-05-25 20:53:14"
    },
    {
      "id": 15,
      "event_id": 4,
      "partner_id": 80738,
      "state": "going",
      "responded_at": "2026-05-25 20:53:14"
    }
  ],
  "comments": [
    {
      "id": 10,
      "event_id": 10,
      "partner_id": 80735,
      "body": "Mabrook ya Lina! So proud of you 🎓",
      "when": "2026-05-31 21:27:13"
    },
    {
      "id": 11,
      "event_id": 10,
      "partner_id": 80732,
      "body": "ألف مبروك! إن شاء الله بالتوفيق دائماً",
      "when": "2026-05-31 21:27:13"
    },
    {
      "id": 12,
      "event_id": 10,
      "partner_id": 80733,
      "body": "Can't wait to celebrate with you!",
      "when": "2026-05-31 21:27:13"
    },
    {
      "id": 13,
      "event_id": 10,
      "partner_id": 80731,
      "body": "تستاهلين كل خير 💛",
      "when": "2026-05-31 21:27:13"
    },
    {
      "id": 5,
      "event_id": 4,
      "partner_id": 80734,
      "body": "Bringing the kids — they're already asking about the cake.",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 6,
      "event_id": 6,
      "partner_id": 80736,
      "body": "Proud of you! 🎓",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 1,
      "event_id": 2,
      "partner_id": 80731,
      "body": "Can't wait! Congratulations to you both 🤍",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 8,
      "event_id": 9,
      "partner_id": 80737,
      "body": "إن شاء الله نشوفكم",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 9,
      "event_id": 11,
      "partner_id": 80738,
      "body": "FINALLY 😭 see you all",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 7,
      "event_id": 9,
      "partner_id": 80734,
      "body": "Jazakum Allah khair for organizing 🤲",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 2,
      "event_id": 2,
      "partner_id": 80733,
      "body": "So happy for you! See you there.",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 3,
      "event_id": 2,
      "partner_id": 80735,
      "body": "ألف مبروك ❤️",
      "when": "2026-05-31 20:53:14"
    },
    {
      "id": 4,
      "event_id": 4,
      "partner_id": 80732,
      "body": "Maya is going to love this! We'll be there 🎈",
      "when": "2026-05-31 20:53:14"
    }
  ],
  "demo_user": {
    "id": 80727,
    "partner_id": 80727,
    "name": "Layla Al-Rashid",
    "email": "layla@byalah.demo"
  },
  "logo_url": "assets/logo.svg"
};
const ASSET = "assets/";
const CONTENT_EXT = { "171959": "jpg", "171963": "jpg", "171965": "jpg", "171977": "jpg", "192760": "jpg", "192761": "jpg", "192762": "jpg", "192763": "jpg", "192764": "jpg", "192765": "jpg", "192766": "jpg", "192767": "jpg", "192768": "jpg", "192769": "jpg", "192800": "jpg", "192801": "jpg", "192802": "jpg", "192803": "jpg", "192804": "jpg", "192805": "jpg", "192806": "jpg", "192807": "jpg", "192808": "jpg", "192809": "jpg", "192810": "jpg", "192811": "jpg", "192812": "jpg", "192813": "jpg", "192814": "jpg", "192815": "jpg", "192816": "jpg", "192817": "jpg", "192818": "jpg", "192819": "jpg", "192820": "jpg", "192821": "jpg", "192822": "jpg", "192823": "jpg", "192824": "jpg", "192825": "jpg", "192826": "jpg", "192827": "jpg", "192828": "jpg", "192829": "jpg", "192830": "jpg", "192831": "jpg", "192832": "jpg", "192833": "jpg", "192834": "jpg", "192835": "jpg", "192836": "jpg", "192837": "jpg", "192838": "jpg", "192839": "jpg" };
function B_content(id) {
  const ext = CONTENT_EXT[id] || "png";
  return ASSET + "tpl/" + id + "." + ext;
}
const _eventCover = {};
BYALAH_DB.events.forEach((e) => {
  _eventCover[e.id] = e.cover_url;
});
function coverUrlFor(eventId) {
  return _eventCover[eventId] || null;
}
function avatarUrlFor(partnerId) {
  const m = BYALAH_DB.avatar_map || {};
  if (m[partnerId]) return ASSET + "avatars/" + m[partnerId] + ".png";
  return ASSET + "avatars/p" + partnerId + ".png";
}
function partnerName(id) {
  return BYALAH_DB.partners && BYALAH_DB.partners[id] || "Guest";
}
function resolveOdooUrl(u) {
  if (!u || typeof u !== "string" || u.indexOf("/web/") === -1) return u;
  let m = u.match(/\/web\/content\/(\d+)/);
  if (m) {
    const id = parseInt(m[1], 10);
    if (id === 192840) return ASSET + "logo.svg";
    if (CONTENT_EXT[id]) return B_content(id);
    return ASSET + "covers/" + id + ".jpg";
  }
  m = u.match(/\/web\/image\/x_byalah_event\/(\d+)\/x_cover_image/);
  if (m) return coverUrlFor(parseInt(m[1], 10)) || u;
  m = u.match(/\/web\/image\/res\.partner\/(\d+)\/image_256/);
  if (m) return ASSET + "avatars/p" + m[1] + ".png";
  return u;
}
(function patchUrlRewriting() {
  if (typeof window === "undefined") return;
  try {
    const d = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
    if (d && d.set) {
      Object.defineProperty(HTMLImageElement.prototype, "src", {
        configurable: true,
        enumerable: d.enumerable,
        get() {
          return d.get.call(this);
        },
        set(v) {
          d.set.call(this, resolveOdooUrl(v));
        }
      });
    }
  } catch (e) {
  }
  try {
    const setAttr = Element.prototype.setAttribute;
    Element.prototype.setAttribute = function(name, value) {
      if ((name === "src" || name === "href" || name === "xlink:href") && typeof value === "string" && value.indexOf("/web/") !== -1) {
        value = resolveOdooUrl(value);
      }
      return setAttr.call(this, name, value);
    };
  } catch (e) {
  }
  try {
    const _fetch = window.fetch.bind(window);
    window.fetch = function(input, init) {
      if (typeof input === "string") input = resolveOdooUrl(input);
      else if (input && input.url) {
        try {
          input = new Request(resolveOdooUrl(input.url), input);
        } catch (e) {
        }
      }
      return _fetch(input, init);
    };
  } catch (e) {
  }
})();
const storage = {
  get(k) {
    try {
      const v = localStorage.getItem("byalah_store_" + k);
      return v ? JSON.parse(v) : null;
    } catch (e) {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem("byalah_store_" + k, JSON.stringify(v));
    } catch (e) {
    }
    return Promise.resolve(true);
  },
  remove(k) {
    try {
      localStorage.removeItem("byalah_store_" + k);
    } catch (e) {
    }
    return Promise.resolve(true);
  }
};
const SESSION_KEY = "byalah_session_user";
function getSessionUser() {
  try {
    const v = localStorage.getItem(SESSION_KEY);
    return v ? JSON.parse(v) : null;
  } catch (e) {
    return null;
  }
}
function setSessionUser(u) {
  try {
    if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    else localStorage.removeItem(SESSION_KEY);
  } catch (e) {
  }
}
const RT_VERSION = "1";
const RT = {
  events: BYALAH_DB.events.map((e) => ({ ...e })),
  rsvps: BYALAH_DB.rsvps.map((r) => ({ ...r })),
  comments: BYALAH_DB.comments.map((c) => ({ ...c })),
  seq: 1e3
};
(function loadRT() {
  try {
    const s = JSON.parse(localStorage.getItem("byalah_rt") || "null");
    if (s && s.v === RT_VERSION && s.events) {
      RT.events = s.events;
      RT.rsvps = s.rsvps;
      RT.comments = s.comments;
      RT.seq = s.seq || 1e3;
    }
  } catch (e) {
  }
})();
function persistRT() {
  try {
    localStorage.setItem("byalah_rt", JSON.stringify({ v: RT_VERSION, events: RT.events, rsvps: RT.rsvps, comments: RT.comments, seq: RT.seq }));
  } catch (e) {
  }
}
function nextId() {
  return ++RT.seq;
}
const cityById = {};
BYALAH_DB.cities.forEach((c) => {
  cityById[c.id] = c;
});
function feedItem(e) {
  return { id: e.id, name: e.name, host_name: e.host_name, start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme };
}
function startKey(e) {
  return e.start || "9999-12-31";
}
function computeMyEvents(pid) {
  const hosted = RT.events.filter((e) => e.host_id === pid);
  const rsvpMap = {};
  RT.rsvps.filter((r) => r.partner_id === pid && ["going", "maybe", "invited"].indexOf(r.state) !== -1).forEach((r) => {
    rsvpMap[r.event_id] = r.state;
  });
  const ids = {};
  hosted.forEach((e) => {
    ids[e.id] = true;
  });
  Object.keys(rsvpMap).forEach((k) => {
    ids[k] = true;
  });
  return RT.events.filter((e) => ids[e.id] && e.state !== "cancelled").sort((a, b) => startKey(a) < startKey(b) ? -1 : 1).map((e) => ({ id: e.id, name: e.name, host_name: e.host_name, start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme, is_host: e.host_id === pid, my_rsvp: rsvpMap[e.id] || null }));
}
function buildInitialData() {
  const user = getSessionUser();
  const cities = BYALAH_DB.cities.map((c) => ({ id: c.id, name: c.name, name_ar: c.name_ar, emoji: c.emoji }));
  const feed = RT.events.filter((e) => e.is_public && e.state === "published").sort((a, b) => startKey(a) < startKey(b) ? -1 : startKey(a) > startKey(b) ? 1 : b.id - a.id).slice(0, 30).map(feedItem);
  const my_events = user ? computeMyEvents(user.partner_id) : [];
  return { user, cities, feed, my_events, discoball_lottie_url: null, discoball_image_url: null, logo_svg_url: ASSET + "logo.svg" };
}
function computeEventDetailData(id) {
  const event = RT.events.find((e) => e.id === id);
  if (!event) return { found: false };
  const user = getSessionUser();
  let my_rsvp = null;
  if (user) {
    const r = RT.rsvps.find((x) => x.event_id === id && x.partner_id === user.partner_id);
    if (r) my_rsvp = r.state;
  }
  const hosts = [];
  if (event.host_id) hosts.push({ id: event.host_id, name: event.host_name, is_main: true, avatar_url: avatarUrlFor(event.host_id) });
  (event.cohost_ids || []).forEach((ch) => hosts.push({ id: ch, name: partnerName(ch), is_main: false, avatar_url: avatarUrlFor(ch) }));
  const evRsvps = RT.rsvps.filter((r) => r.event_id === id).sort((a, b) => a.responded_at < b.responded_at ? 1 : -1);
  let going = 0, maybe = 0, no = 0;
  const guests = [];
  evRsvps.forEach((r) => {
    if (r.state === "going") going++;
    else if (r.state === "maybe") maybe++;
    else if (r.state === "no") no++;
    guests.push({ id: r.partner_id, name: partnerName(r.partner_id), state: r.state, avatar_url: avatarUrlFor(r.partner_id) });
  });
  const comments = RT.comments.filter((c) => c.event_id === id).sort((a, b) => a.when < b.when ? 1 : -1).slice(0, 20).map((c) => ({ id: c.id, author_id: c.partner_id, author_name: partnerName(c.partner_id), avatar_url: avatarUrlFor(c.partner_id), body: c.body, when: c.when }));
  const activity = evRsvps.slice(0, 8).map((r) => ({
    partner_id: r.partner_id,
    name: partnerName(r.partner_id),
    avatar_url: avatarUrlFor(r.partner_id),
    verb: r.state === "going" ? "is going" : r.state === "maybe" ? "might come" : r.state === "no" ? "can't make it" : "was invited",
    state: r.state,
    when: r.responded_at
  }));
  return {
    found: true,
    id: event.id,
    name: event.name,
    host_name: event.host_name,
    host_id: event.host_id,
    start: event.start,
    rsvp_deadline: event.rsvp_deadline || "",
    location: event.location,
    address: event.address || "",
    city: event.city,
    city_emoji: event.city_emoji,
    description: event.description,
    theme: event.theme,
    cover_url: event.cover_url,
    cover_clean_url: event.cover_clean_url || event.cover_url,
    share_url: event.share_url || "",
    effect: event.effect || "none",
    is_public: event.is_public,
    capacity: event.capacity || 0,
    cost_per_person: event.cost_per_person || "",
    dress_code: event.dress_code || "",
    playlist_url: event.playlist_url || "",
    link_url: event.link_url || "",
    going_count: going,
    maybe_count: maybe,
    no_count: no,
    my_rsvp,
    hosts,
    guests,
    comments,
    activity
  };
}
function computeCalendarData() {
  const user = getSessionUser();
  if (!user) return { events: [] };
  const evs = RT.events.filter((e) => e.host_id === user.partner_id || (e.cohost_ids || []).indexOf(user.partner_id) !== -1 || e.is_public).sort((a, b) => startKey(a) < startKey(b) ? -1 : 1).slice(0, 60);
  return {
    events: evs.map((e) => ({ id: e.id, name: (e.name || "").replace("[mock] ", ""), start: e.start, location: e.location, city: e.city, city_emoji: e.city_emoji, theme: e.theme, host_name: e.host_name, is_mine: e.host_id === user.partner_id }))
  };
}
function computeExploreData() {
  const grouped = {};
  const order = [];
  BYALAH_DB.cities.slice().sort((a, b) => a.sequence - b.sequence).forEach((city) => {
    const evs = RT.events.filter((e) => e.is_public && e.state === "published" && e.city_id === city.id).sort((a, b) => startKey(a) < startKey(b) ? -1 : 1).slice(0, 6);
    if (evs.length) {
      grouped[city.name] = {
        city: { id: city.id, name: city.name, name_ar: city.name_ar, emoji: city.emoji },
        events: evs.map((e) => ({ id: e.id, name: (e.name || "").replace("[mock] ", ""), start: e.start, location: e.location, theme: e.theme, host_name: e.host_name, capacity: e.capacity }))
      };
      order.push(city.name);
    }
  });
  return { grouped, city_order: order };
}
function computeEventSettingsData(id) {
  const user = getSessionUser();
  const event = RT.events.find((e) => e.id === id);
  if (!event || !user) return { found: false };
  return { found: true, id: event.id, name: (event.name || "").replace("[mock] ", ""), is_host: event.host_id === user.partner_id, is_public: event.is_public, state: event.state || "draft", capacity: event.capacity || 0, rsvp_deadline: event.rsvp_deadline || null };
}
const AI_COPY_OPTIONS = [
  "بكل حبٍّ وسرور، يسعدنا دعوتكم لمشاركتنا فرحتنا. حضوركم يزيد مناسبتنا بهجةً وتمامًا.",
  "يشرّفنا ويسعدنا أن نراكم بيننا في هذه المناسبة الغالية على قلوبنا — بانتظاركم.",
  "تتشرّف العائلة بدعوتكم الكريمة لمشاركتها أجمل اللحظات. أهلاً وسهلاً بكم."
];
function aiCoverFor(category) {
  const map = { engagement: 192761, dinner: 192762, birthday_girl: 192760, birthday_boy: 192763, graduation: 192764, baby: 192765, aqeeqah: 192766, iftar: 192767, memorial: 192768, general: 192769 };
  return B_content(map[category] || 192769);
}
function matchPath(pattern, path) {
  const pp = pattern.split("/"), sp = path.split("/");
  if (pp.length !== sp.length) return null;
  const params = {};
  for (let i = 0; i < pp.length; i++) {
    if (pp[i][0] === ":") params[pp[i].slice(1)] = decodeURIComponent(sp[i]);
    else if (pp[i] !== sp[i]) return null;
  }
  return params;
}
function handleApi(method, rawPath, body) {
  const path = String(rawPath).replace(/^\/+/, "").split("?")[0];
  const user = getSessionUser();
  let p;
  if (method === "GET" && path === "me") return user ? { ok: true, user, ai_remaining: 50 } : { ok: false };
  if (method === "GET" && path === "my-events") return { ok: true, events: user ? computeMyEvents(user.partner_id) : [] };
  if (method === "GET" && (p = matchPath("events/:id/invites", path))) return { ok: true, invites: [] };
  if (method === "POST" && path === "auth/phone-verify") {
    const code = (body.code || "").trim();
    if (!body.phone || code.length !== 4 || !/^\d{4}$/.test(code)) return { ok: false, error: "Enter a valid phone number and 4-digit code." };
    const u = { ...BYALAH_DB.demo_user, phone: body.phone };
    setSessionUser(u);
    return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/login") {
    if (!body.email || !body.password) return { ok: false, error: "Email and password are required." };
    const u = { ...BYALAH_DB.demo_user };
    setSessionUser(u);
    return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/signup") {
    if (!body.name || body.name.trim().length < 2) return { ok: false, error: "Please enter your name." };
    if (!body.email || body.email.indexOf("@") === -1) return { ok: false, error: "Please enter a valid email." };
    if (!body.password || body.password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    const u = { ...BYALAH_DB.demo_user, name: body.name.trim() };
    setSessionUser(u);
    return { ok: true, user: u };
  }
  if (method === "POST" && path === "auth/logout") {
    setSessionUser(null);
    return { ok: true };
  }
  if (method === "POST" && path === "auth/reset") return { ok: true };
  if (method === "POST" && path === "events") {
    if (!user) return { ok: false, error: "Please sign in first." };
    const id = nextId();
    const city = body.city_id ? cityById[parseInt(body.city_id, 10)] : null;
    const norm = (s) => (s && s.indexOf("T") !== -1 ? s.replace("T", " ") : s) || null;
    const ev = {
      id,
      name: (body.name || "").trim() || "Untitled gathering",
      host_id: user.partner_id,
      host_name: user.name,
      cohost_ids: [],
      start: norm(body.start_datetime),
      rsvp_deadline: norm(body.rsvp_deadline),
      location: body.location_name || "",
      address: body.location_address || "",
      city_id: city ? city.id : null,
      city: city ? city.name : "",
      city_emoji: city ? city.emoji : "",
      description: body.description || "",
      theme: body.theme || "warm_sky",
      effect: body.effect || "none",
      is_public: !!body.is_public,
      state: "published",
      capacity: parseInt(body.capacity, 10) || 0,
      cost_per_person: body.cost_per_person || "",
      dress_code: body.dress_code || "",
      playlist_url: body.playlist_url || "",
      link_url: body.link_url || "",
      cover_url: body.cover_url || body.original_cover_url || null,
      cover_clean_url: body.original_cover_url || body.cover_url || null,
      share_url: ""
    };
    RT.events.push(ev);
    persistRT();
    return { ok: true, event_id: id, share_url: "" };
  }
  if (method === "POST" && (p = matchPath("events/:id/rsvp", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const eid = parseInt(p.id, 10);
    if (!RT.events.find((e) => e.id === eid)) return { ok: false, error: "Gathering not found." };
    let state = body.state || "going";
    if (["invited", "going", "maybe", "no", "waitlist"].indexOf(state) === -1) state = "going";
    let r = RT.rsvps.find((x) => x.event_id === eid && x.partner_id === user.partner_id);
    if (r) {
      r.state = state;
      r.responded_at = nowStr();
    } else {
      r = { id: nextId(), event_id: eid, partner_id: user.partner_id, state, responded_at: nowStr() };
      RT.rsvps.push(r);
    }
    persistRT();
    const cnt = (s) => RT.rsvps.filter((x) => x.event_id === eid && x.state === s).length;
    return { ok: true, rsvp_id: r.id, state, going_count: cnt("going"), maybe_count: cnt("maybe"), no_count: cnt("no") };
  }
  if (method === "POST" && (p = matchPath("events/:id/comments", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const eid = parseInt(p.id, 10);
    const text = (body.body || "").trim();
    if (!text) return { ok: false, error: "Comment is empty." };
    if (!RT.events.find((e) => e.id === eid)) return { ok: false, error: "Event not found." };
    const c = { id: nextId(), event_id: eid, partner_id: user.partner_id, body: text.slice(0, 500), when: nowStr() };
    RT.comments.push(c);
    persistRT();
    return { ok: true, comment: { id: c.id, author_id: user.partner_id, author_name: user.name, avatar_url: avatarUrlFor(user.partner_id), body: c.body, when: c.when } };
  }
  if (method === "POST" && (p = matchPath("events/:id/clone", path))) {
    if (!user) return { ok: false, error: "Please sign in first." };
    const src = RT.events.find((e) => e.id === parseInt(p.id, 10));
    if (!src) return { ok: false, error: "Event not found." };
    const id = nextId();
    RT.events.push({ ...src, id, name: src.name + " (copy)", host_id: user.partner_id, host_name: user.name, state: "draft" });
    persistRT();
    return { ok: true, event_id: id };
  }
  if (method === "POST" && (p = matchPath("events/:id/delete", path))) {
    const eid = parseInt(p.id, 10);
    RT.events = RT.events.filter((e) => e.id !== eid);
    persistRT();
    return { ok: true };
  }
  if (method === "POST" && (p = matchPath("invite/:token/touch", path))) return { ok: true };
  if (method === "POST" && path === "ai/invitation-copy") return { ok: true, options: AI_COPY_OPTIONS.slice(), remaining: 49 };
  if (method === "POST" && path === "ai/generate-cover") return { ok: true, url: aiCoverFor(body.category), remaining: 49 };
  if (method === "POST" && path === "ai/analyze-reference") return { ok: true, analysis: { arabic_text: "بكل حبٍّ ندعوكم لمشاركتنا الفرحة", suggested_names: [] }, remaining: 49 };
  if (method === "POST" && path === "ai/compose-text-layout") return { ok: false, error: "Auto text layout isn't available in the static demo — drag text in the editor instead." };
  return { ok: false, error: "Not available in static demo: " + method + " " + path };
}
function nowStr() {
  const d = /* @__PURE__ */ new Date(), z = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()) + " " + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds());
}
const api = {
  get: (path) => new Promise((res) => setTimeout(() => res(handleApi("GET", path)), 160)),
  post: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("POST", path, body || {})), 200)),
  put: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("PUT", path, body || {})), 200)),
  delete: (path, body) => new Promise((res) => setTimeout(() => res(handleApi("DELETE", path, body || {})), 200))
};
const springGentle = { type: "spring", stiffness: 260, damping: 26 };
const springBouncy = { type: "spring", stiffness: 320, damping: 18 };
const springSnap = { type: "spring", stiffness: 420, damping: 28 };
const easeOutExpo = [0.16, 1, 0.3, 1];
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } }
};
const staggerItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 24 } }
};
function PageShell({ children, className = "", style }) {
  return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell " + className, style, initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25, ease: easeOutExpo } }, children);
}
function StaggerList({ children, delay = 0, style, className }) {
  return /* @__PURE__ */ React.createElement(motion.div, { className, style, initial: "hidden", animate: "visible", variants: { hidden: {}, visible: { transition: { staggerChildren: 0.07, delayChildren: delay } } } }, children);
}
function StaggerItem({ children, className = "", style, onClick, tap = true }) {
  return /* @__PURE__ */ React.createElement(motion.div, { className, style, onClick, variants: staggerItem, whileTap: tap ? { scale: 0.97 } : void 0, transition: springSnap }, children);
}
function AnimatedNumber({ value = 0, duration = 0.9, className, style }) {
  const spring = useSpring(0, { stiffness: 140, damping: 24, mass: 1 });
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    spring.set(value);
  }, [value, spring]);
  useMotionValueEvent(spring, "change", (v) => {
    setDisplay(Math.round(v));
  });
  return /* @__PURE__ */ React.createElement(motion.span, { className, style }, display);
}
function ScrollProgress({ color = "linear-gradient(90deg,#F25D3D,#F5B84A)", height = 3, top = 0 }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, mass: 0.5 });
  return /* @__PURE__ */ React.createElement(motion.div, { style: { position: "fixed", top, left: 0, right: 0, height, background: color, transformOrigin: "0% 50%", scaleX, zIndex: 300, boxShadow: "0 0 12px rgba(255,46,147,0.5)" } });
}
function WordReveal({ text = "", className, style, delay = 0, stagger = 0.08 }) {
  const words = String(text).split(" ");
  return /* @__PURE__ */ React.createElement(motion.span, { className, style: { display: "inline-block", ...style }, initial: "hidden", animate: "visible", variants: { hidden: {}, visible: { transition: { staggerChildren: stagger, delayChildren: delay } } } }, words.map((w, i) => /* @__PURE__ */ React.createElement(motion.span, { key: i, style: { display: "inline-block", marginRight: "0.28em" }, variants: { hidden: { opacity: 0, y: 24, filter: "blur(8px)", rotateX: -40 }, visible: { opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0, transition: { type: "spring", stiffness: 240, damping: 22 } } } }, w)));
}
function TiltCard({ children, className, style, max = 10, scale = 1.02, onClick }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const ry = useSpring(rotateX, { stiffness: 200, damping: 18, mass: 0.4 });
  const rx = useSpring(rotateY, { stiffness: 200, damping: 18, mass: 0.4 });
  const onMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((px - 0.5) * 2 * max);
    rotateY.set(-((py - 0.5) * 2 * max));
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return /* @__PURE__ */ React.createElement(motion.div, { className, style: { ...style, perspective: 900, rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }, whileHover: { scale }, whileTap: { scale: 0.98 }, onMouseMove: onMove, onMouseLeave: onLeave, onClick }, children);
}
function MagneticButton({ children, strength = 0.35, className, style, onClick, disabled }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 240, damping: 18 });
  const sy = useSpring(y, { stiffness: 240, damping: 18 });
  const onMove = (e) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return /* @__PURE__ */ React.createElement(motion.button, { className, style: { ...style, x: sx, y: sy }, onMouseMove: onMove, onMouseLeave: reset, onClick, disabled, whileTap: { scale: 0.93 }, transition: springSnap }, children);
}
function Stars({ count = 24, opacity = 0.85 }) {
  const stars = React.useMemo(() => Array.from({ length: count }).map((_, i) => ({
    top: i * 37 % 100,
    left: i * 53 % 100,
    size: 1 + i % 3,
    dur: 1.8 + i * 7 % 10 * 0.25,
    delay: i * 0.17 % 3
  })), [count]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", opacity, willChange: "transform" } }, stars.map((s, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: s.top + "%", left: s.left + "%", width: s.size, height: s.size, borderRadius: "50%", background: "#FFF", transform: "translate3d(0,0,0)", willChange: "opacity" }, animate: { opacity: [0.2, 1, 0.2] }, transition: { duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay } })));
}
function MeteorShower({ count = 5, color = "#FF7F5E" }) {
  const meteors = React.useMemo(() => Array.from({ length: count }).map((_, i) => ({
    startTop: i * 13 % 35 - 5,
    startLeft: 60 + i * 19 % 40,
    length: 140 + i * 21 % 80,
    angle: 150 + i * 7 % 25,
    dur: 2.6 + i * 3 % 4 * 0.35,
    delay: i * 1.6 % 8,
    repeatDelay: 4 + i % 4 * 1.5
  })), [count]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" } }, meteors.map((m, i) => /* @__PURE__ */ React.createElement(
    motion.div,
    {
      key: i,
      style: {
        position: "absolute",
        top: m.startTop + "%",
        left: m.startLeft + "%",
        width: m.length,
        height: 2,
        background: "linear-gradient(90deg, transparent 0%, " + color + " 70%, #FFF 100%)",
        borderRadius: 2,
        transform: "rotate(" + m.angle + "deg) translate3d(0,0,0)",
        transformOrigin: "right center",
        boxShadow: "0 0 10px " + color,
        willChange: "transform, opacity"
      },
      animate: {
        x: [0, -350, -700],
        y: [0, 180, 520],
        opacity: [0, 1, 0]
      },
      transition: {
        x: { duration: m.dur, ease: "easeOut", repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay },
        y: { duration: m.dur, ease: "easeIn", repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay },
        opacity: { duration: m.dur, times: [0, 0.25, 1], repeat: Infinity, delay: m.delay, repeatDelay: m.repeatDelay }
      }
    }
  )));
}
function LightRays({ opacity = 0.3 }) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", opacity } }, /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: "50%", left: "50%", width: 1200, height: 1200, marginLeft: -600, marginTop: -600, background: "conic-gradient(from 0deg, transparent 0deg, rgba(255,46,147,0.3) 25deg, transparent 70deg, transparent 130deg, rgba(0,245,255,0.25) 160deg, transparent 210deg, transparent 270deg, rgba(157,78,221,0.3) 300deg, transparent 350deg)", mixBlendMode: "screen", transform: "translate3d(0,0,0)", willChange: "transform" }, animate: { rotate: 360 }, transition: { duration: 60, repeat: Infinity, ease: "linear" } }));
}
function FloatingOrbs({ count = 3 }) {
  const orbs = React.useMemo(() => {
    const palette = [
      "radial-gradient(circle, rgba(255,46,147,0.55) 0%, rgba(255,46,147,0) 65%)",
      "radial-gradient(circle, rgba(0,245,255,0.45) 0%, rgba(0,245,255,0) 65%)",
      "radial-gradient(circle, rgba(157,78,221,0.55) 0%, rgba(157,78,221,0) 65%)",
      "radial-gradient(circle, rgba(255,107,203,0.45) 0%, rgba(255,107,203,0) 65%)"
    ];
    return Array.from({ length: count }).map((_, i) => ({
      top: i * 37 % 80 + 10,
      left: i * 59 % 80 + 10,
      size: 140 + i * 13 % 120,
      bg: palette[i % palette.length],
      dur: 14 + i % 3 * 4,
      dx: (i % 2 ? 1 : -1) * (40 + i * 7 % 30),
      dy: (i % 3 ? 1 : -1) * (25 + i * 11 % 30)
    }));
  }, [count]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" } }, orbs.map((o, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: o.top + "%", left: o.left + "%", width: o.size, height: o.size, borderRadius: "50%", background: o.bg, transform: "translate3d(0,0,0)", willChange: "transform" }, animate: { x: [0, o.dx, 0], y: [0, o.dy, 0] }, transition: { duration: o.dur, repeat: Infinity, ease: "easeInOut" } })));
}
function PulseRings({ x = "50%", y = "50%", color = "#F25D3D", count = 4 }) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" } }, Array.from({ length: count }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: y, left: x, width: 200, height: 200, marginLeft: -100, marginTop: -100, borderRadius: "50%", border: "2px solid " + color, boxShadow: "0 0 40px " + color }, initial: { scale: 0, opacity: 0.55 }, animate: { scale: [0, 4.5], opacity: [0.55, 0] }, transition: { duration: 5, repeat: Infinity, ease: "easeOut", delay: i * 1.25 } })));
}
function AuroraRibbons({ opacity = 0.35 }) {
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", opacity } }, /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: "22%", left: "-30%", width: "160%", height: 220, background: "linear-gradient(90deg, transparent 0%, rgba(255,46,147,0.4) 25%, rgba(157,78,221,0.45) 50%, rgba(0,245,255,0.4) 75%, transparent 100%)", transform: "skewY(-4deg) translate3d(0,0,0)", willChange: "transform", borderRadius: "50%" }, animate: { x: ["0%", "6%", "0%"] }, transition: { duration: 22, repeat: Infinity, ease: "easeInOut" } }), /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: "58%", left: "-30%", width: "160%", height: 180, background: "linear-gradient(90deg, transparent 0%, rgba(0,245,255,0.4) 30%, rgba(157,78,221,0.4) 55%, rgba(255,107,203,0.4) 80%, transparent 100%)", transform: "skewY(3deg) translate3d(0,0,0)", willChange: "transform", borderRadius: "50%" }, animate: { x: ["0%", "-7%", "0%"] }, transition: { duration: 26, repeat: Infinity, ease: "easeInOut" } }));
}
function Balloons({ count = 12 }) {
  const balloons = React.useMemo(() => {
    const palette = [
      { base: "#F25D3D", dark: "#7E2516", light: "#FFE4DA" },
      { base: "#F5B84A", dark: "#7E2516", light: "#FFF3B8" },
      { base: "#FF7F5E", dark: "#7E2516", light: "#FFD4C2" },
      { base: "#E89BA8", dark: "#7B3F6B", light: "#FFE4DA" },
      { base: "#7B3F6B", dark: "#4A160D", light: "#E89BA8" },
      { base: "#BEFF00", dark: "#5A8A00", light: "#E8FFA0" },
      { base: "#8EC8B8", dark: "#5A3A31", light: "#FFD4C2" }
    ];
    const shapes = [
      // Round balloon
      { rx: "50% 50% 48% 48%", ratio: 1.15, knot: true },
      // Classic egg balloon
      { rx: "52% 48% 45% 45% / 55% 55% 45% 45%", ratio: 1.25, knot: true },
      // Tall balloon
      { rx: "50% 50% 46% 46%", ratio: 1.35, knot: true },
      // Wide balloon
      { rx: "50% 50% 45% 45%", ratio: 1.05, knot: true },
      // Heart
      { rx: "50% 50% 50% 50% / 60% 60% 40% 40%", ratio: 1.1, knot: false, shape: "heart" }
    ];
    return Array.from({ length: count }).map((_, i) => {
      const c = palette[i % palette.length];
      const s = shapes[i % shapes.length];
      return {
        color: c,
        shape: s,
        size: 44 + i * 13 % 36,
        left: i * 19 % 88 + 6,
        dur: 11 + i * 7 % 8,
        delay: i * 1.1 % 10,
        swayAmount: 16 + i * 11 % 20,
        rotate: i * 13 % 18 - 9
      };
    });
  }, [count]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 4, overflow: "hidden" } }, balloons.map((b, i) => {
    const stringLen = 55 + i * 7 % 25;
    return /* @__PURE__ */ React.createElement(
      motion.div,
      {
        key: i,
        style: {
          position: "absolute",
          bottom: -140,
          left: b.left + "%",
          width: b.size,
          willChange: "transform",
          transform: "translate3d(0,0,0)"
        },
        animate: {
          y: [0, -window.innerHeight - 240],
          x: [0, b.swayAmount, -b.swayAmount * 0.7, b.swayAmount * 0.5, 0],
          rotate: [b.rotate, -b.rotate, b.rotate * 0.5, b.rotate]
        },
        transition: {
          y: { duration: b.dur, repeat: Infinity, ease: "linear", delay: b.delay },
          x: { duration: b.dur * 0.45, repeat: Infinity, ease: "easeInOut", delay: b.delay },
          rotate: { duration: b.dur * 0.6, repeat: Infinity, ease: "easeInOut", delay: b.delay }
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          style: {
            width: b.size,
            height: b.size * b.shape.ratio,
            borderRadius: b.shape.rx,
            background: "radial-gradient(circle at 30% 25%, " + b.color.light + " 0%, " + b.color.base + " 45%, " + b.color.dark + " 100%)",
            boxShadow: "inset -5px -10px 18px " + b.color.dark + "AA, 0 6px 22px " + b.color.base + "55",
            position: "relative",
            transform: b.shape.shape === "heart" ? "rotate(-45deg)" : "none"
          }
        },
        /* @__PURE__ */ React.createElement(
          "div",
          {
            style: {
              position: "absolute",
              top: "15%",
              left: "22%",
              width: "22%",
              height: "28%",
              borderRadius: "50%",
              background: "radial-gradient(ellipse at 40% 40%, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.2) 45%, transparent 75%)"
            }
          }
        ),
        /* @__PURE__ */ React.createElement(
          "div",
          {
            style: {
              position: "absolute",
              top: "26%",
              left: "52%",
              width: "8%",
              height: "10%",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.6)"
            }
          }
        ),
        b.shape.knot && /* @__PURE__ */ React.createElement(
          "div",
          {
            style: {
              position: "absolute",
              bottom: -4,
              left: "50%",
              width: 8,
              height: 6,
              marginLeft: -4,
              background: b.color.dark,
              clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)"
            }
          }
        )
      ),
      /* @__PURE__ */ React.createElement(
        "svg",
        {
          width: stringLen + 20,
          height: stringLen,
          style: { position: "absolute", top: b.size * b.shape.ratio, left: b.size / 2 - (stringLen + 20) / 2, overflow: "visible", pointerEvents: "none" }
        },
        /* @__PURE__ */ React.createElement(
          "path",
          {
            d: "M " + (stringLen + 20) / 2 + ",0 Q " + ((stringLen + 20) / 2 + 6) + "," + stringLen / 2 + " " + ((stringLen + 20) / 2 - 2) + "," + stringLen,
            stroke: b.color.dark,
            strokeWidth: "1",
            fill: "none",
            opacity: "0.7"
          }
        )
      )
    );
  }));
}
function AnimatedWaves({ opacity = 0.85, heightPct = 60, speed = 1 }) {
  const wavePath = "M0,160 C180,80 360,240 540,160 C720,80 900,240 1080,160 C1260,80 1440,240 1620,160 C1800,80 1980,240 2160,160 L2160,360 L0,360 Z";
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", left: 0, right: 0, bottom: 0, height: heightPct + "%", zIndex: 0, pointerEvents: "none", overflow: "hidden", opacity } }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 2160 360", preserveAspectRatio: "none", style: { position: "absolute", bottom: 0, left: 0, width: "200%", height: "100%", display: "block" } }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id: "byalah-wave-grad-1", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, /* @__PURE__ */ React.createElement("stop", { offset: "0%", stopColor: "#F25D3D", stopOpacity: "0.45" }), /* @__PURE__ */ React.createElement("stop", { offset: "50%", stopColor: "#F5B84A", stopOpacity: "0.40" }), /* @__PURE__ */ React.createElement("stop", { offset: "100%", stopColor: "#FFE4DA", stopOpacity: "0.35" })), /* @__PURE__ */ React.createElement("linearGradient", { id: "byalah-wave-grad-2", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, /* @__PURE__ */ React.createElement("stop", { offset: "0%", stopColor: "#F5B84A", stopOpacity: "0.45" }), /* @__PURE__ */ React.createElement("stop", { offset: "60%", stopColor: "#FF7F5E", stopOpacity: "0.40" }), /* @__PURE__ */ React.createElement("stop", { offset: "100%", stopColor: "#F25D3D", stopOpacity: "0.35" })), /* @__PURE__ */ React.createElement("linearGradient", { id: "byalah-wave-grad-3", x1: "100%", y1: "0%", x2: "0%", y2: "100%" }, /* @__PURE__ */ React.createElement("stop", { offset: "0%", stopColor: "#FFE4DA", stopOpacity: "0.5" }), /* @__PURE__ */ React.createElement("stop", { offset: "50%", stopColor: "#FFD4C2", stopOpacity: "0.45" }), /* @__PURE__ */ React.createElement("stop", { offset: "100%", stopColor: "#FFFBF7", stopOpacity: "0.85" }))), /* @__PURE__ */ React.createElement(motion.path, { d: wavePath, fill: "url(#byalah-wave-grad-1)", animate: { x: [0, -1080] }, transition: { duration: 18 / speed, repeat: Infinity, ease: "linear" }, style: { willChange: "transform" } }), /* @__PURE__ */ React.createElement(motion.g, { animate: { x: [0, -1080] }, transition: { duration: 13 / speed, repeat: Infinity, ease: "linear" }, style: { willChange: "transform" } }, /* @__PURE__ */ React.createElement("path", { d: wavePath, fill: "url(#byalah-wave-grad-2)", transform: "translate(0,40)" })), /* @__PURE__ */ React.createElement(motion.g, { animate: { x: [0, -1080] }, transition: { duration: 9 / speed, repeat: Infinity, ease: "linear" }, style: { willChange: "transform" } }, /* @__PURE__ */ React.createElement("path", { d: wavePath, fill: "url(#byalah-wave-grad-3)", transform: "translate(0,90)" }))));
}
function NoiseField({ speed = 0.12, opacity = 0.75, scale = 1.4 }) {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false, preserveDrawingBuffer: false }) || canvas.getContext("experimental-webgl");
    if (!gl) return;
    const vertexSrc = "attribute vec2 a_pos; varying vec2 v_uv; void main(){ v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }";
    const fragSrc = [
      "precision mediump float;",
      "varying vec2 v_uv;",
      "uniform float u_time;",
      "uniform vec2 u_res;",
      "uniform float u_scale;",
      // Simplex noise (Ian McEwan, Ashima Arts, MIT)
      "vec3 mod289(vec3 x){ return x - floor(x * (1.0/289.0)) * 289.0; }",
      "vec2 mod289(vec2 x){ return x - floor(x * (1.0/289.0)) * 289.0; }",
      "vec3 permute(vec3 x){ return mod289(((x*34.0)+1.0)*x); }",
      "float snoise(vec2 v){",
      "  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);",
      "  vec2 i = floor(v + dot(v, C.yy));",
      "  vec2 x0 = v - i + dot(i, C.xx);",
      "  vec2 i1 = (x0.x > x0.y) ? vec2(1.0,0.0) : vec2(0.0,1.0);",
      "  vec4 x12 = x0.xyxy + C.xxzz; x12.xy -= i1;",
      "  i = mod289(i);",
      "  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));",
      "  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);",
      "  m = m*m; m = m*m;",
      "  vec3 x = 2.0 * fract(p * C.www) - 1.0;",
      "  vec3 h = abs(x) - 0.5;",
      "  vec3 ox = floor(x + 0.5);",
      "  vec3 a0 = x - ox;",
      "  m *= 1.79284291400159 - 0.85373472095314 * (a0*a0 + h*h);",
      "  vec3 g;",
      "  g.x = a0.x * x0.x + h.x * x0.y;",
      "  g.yz = a0.yz * x12.xz + h.yz * x12.yw;",
      "  return 130.0 * dot(m, g);",
      "}",
      // Fractional Brownian Motion for richer texture
      "float fbm(vec2 p){",
      "  float v = 0.0; float a = 0.5;",
      "  for(int i=0; i<4; i++){ v += a * snoise(p); p = p*2.0 + vec2(1.3, 1.7); a *= 0.5; }",
      "  return v;",
      "}",
      "void main(){",
      "  vec2 uv = v_uv;",
      "  vec2 p = (uv - 0.5) * vec2(u_res.x/u_res.y, 1.0) * u_scale;",
      "  float t = u_time * 0.35;",
      "  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3 - t)));",
      "  vec2 r = vec2(fbm(p + 4.0*q + vec2(1.7, 9.2) + t*0.15), fbm(p + 4.0*q + vec2(8.3, 2.8) - t*0.15));",
      "  float n = fbm(p + 4.0*r);",
      "  n = smoothstep(-0.5, 1.0, n);",
      "  vec3 magenta = vec3(1.0, 0.18, 0.58);",
      "  vec3 purple  = vec3(0.62, 0.30, 0.87);",
      "  vec3 cyan    = vec3(0.00, 0.96, 1.00);",
      "  vec3 deep    = vec3(0.04, 0.00, 0.10);",
      "  vec3 col = mix(deep, purple, smoothstep(0.15, 0.55, n));",
      "  col = mix(col, magenta, smoothstep(0.35, 0.75, n + 0.08*r.x));",
      "  col = mix(col, cyan, smoothstep(0.7, 1.0, n + 0.1*r.y));",
      "  // Edge vignette so the noise fades near the viewport edges",
      "  float vig = smoothstep(1.2, 0.35, length((uv-0.5)*vec2(1.1,1.3)));",
      "  col *= vig;",
      "  gl_FragColor = vec4(col, 1.0);",
      "}"
    ].join("\n");
    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.warn("[NoiseField] shader error:", gl.getShaderInfoLog(sh));
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };
    const vs = compile(gl.VERTEX_SHADER, vertexSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("[NoiseField] link error:", gl.getProgramInfoLog(prog));
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uScale = gl.getUniformLocation(prog, "u_scale");
    gl.uniform1f(uScale, scale);
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.floor(canvas.clientWidth * dpr);
      const h = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };
    window.addEventListener("resize", resize);
    resize();
    let start = performance.now();
    let raf = 0;
    let alive = true;
    const render = () => {
      if (!alive) return;
      resize();
      const t2 = (performance.now() - start) / 1e3 * speed;
      gl.uniform1f(uTime, t2);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(render);
    };
    render();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      try {
        gl.deleteBuffer(buf);
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      } catch (e) {
      }
    };
  }, [speed, scale]);
  return /* @__PURE__ */ React.createElement(
    "canvas",
    {
      ref: canvasRef,
      style: { position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: 0, pointerEvents: "none", opacity }
    }
  );
}
function NeonGrid({ color = "#F25D3D", accent = "#F5B84A", opacity = 0.5, speed = 4, heightPct = 55 }) {
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      style: {
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        height: heightPct + "%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        perspective: "520px",
        perspectiveOrigin: "50% 0%",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
        maskImage: "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)"
      }
    },
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: "17%",
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent 0%, " + color + " 25%, " + accent + " 50%, " + color + " 75%, transparent 100%)",
          boxShadow: "0 0 30px " + color + ", 0 0 60px " + accent + ", 0 -8px 40px " + color,
          zIndex: 2
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "22%",
          background: "radial-gradient(ellipse at center bottom, " + color + "55 0%, " + accent + "22 40%, transparent 80%)",
          pointerEvents: "none",
          zIndex: 1
        }
      }
    ),
    /* @__PURE__ */ React.createElement(
      motion.div,
      {
        style: {
          position: "absolute",
          top: "18%",
          left: "-50%",
          width: "200%",
          height: "200%",
          transform: "rotateX(62deg)",
          transformOrigin: "50% 0%",
          backgroundImage: "linear-gradient(to right, " + color + " 1px, transparent 1px),linear-gradient(to bottom, " + accent + " 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          opacity,
          willChange: "background-position",
          filter: "drop-shadow(0 0 6px " + color + ") drop-shadow(0 0 14px " + color + "88)"
        },
        animate: { backgroundPosition: ["0px 0px", "0px 70px"] },
        transition: { duration: speed, repeat: Infinity, ease: "linear" }
      }
    )
  );
}
function BreathingVignette({ color = "rgba(10,1,24,0.85)", innerColor = "rgba(255,46,147,0.18)", speed = 6, intensity = 0.5 }) {
  return /* @__PURE__ */ React.createElement(
    motion.div,
    {
      style: {
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 1,
        background: "radial-gradient(ellipse at center, " + innerColor + " 0%, transparent 35%, " + color + " 100%)",
        willChange: "opacity",
        transform: "translate3d(0,0,0)"
      },
      animate: { opacity: [intensity * 0.55, intensity, intensity * 0.55] },
      transition: { duration: speed, repeat: Infinity, ease: "easeInOut" }
    }
  );
}
function Parallax({ speed = 0.3, range = 600, children }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, range], [0, range * speed]);
  return /* @__PURE__ */ React.createElement(motion.div, { style: { position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", y, willChange: "transform" } }, children);
}
function HangingDiscoBallOld({ size = 130, threadHeight = 90 }) {
  return /* @__PURE__ */ React.createElement(
    motion.div,
    {
      style: { position: "relative", width: size, display: "flex", flexDirection: "column", alignItems: "center", transformOrigin: "50% 0%" },
      animate: { rotate: [-2, 2, -2] },
      transition: { duration: 5, repeat: Infinity, ease: "easeInOut" }
    },
    /* @__PURE__ */ React.createElement("div", { style: { width: 1, height: threadHeight, background: "linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.25) 100%)", boxShadow: "0 0 4px rgba(255,255,255,0.4)" } }),
    /* @__PURE__ */ React.createElement("div", { style: { width: 8, height: 4, background: "linear-gradient(180deg, #C0B5D8, #6B5A8C)", borderRadius: 2, marginBottom: -2 } }),
    /* @__PURE__ */ React.createElement("div", { style: { position: "relative", width: size, height: size, filter: "drop-shadow(0 12px 30px rgba(255,107,203,0.55)) drop-shadow(0 0 50px rgba(0,245,255,0.4))" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #F5E8FF 0%, #D8BFFF 12%, #9D7BD8 32%, #4A2D7D 65%, #160628 100%)" } }), /* @__PURE__ */ React.createElement(
      motion.div,
      {
        animate: { rotate: 360 },
        transition: { duration: 7, repeat: Infinity, ease: "linear" },
        style: {
          position: "absolute",
          inset: 4,
          borderRadius: "50%",
          backgroundImage: "radial-gradient(circle at 25% 22%, rgba(255,255,255,0.95) 0%, transparent 7%),radial-gradient(circle at 60% 30%, rgba(255,107,203,0.92) 0%, transparent 5%),radial-gradient(circle at 30% 55%, rgba(0,245,255,0.9) 0%, transparent 6%),radial-gradient(circle at 70% 60%, rgba(255,214,10,0.9) 0%, transparent 5%),radial-gradient(circle at 50% 75%, rgba(255,255,255,0.85) 0%, transparent 5%),radial-gradient(circle at 80% 45%, rgba(199,125,255,0.92) 0%, transparent 6%),radial-gradient(circle at 20% 75%, rgba(255,107,203,0.85) 0%, transparent 5%),radial-gradient(circle at 55% 18%, rgba(0,245,255,0.85) 0%, transparent 4%),radial-gradient(circle at 38% 38%, rgba(255,255,255,0.7) 0%, transparent 4%)",
          mixBlendMode: "screen",
          willChange: "transform"
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          backgroundImage: "repeating-linear-gradient(0deg, transparent 0, transparent 9px, rgba(255,255,255,0.18) 9px, rgba(255,255,255,0.18) 10px),repeating-linear-gradient(90deg, transparent 0, transparent 9px, rgba(255,255,255,0.18) 9px, rgba(255,255,255,0.18) 10px)",
          mixBlendMode: "overlay"
        }
      }
    ), /* @__PURE__ */ React.createElement(
      motion.div,
      {
        animate: { rotate: -360 },
        transition: { duration: 11, repeat: Infinity, ease: "linear" },
        style: {
          position: "absolute",
          inset: 8,
          borderRadius: "50%",
          backgroundImage: "radial-gradient(circle at 40% 30%, rgba(255,255,255,0.85) 0%, transparent 4%),radial-gradient(circle at 65% 50%, rgba(255,107,203,0.7) 0%, transparent 3%),radial-gradient(circle at 30% 70%, rgba(0,245,255,0.7) 0%, transparent 3%)",
          mixBlendMode: "screen",
          willChange: "transform"
        }
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, borderRadius: "50%", boxShadow: "inset -10px -18px 30px rgba(0,0,0,0.6), inset 10px 12px 22px rgba(255,255,255,0.18)", pointerEvents: "none" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: "15%", left: "25%", width: "22%", height: "14%", borderRadius: "50%", background: "radial-gradient(ellipse at 40% 40%, rgba(255,255,255,0.85) 0%, transparent 70%)", filter: "blur(2px)" } }))
  );
}
function LottieDiscoBall({ width = 280, src = "/web/content/171806", sway = true, hueShift = 260, cropFactor = 1.42 }) {
  const inner = Math.round(width * cropFactor);
  const offset = Math.round((inner - width) / 2);
  return /* @__PURE__ */ React.createElement(
    motion.div,
    {
      style: {
        width,
        height: width,
        position: "relative",
        overflow: "hidden",
        borderRadius: "50%",
        transformOrigin: "50% 0%",
        filter: "hue-rotate(" + hueShift + "deg) saturate(1.2) drop-shadow(0 14px 40px rgba(157,78,221,0.65)) drop-shadow(0 0 70px rgba(199,125,255,0.5))"
      },
      animate: sway ? { rotate: [-1.5, 1.5, -1.5] } : {},
      transition: { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
    },
    /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: -offset, left: -offset, width: inner, height: inner } }, /* @__PURE__ */ React.createElement(DotLottieReact, { src, loop: true, autoplay: true, style: { width: "100%", height: "100%" } }))
  );
}
function HangingDiscoBall({ size = 160, threadHeight = 240, spinDuration = 8, withPulse = true }) {
  const tiles = React.useMemo(() => {
    const list = [];
    const r = size / 2;
    const tileSize = Math.max(9, Math.round(size / 13));
    list.push({ key: "np", lat: 90, lon: 0, sparkle: false, accent: "mirror" });
    list.push({ key: "sp", lat: -90, lon: 0, sparkle: false, accent: "mirror" });
    const accents = ["white", "pink", "cyan", "lavender", "gold"];
    let idx = 0;
    for (let lat = -75; lat <= 75; lat += 15) {
      const ringDensity = Math.max(6, Math.round(28 * Math.cos(lat * Math.PI / 180)));
      for (let i = 0; i < ringDensity; i++) {
        const lon = i / ringDensity * 360;
        const isAccent = idx % 13 === 0;
        list.push({
          key: "l" + lat + "_" + i,
          lat,
          lon,
          sparkle: isAccent,
          accent: isAccent ? accents[idx * 3 % accents.length] : "mirror",
          tileSize
        });
        idx += 1;
      }
    }
    return { list, r, tileSize };
  }, [size]);
  const accentColors = {
    mirror: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #F8F2FF 18%, #D8C5F0 45%, #8C76B8 78%, #3D2B5C 100%)", glow: "rgba(255,255,255,0.55)" },
    white: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFFFFF 25%, #E8DBFF 55%, #9D7BD8 100%)", glow: "rgba(255,255,255,0.95)" },
    pink: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFE4DA 25%, #F25D3D 60%, #4A160D 100%)", glow: "rgba(242,93,61,0.95)" },
    cyan: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFE4DA 25%, #FF7F5E 60%, #7E2516 100%)", glow: "rgba(255,127,94,0.95)" },
    lavender: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFD4C2 25%, #E89BA8 60%, #7B3F6B 100%)", glow: "rgba(232,155,168,0.95)" },
    gold: { base: "radial-gradient(circle at 30% 25%, #FFFFFF 0%, #FFF3B8 25%, #F5B84A 60%, #7E2516 100%)", glow: "rgba(245,184,74,0.95)" }
  };
  return /* @__PURE__ */ React.createElement(
    motion.div,
    {
      style: { position: "relative", width: size, display: "flex", flexDirection: "column", alignItems: "center", transformOrigin: "50% 0%" },
      animate: { rotate: [-1.5, 1.5, -1.5] },
      transition: { duration: 7, repeat: Infinity, ease: "easeInOut" }
    },
    /* @__PURE__ */ React.createElement("div", { style: { width: 1.5, height: threadHeight, background: "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 100%)", boxShadow: "0 0 6px rgba(255,255,255,0.5), 0 0 14px rgba(255,255,255,0.25)" } }),
    /* @__PURE__ */ React.createElement("div", { style: { width: 12, height: 6, background: "linear-gradient(180deg, #E8DFFF 0%, #9D88C7 50%, #4A3870 100%)", borderRadius: 3, marginBottom: -3, boxShadow: "0 2px 6px rgba(0,0,0,0.5)" } }),
    /* @__PURE__ */ React.createElement("div", { style: { width: size, height: size, perspective: 900, position: "relative", filter: "drop-shadow(0 18px 40px rgba(255,107,203,0.65)) drop-shadow(0 0 70px rgba(0,245,255,0.5))" } }, withPulse && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "visible" } }, [0, 1, 2, 3].map((i) => /* @__PURE__ */ React.createElement(
      motion.div,
      {
        key: "pulse-" + i,
        style: {
          position: "absolute",
          top: "50%",
          left: "50%",
          width: size,
          height: size,
          marginLeft: -size / 2,
          marginTop: -size / 2,
          borderRadius: "50%",
          border: "2px solid rgba(255,46,147,0.55)",
          boxShadow: "0 0 30px rgba(255,46,147,0.4)"
        },
        initial: { scale: 0.6, opacity: 0.6 },
        animate: { scale: [0.6, 4], opacity: [0.6, 0] },
        transition: { duration: 5, repeat: Infinity, ease: "easeOut", delay: i * 1.25 }
      }
    ))), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: -10, borderRadius: "50%", background: "radial-gradient(circle at 38% 32%, rgba(255,255,255,0.22) 0%, rgba(255,107,203,0.1) 28%, transparent 58%)", pointerEvents: "none" } }), /* @__PURE__ */ React.createElement(
      motion.div,
      {
        animate: { rotateY: 360 },
        transition: { duration: spinDuration, repeat: Infinity, ease: "linear" },
        style: {
          position: "absolute",
          top: "50%",
          left: "50%",
          width: 0,
          height: 0,
          transformStyle: "preserve-3d",
          willChange: "transform"
        }
      },
      tiles.list.map((t2) => {
        const c = accentColors[t2.accent];
        return /* @__PURE__ */ React.createElement(
          "div",
          {
            key: t2.key,
            style: {
              position: "absolute",
              width: tiles.tileSize,
              height: tiles.tileSize,
              marginLeft: -tiles.tileSize / 2,
              marginTop: -tiles.tileSize / 2,
              background: c.base,
              borderRadius: 1.5,
              boxShadow: t2.sparkle ? "0 0 " + tiles.tileSize * 1.2 + "px " + c.glow + ", inset 0 0 5px rgba(255,255,255,0.85), inset 0 0 12px " + c.glow : "inset 0 0 3px rgba(255,255,255,0.55), inset 1px 1px 2px rgba(255,255,255,0.4)",
              border: "1px solid rgba(0,0,0,0.45)",
              transform: "rotateY(" + t2.lon + "deg) rotateX(" + -t2.lat + "deg) translateZ(" + tiles.r + "px)",
              backfaceVisibility: "hidden"
            }
          }
        );
      })
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          inset: 0,
          borderRadius: "50%",
          background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 22%, transparent 45%), radial-gradient(circle at 75% 78%, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 30%, transparent 60%)",
          mixBlendMode: "overlay",
          pointerEvents: "none"
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: "14%",
          left: "24%",
          width: "20%",
          height: "14%",
          borderRadius: "50%",
          background: "radial-gradient(ellipse at 40% 40%, rgba(255,255,255,1) 0%, rgba(255,255,255,0.5) 35%, transparent 75%)",
          filter: "blur(1.5px)",
          mixBlendMode: "screen",
          pointerEvents: "none"
        }
      }
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        style: {
          position: "absolute",
          top: "30%",
          left: "60%",
          width: "8%",
          height: "6%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,0.85) 0%, transparent 70%)",
          mixBlendMode: "screen",
          pointerEvents: "none"
        }
      }
    ))
  );
}
function DiscoBall({ count = 20, speed = 28, opacity = 0.9 }) {
  const specks = React.useMemo(() => {
    const palette = ["#FFFFFF", "#FFE4DA", "#FFD4C2", "#F5B84A", "#FF7F5E"];
    return Array.from({ length: count }).map((_, i) => {
      const angle = i / count * Math.PI * 2 + i % 3 * 0.3;
      const radius = 38 + i * 11 % 28;
      const x = 50 + Math.cos(angle) * radius;
      const y = 50 + Math.sin(angle) * radius * 0.7;
      return {
        left: x + "%",
        top: y + "%",
        size: 6 + i % 4 * 2,
        color: palette[i % palette.length],
        dur: 1.6 + i * 7 % 8 * 0.18,
        delay: i * 0.22 % 4
      };
    });
  }, [count]);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", opacity } }, /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: "50%", left: "50%", width: 1, height: 1, transformOrigin: "0 0", willChange: "transform" }, animate: { rotate: 360 }, transition: { duration: speed, repeat: Infinity, ease: "linear" } }, specks.map((s, i) => /* @__PURE__ */ React.createElement(
    motion.div,
    {
      key: i,
      style: {
        position: "absolute",
        left: "calc(" + s.left + " - 50vw)",
        top: "calc(" + s.top + " - 50vh)",
        width: s.size,
        height: s.size,
        borderRadius: "50%",
        background: s.color,
        boxShadow: "0 0 " + s.size * 3 + "px " + s.color + ", 0 0 " + s.size * 6 + "px " + s.color + "55",
        transform: "translate3d(0,0,0)",
        willChange: "opacity, transform"
      },
      animate: { opacity: [0, 1, 0], scale: [0.4, 1.4, 0.4] },
      transition: { duration: s.dur, repeat: Infinity, ease: "easeInOut", delay: s.delay }
    }
  ))), /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: "50%", left: "50%", width: 1, height: 1, transformOrigin: "0 0", willChange: "transform" }, animate: { rotate: -360 }, transition: { duration: speed * 1.4, repeat: Infinity, ease: "linear" } }, specks.slice(0, Math.max(6, Math.floor(count / 2))).map((s, i) => {
    const angle = i / Math.floor(count / 2) * Math.PI * 2 + 0.4;
    const radius = 18 + i * 9 % 14;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius * 0.7;
    return /* @__PURE__ */ React.createElement(
      motion.div,
      {
        key: "inner-" + i,
        style: {
          position: "absolute",
          left: "calc(" + x + "vw)",
          top: "calc(" + y + "vh)",
          width: s.size + 2,
          height: s.size + 2,
          borderRadius: "50%",
          background: s.color,
          boxShadow: "0 0 " + s.size * 4 + "px " + s.color,
          transform: "translate3d(0,0,0)",
          willChange: "opacity, transform"
        },
        animate: { opacity: [0, 0.9, 0], scale: [0.5, 1.2, 0.5] },
        transition: { duration: s.dur + 0.3, repeat: Infinity, ease: "easeInOut", delay: s.delay + 0.5 }
      }
    );
  })));
}
function Aurora({ opacity = 0.45, count = 2 }) {
  const blobs = [
    { c1: "rgba(255,46,147,0.6)", c2: "rgba(157,78,221,0)", x: "5%", y: "5%", size: 600, dur: 20 },
    { c1: "rgba(0,245,255,0.5)", c2: "rgba(157,78,221,0)", x: "55%", y: "25%", size: 520, dur: 26 },
    { c1: "rgba(255,107,203,0.5)", c2: "rgba(255,214,10,0)", x: "20%", y: "65%", size: 560, dur: 30 }
  ].slice(0, count);
  return /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden", opacity } }, blobs.map((b, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", left: b.x, top: b.y, width: b.size, height: b.size, borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, " + b.c1 + " 0%, " + b.c2 + " 60%)", transform: "translate3d(0,0,0)", willChange: "transform" }, animate: { x: [0, 50, 0], y: [0, -40, 0] }, transition: { duration: b.dur, repeat: Infinity, ease: "easeInOut" } })));
}
function SparkleMark({ size = 64 }) {
  return /* @__PURE__ */ React.createElement(motion.svg, { width: size, height: size, viewBox: "0 0 100 100", xmlns: "http://www.w3.org/2000/svg", animate: { rotate: 360 }, transition: { duration: 16, repeat: Infinity, ease: "linear" } }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id: "byMarkG", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ React.createElement("stop", { offset: "0", stopColor: "#FF7F5E" }), /* @__PURE__ */ React.createElement("stop", { offset: "0.4", stopColor: "#F25D3D" }), /* @__PURE__ */ React.createElement("stop", { offset: "0.75", stopColor: "#F5B84A" }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: "#FFE4DA" }))), /* @__PURE__ */ React.createElement("path", { d: "M50 8 L56 44 L92 50 L56 56 L50 92 L44 56 L8 50 L44 44 Z", fill: "url(#byMarkG)", opacity: "0.92" }), /* @__PURE__ */ React.createElement("path", { d: "M50 18 L54 46 L82 50 L54 54 L50 82 L46 54 L18 50 L46 46 Z", fill: "#FFFFFF", opacity: "0.35" }), /* @__PURE__ */ React.createElement("circle", { cx: "50", cy: "50", r: "5", fill: "#FFFFFF" }));
}
function TeaCupLogo(props) {
  return /* @__PURE__ */ React.createElement(SparkleMark, { ...props });
}
function WordmarkLogo({ size = 56 }) {
  return /* @__PURE__ */ React.createElement(motion.h1, { className: "byalah-display-bold byalah-grad-text", style: { fontSize: size, margin: 0, lineHeight: 0.95, letterSpacing: "-0.03em" }, initial: { opacity: 0, y: 14, filter: "blur(12px)" }, animate: { opacity: 1, y: 0, filter: "blur(0px)" }, transition: { duration: 0.7, ease: easeOutExpo } }, "byalah");
}
const BAYALAH_LOGO_CACHE = { svg: null, pending: null };
function MotionConfettiPiece({ time, i, vh, count }) {
  const colors = ["#F25D3D", "#F5B84A", "#E89BA8", "#8EC8B8", "#7B3F6B", "#FF7F5E", "#FFA58A", "#FFD4C2"];
  const color = colors[i % colors.length];
  const baseLeft = i * 7.3 % 100;
  const dur = 5e3 + i % 5 * 700;
  const delay = i % 9 * 600;
  const swayAmp = i % 2 === 0 ? 18 : -18;
  const totalRot = 360 + i % 5 * 180;
  const size = 6 + i % 4 * 2;
  const height = 10 + i % 3 * 4;
  const progress = useTransform(time, (t2) => {
    const adjusted = ((t2 - delay) % dur + dur) % dur;
    return adjusted / dur;
  });
  const y = useTransform(progress, [0, 1], [-30, vh + 30]);
  const rotate = useTransform(progress, [0, 1], [0, totalRot]);
  const x = useTransform(progress, (p) => Math.sin(p * Math.PI * 2) * swayAmp);
  const opacity = useTransform(progress, [0, 0.05, 0.85, 1], [0, 0.85, 0.85, 0]);
  return /* @__PURE__ */ React.createElement(motion.div, { style: { position: "absolute", top: 0, left: baseLeft + "%", width: size, height, borderRadius: 2, background: color, y, x, rotate, opacity, willChange: "transform" } });
}
function MotionConfetti({ count = 36, vh }) {
  const reduce = useReducedMotion();
  const time = useTime();
  const [viewportH, setViewportH] = React.useState(vh || (typeof window !== "undefined" ? window.innerHeight : 800));
  React.useEffect(() => {
    if (vh) return;
    const onResize = () => setViewportH(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [vh]);
  if (reduce) return null;
  return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" } }, Array.from({ length: count }).map((_, i) => /* @__PURE__ */ React.createElement(MotionConfettiPiece, { key: i, time, i, vh: viewportH, count })));
}
const T = {
  en: {
    // Common
    "common.loading": "Loading…",
    "common.publish": "Publish",
    "common.saving": "Saving…",
    "common.cancel": "Cancel",
    "common.back": "Back",
    "common.send": "Send",
    "common.send_code": "Send code",
    "common.public": "Public",
    "common.private": "Private",
    "common.open": "Open →",
    "common.collapse": "Collapse",
    "common.published": "Published!",
    "common.invitation_ready": "Your invite is live ✨",
    // Auth
    "auth.welcome_back": "Welcome back",
    "auth.join_party": "Join the party",
    "auth.tag_signup": "We will text you a code to confirm.",
    "auth.tag_signin": "We will text a code to sign you in.",
    "auth.phone": "Phone number",
    "auth.country": "Country",
    "auth.have_account": "Already on byalah?",
    "auth.sign_in": "Sign in",
    "auth.new_here": "New here?",
    "auth.create_account": "Create an account",
    "auth.enter_code": "Enter the code",
    "auth.sent_to": "Sent to",
    "auth.test_mode": "Test mode: any 4 digits will work",
    "auth.verifying": "Verifying…",
    "auth.didnt_get": "Didn't get the code?",
    "auth.resend": "Resend",
    "auth.sent": "Sent!",
    "auth.your_name": "Your name",
    "auth.reset_pw": "Reset your password",
    "auth.reset_help": "Enter your email and we'll send you a reset link.",
    "auth.check_inbox": "Check your inbox",
    "auth.send_reset": "Send reset link",
    "auth.back_signin": "Back to sign in",
    "auth.remembered": "Remembered it?",
    // Splash
    "splash.tagline": "where the party lives",
    "splash.cta": "Get started",
    // Home
    "home.hey": "Hey {name}",
    "home.subtitle": "It's a great day for a byalah.",
    "home.throw_one": "Throw one →",
    "home.next_up": "Next up",
    "home.empty_title": "No parties on your list yet.",
    "home.empty_sub": "Host or RSVP to get started.",
    "home.throw_byalah": "Throw a byalah",
    "home.role.host": "Host",
    "home.role.going": "Going",
    "home.role.maybe": "Maybe",
    "home.role.invited": "Invited",
    // Create
    "create.untitled": "Untitled gathering",
    "create.honored_names": "Honored names",
    "create.invitation_text": "Invitation text",
    "create.tap_for_ai": "Tap ✨ to let AI suggest invitation text",
    "create.suggest_text": "✨ Suggest text",
    "create.generate": "🖼 Generate",
    "create.from_ref": "📷 From ref",
    "create.ai_remaining": "{n} AI requests left today",
    "create.add_more": "Add more",
    "create.notes_en": "Notes for guests",
    "create.when": "When",
    "create.where": "Where",
    "create.add_a_place": "Add a place",
    "create.city": "City",
    "create.capacity": "Capacity",
    "create.unlimited": "Unlimited",
    "create.cost": "Cost per person",
    "create.free": "Free",
    "create.rsvp_deadline": "RSVP deadline",
    "create.theme_label": "Pick a theme (background tint)",
    "create.effect_label": "Pick an effect",
    "create.settings_label": "Event settings",
    "create.make_public": "Make it public",
    "create.make_public_sub": "Show in Explore feed",
    "create.guest_approval": "Guest approval",
    "create.guest_approval_sub": "Review RSVPs before confirming",
    "create.coming_soon": "Coming soon",
    "create.bar.theme": "Theme",
    "create.bar.effects": "Effects",
    "create.bar.settings": "Settings",
    "create.choose_option": "Choose an option",
    "create.addon.link": "Link",
    "create.addon.playlist": "Playlist",
    "create.addon.dress_code": "Dress code",
    "create.addon.address": "Full address",
    "create.addon.registry": "Registry",
    "create.addon.food": "Menu",
    "create.addon.parking": "Parking",
    "create.addon.accommodations": "Stay",
    // Templates (event types)
    "tpl.engagement": "Engagement",
    "tpl.dinner": "Dinner",
    "tpl.birthday_girl": "Girl's birthday",
    "tpl.birthday_boy": "Boy's birthday",
    "tpl.graduation": "Graduation",
    "tpl.baby": "New baby",
    "tpl.aqeeqah": "Aqeeqah",
    "tpl.iftar": "Ramadan iftar",
    "tpl.memorial": "Memorial",
    "tpl.general": "Party",
    // Settings
    "settings.title": "Settings",
    "settings.account": "Account",
    "settings.notifications": "Notifications",
    "settings.notifications_sub": "Reminders & updates",
    "settings.calendar_sync": "Calendar sync",
    "settings.calendar_sync_sub": "Apple / Google Calendar",
    "settings.accessibility": "Accessibility",
    "settings.accessibility_sub": "Text size, reduced motion",
    "settings.app_icon": "App icon",
    "settings.app_icon_sub": "Choose your tea cup",
    "settings.help": "Help center",
    "settings.feedback": "Send feedback",
    "settings.about": "About byalah",
    "settings.signout": "Sign out",
    "settings.language": "Language",
    "settings.language_sub": "App display language",
    "settings.tagline": "byalah · where the party lives",
    // Profile
    "profile.party_started": "Let's get the party started",
    "profile.party_sub": "Your gatherings, RSVPs, and cards will show up right here.",
    // Event detail
    "event.you_invited": "You're invited",
    "event.hosted_by": "Hosted by",
    "event.the_vibe": "The vibe",
    "event.location": "Location",
    "event.details": "Details",
    "event.guest_list": "Guest list",
    "event.activity": "Activity",
    "event.comments": "Comments",
    "event.add_comment": "Add a comment…",
    "event.first_to_say": "Be the first to say something ✨",
    "event.going": "Going",
    "event.maybe": "Maybe",
    "event.cant_go": "Can't go",
    "event.view_all": "View all guests",
    "event.hide": "Hide guest list",
    "event.host": "Host",
    "event.cohost": "Co-host",
    "event.you_going": "You're going?"
  },
  ar: {
    "common.loading": "جارٍ…",
    "common.publish": "نشر",
    "common.saving": "جارٍ الحفظ…",
    "common.cancel": "إلغاء",
    "common.back": "رجوع",
    "common.send": "إرسال",
    "common.send_code": "أرسل الرمز",
    "common.public": "عام",
    "common.private": "خاص",
    "common.open": "فتح →",
    "common.collapse": "طو",
    "common.published": "تم النشر!",
    "common.invitation_ready": "دعوتك جاهزة ✨",
    "auth.welcome_back": "أهلاً بعودتك",
    "auth.join_party": "انضم للحفل",
    "auth.tag_signup": "سنرسل لك رمزاً للتأكيد.",
    "auth.tag_signin": "سنرسل لك رمزاً لتسجيل الدخول.",
    "auth.phone": "رقم الجوال",
    "auth.country": "الدولة",
    "auth.have_account": "لديك حساب في بيالة؟",
    "auth.sign_in": "تسجيل الدخول",
    "auth.new_here": "جديد هنا؟",
    "auth.create_account": "أنشئ حساباً",
    "auth.enter_code": "أدخل الرمز",
    "auth.sent_to": "أُرسل إلى",
    "auth.test_mode": "وضع اختبار: أي 4 أرقام تعمل",
    "auth.verifying": "جارٍ التحقق…",
    "auth.didnt_get": "لم يصلك الرمز؟",
    "auth.resend": "أعد الإرسال",
    "auth.sent": "تم الإرسال!",
    "auth.your_name": "اسمك",
    "auth.reset_pw": "إعادة تعيين كلمة المرور",
    "auth.reset_help": "أدخل بريدك وسنرسل لك رابط إعادة التعيين.",
    "auth.check_inbox": "تحقّق من بريدك",
    "auth.send_reset": "أرسل الرابط",
    "auth.back_signin": "عودة لتسجيل الدخول",
    "auth.remembered": "تذكرتها؟",
    "splash.tagline": "حيث تعيش الحفلة",
    "splash.cta": "ابدأ",
    "home.hey": "أهلاً {name}",
    "home.subtitle": "يوم جميل لبيالة.",
    "home.throw_one": "أقم دعوة →",
    "home.next_up": "القادم",
    "home.empty_title": "لا توجد دعوات بعد.",
    "home.empty_sub": "أقم دعوة أو أجب على دعوة.",
    "home.throw_byalah": "أقم بيالة",
    "home.role.host": "مضيف",
    "home.role.going": "سأحضر",
    "home.role.maybe": "ربّما",
    "home.role.invited": "مدعو",
    "create.untitled": "دعوة جديدة",
    "create.honored_names": "الأسماء المُكرّمة",
    "create.invitation_text": "نص الدعوة",
    "create.tap_for_ai": "اضغط ✨ ليقترح الذكاء نص الدعوة",
    "create.suggest_text": "✨ اقترح نص",
    "create.generate": "🖼 ولّد",
    "create.from_ref": "📷 من صورة",
    "create.ai_remaining": "متبقّي {n} طلب ذكاء اليوم",
    "create.add_more": "أضف المزيد",
    "create.notes_en": "ملاحظات للضيوف",
    "create.when": "متى",
    "create.where": "أين",
    "create.add_a_place": "أضف مكاناً",
    "create.city": "المدينة",
    "create.capacity": "عدد المدعوين",
    "create.unlimited": "غير محدد",
    "create.cost": "التكلفة للفرد",
    "create.free": "مجاني",
    "create.rsvp_deadline": "آخر موعد للرد",
    "create.theme_label": "اختر لون الخلفية",
    "create.effect_label": "اختر تأثيراً",
    "create.settings_label": "إعدادات الدعوة",
    "create.make_public": "اجعلها عامة",
    "create.make_public_sub": "تظهر في القائمة العامة",
    "create.guest_approval": "موافقة الضيوف",
    "create.guest_approval_sub": "مراجعة الردود قبل التأكيد",
    "create.coming_soon": "قريباً",
    "create.bar.theme": "خلفية",
    "create.bar.effects": "تأثيرات",
    "create.bar.settings": "إعدادات",
    "create.choose_option": "اختر صيغة",
    "create.addon.link": "رابط",
    "create.addon.playlist": "قائمة أغاني",
    "create.addon.dress_code": "الزي",
    "create.addon.address": "العنوان الكامل",
    "create.addon.registry": "قائمة هدايا",
    "create.addon.food": "القائمة",
    "create.addon.parking": "مواقف",
    "create.addon.accommodations": "إقامة",
    "tpl.engagement": "خطوبة",
    "tpl.dinner": "دعوة عشاء",
    "tpl.birthday_girl": "ميلاد بنت",
    "tpl.birthday_boy": "ميلاد ولد",
    "tpl.graduation": "تخرّج",
    "tpl.baby": "مولود",
    "tpl.aqeeqah": "عقيقة",
    "tpl.iftar": "إفطار",
    "tpl.memorial": "عزاء",
    "tpl.general": "دعوة",
    "settings.title": "الإعدادات",
    "settings.account": "الحساب",
    "settings.notifications": "الإشعارات",
    "settings.notifications_sub": "التذكيرات والتحديثات",
    "settings.calendar_sync": "مزامنة التقويم",
    "settings.calendar_sync_sub": "أبل / جوجل كالندر",
    "settings.accessibility": "إمكانية الوصول",
    "settings.accessibility_sub": "حجم الخط، الحركة المخففة",
    "settings.app_icon": "أيقونة التطبيق",
    "settings.app_icon_sub": "اختر أيقونتك",
    "settings.help": "مركز المساعدة",
    "settings.feedback": "أرسل ملاحظات",
    "settings.about": "عن بيالة",
    "settings.signout": "تسجيل الخروج",
    "settings.language": "اللغة",
    "settings.language_sub": "لغة عرض التطبيق",
    "settings.tagline": "بيالة · حيث تعيش الحفلة",
    "profile.party_started": "لنبدأ الحفلة",
    "profile.party_sub": "دعواتك وردودك ستظهر هنا.",
    "event.you_invited": "أنت مدعو",
    "event.hosted_by": "يستضيفها",
    "event.the_vibe": "الأجواء",
    "event.location": "الموقع",
    "event.details": "التفاصيل",
    "event.guest_list": "قائمة الضيوف",
    "event.activity": "النشاط",
    "event.comments": "التعليقات",
    "event.add_comment": "أضف تعليقاً…",
    "event.first_to_say": "كن أول من يعلّق ✨",
    "event.going": "سأحضر",
    "event.maybe": "ربّما",
    "event.cant_go": "لا أستطيع",
    "event.view_all": "عرض الكل",
    "event.hide": "إخفاء القائمة",
    "event.host": "مضيف",
    "event.cohost": "مضيف مشارك",
    "event.you_going": "ستحضر؟"
  }
};
function t(lang, key, vars) {
  const dict = T[lang] || T.en;
  let s = dict[key];
  if (s === void 0) s = T.en[key];
  if (s === void 0) s = key;
  if (vars) Object.keys(vars).forEach((k) => {
    s = s.replace("{" + k + "}", vars[k]);
  });
  return s;
}
function useLang(globalState, setGlobalState) {
  const lang = globalState && globalState.lang || "ar";
  React.useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      if (document.body) document.body.classList.toggle("rtl", lang === "ar");
    }
  }, [lang]);
  const set = (next) => {
    if (typeof window !== "undefined" && window.localStorage) window.localStorage.setItem("byalah_lang", next);
    setGlobalState((prev) => ({ ...prev, lang: next }));
  };
  return [lang, set];
}
function LangToggle({ lang, onChange }) {
  return /* @__PURE__ */ React.createElement("div", { className: "byalah-segment", style: { background: "var(--cream-200)" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "byalah-segment-btn" + (lang === "en" ? " active" : ""), onClick: () => onChange("en") }, "EN"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "byalah-segment-btn" + (lang === "ar" ? " active" : ""), onClick: () => onChange("ar") }, "عربي"));
}
function BayalahLogo({ size = 60, url }) {
  const src = url || ASSET + "logo.svg";
  const [svg, setSvg] = React.useState(BAYALAH_LOGO_CACHE.svg);
  React.useEffect(() => {
    if (BAYALAH_LOGO_CACHE.svg) {
      setSvg(BAYALAH_LOGO_CACHE.svg);
      return;
    }
    if (!BAYALAH_LOGO_CACHE.pending) {
      BAYALAH_LOGO_CACHE.pending = fetch(src).then((r) => r.text()).then((t2) => {
        const cleaned = t2.replace(/<svg([^>]*?)\s+width="[^"]*"/, "<svg$1").replace(/<svg([^>]*?)\s+height="[^"]*"/, "<svg$1");
        BAYALAH_LOGO_CACHE.svg = cleaned;
        return cleaned;
      }).catch(() => null);
    }
    let cancelled = false;
    BAYALAH_LOGO_CACHE.pending.then((t2) => {
      if (!cancelled && t2) setSvg(t2);
    });
    return () => {
      cancelled = true;
    };
  }, [src]);
  return /* @__PURE__ */ React.createElement("div", { className: "bayalah-logo", style: { width: size, height: "auto", minHeight: size * 322 / 309 }, dangerouslySetInnerHTML: svg ? { __html: svg } : void 0 });
}
function IconHome(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M3 10.5L12 3l9 7.5V20a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2z" }));
}
function IconCalendar(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "5", width: "18", height: "16", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M3 10h18M8 3v4M16 3v4" }));
}
function IconCompass(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "M16 8l-2 6-6 2 2-6z" }));
}
function IconUser(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "8", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" }));
}
function IconChat(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }), /* @__PURE__ */ React.createElement("path", { d: "M3 7l9 6 9-6" }));
}
function IconSend(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M22 2L11 13" }), /* @__PURE__ */ React.createElement("path", { d: "M22 2l-7 20-4-9-9-4z" }));
}
function IconBack(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M19 12H5M12 19l-7-7 7-7" }));
}
function IconPlus(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.8", strokeLinecap: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v14M5 12h14" }));
}
function IconBell(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" }), /* @__PURE__ */ React.createElement("path", { d: "M10.3 21a1.94 1.94 0 0 0 3.4 0" }));
}
function IconSearch(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "11", cy: "11", r: "8" }), /* @__PURE__ */ React.createElement("path", { d: "M21 21l-4.35-4.35" }));
}
function IconMap(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "10", r: "3" }));
}
function IconClock(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "10" }), /* @__PURE__ */ React.createElement("path", { d: "M12 6v6l4 2" }));
}
function IconShare(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" }), /* @__PURE__ */ React.createElement("path", { d: "M16 6l-4-4-4 4" }), /* @__PURE__ */ React.createElement("path", { d: "M12 2v13" }));
}
function IconGear(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" }));
}
function IconChevronLeft(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M15 18l-6-6 6-6" }));
}
function IconX(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M18 6L6 18M6 6l12 12" }));
}
function IconSparkle(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "currentColor", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z" }));
}
function IconMusic(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M9 18V5l12-2v13" }), /* @__PURE__ */ React.createElement("circle", { cx: "6", cy: "18", r: "3" }), /* @__PURE__ */ React.createElement("circle", { cx: "18", cy: "16", r: "3" }));
}
function IconLink(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }), /* @__PURE__ */ React.createElement("path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }));
}
function IconCash(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "1", x2: "12", y2: "23" }), /* @__PURE__ */ React.createElement("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }));
}
function IconUsers(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" }), /* @__PURE__ */ React.createElement("circle", { cx: "9", cy: "7", r: "4" }), /* @__PURE__ */ React.createElement("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" }), /* @__PURE__ */ React.createElement("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }));
}
function IconTshirt(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }));
}
function IconHourglass(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("path", { d: "M6 2h12M6 22h12M7 2v7l5 3 5-3V2M7 22v-7l5-3 5 3v7" }));
}
function IconGift(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("polyline", { points: "20 12 20 22 4 22 4 12" }), /* @__PURE__ */ React.createElement("rect", { x: "2", y: "7", width: "20", height: "5" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "22", x2: "12", y2: "7" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" }));
}
function IconPalette(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "13.5", cy: "6.5", r: "1.5" }), /* @__PURE__ */ React.createElement("circle", { cx: "17.5", cy: "10.5", r: "1.5" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.5", cy: "7.5", r: "1.5" }), /* @__PURE__ */ React.createElement("circle", { cx: "6.5", cy: "12.5", r: "1.5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 2A10 10 0 0 0 2 12c0 5.5 4.5 10 10 10 2 0 2-1 2-2 0-1-1-1-1-2s1-2 2-2 3 0 3-4a10 10 0 0 0-6-10z" }));
}
function IconWand(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("line", { x1: "19", y1: "4", x2: "5", y2: "18" }), /* @__PURE__ */ React.createElement("path", { d: "M13 2v4M20 9h4M2 15h4M11 22v-4" }));
}
function IconGrid(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "3", width: "8", height: "8", rx: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "3", width: "8", height: "8", rx: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "3", y: "13", width: "8", height: "8", rx: "1.5" }), /* @__PURE__ */ React.createElement("rect", { x: "13", y: "13", width: "8", height: "8", rx: "1.5" }));
}
function IconList(props) {
  return /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, /* @__PURE__ */ React.createElement("line", { x1: "8", y1: "6", x2: "21", y2: "6" }), /* @__PURE__ */ React.createElement("line", { x1: "8", y1: "12", x2: "21", y2: "12" }), /* @__PURE__ */ React.createElement("line", { x1: "8", y1: "18", x2: "21", y2: "18" }), /* @__PURE__ */ React.createElement("circle", { cx: "4", cy: "6", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "4", cy: "12", r: "1" }), /* @__PURE__ */ React.createElement("circle", { cx: "4", cy: "18", r: "1" }));
}
function Button({ children, onClick, variant = "primary", disabled, type = "button", className = "" }) {
  const cls = variant === "primary" ? "byalah-btn byalah-btn-primary" : variant === "ghost" ? "byalah-btn byalah-btn-ghost" : variant === "danger" ? "byalah-btn byalah-btn-danger" : "byalah-btn byalah-btn-secondary";
  return /* @__PURE__ */ React.createElement(motion.button, { type, className: cls + " " + className, onClick, disabled, whileHover: { y: -2, scale: 1.02 }, whileTap: { scale: 0.95 }, transition: springBouncy }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 8 } }, children));
}
function TextInput({ label, type = "text", value, onChange, placeholder, autoComplete, autoFocus }) {
  return /* @__PURE__ */ React.createElement(motion.div, { style: { marginBottom: 16 }, initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.4, ease: easeOutExpo } }, label && /* @__PURE__ */ React.createElement("label", { className: "byalah-label" }, label), /* @__PURE__ */ React.createElement(motion.input, { className: "byalah-input", type, value: value || "", onChange: (e) => onChange(e.target.value), placeholder, autoComplete, autoFocus, whileFocus: { scale: 1.01 }, transition: springSnap }));
}
function nav(path) {
  window.location.hash = "#" + path;
}
function toEnglishDigits(str) {
  if (!str) return str;
  return String(str).replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (d) => {
    const code = d.charCodeAt(0);
    if (code >= 1632 && code <= 1641) return String(code - 1632);
    if (code >= 1776 && code <= 1785) return String(code - 1776);
    return d;
  });
}
function Particles({ count = 18 }) {
  const colors = ["p-m", "p-p", "p-c", "p-v", "p-g"];
  const items = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({ id: i, top: Math.random() * 100, left: Math.random() * 100, size: 3 + Math.random() * 6, delay: Math.random() * 5, dur: 6 + Math.random() * 6, color: colors[i % colors.length] });
    }
    return arr;
  }, [count]);
  return /* @__PURE__ */ React.createElement("div", { className: "byalah-particles" }, items.map((p) => /* @__PURE__ */ React.createElement(motion.div, { key: p.id, className: "byalah-particle " + p.color, style: { top: p.top + "%", left: p.left + "%", width: p.size, height: p.size }, animate: { y: [0, -30, 0], x: [0, 12, 0], opacity: [0.4, 1, 0.4] }, transition: { duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" } })));
}
function Burst({ show, count = 24, colors = ["#F25D3D", "#F5B84A", "#E89BA8", "#8EC8B8", "#7B3F6B", "#FF7F5E"] }) {
  return /* @__PURE__ */ React.createElement(AnimatePresence, null, show && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", display: "flex", alignItems: "center", justifyContent: "center" } }, Array.from({ length: count }).map((_, i) => {
    const angle = i / count * Math.PI * 2;
    const dist = 80 + i % 3 * 30;
    return /* @__PURE__ */ React.createElement(motion.div, { key: i, initial: { x: 0, y: 0, scale: 0, opacity: 1 }, animate: { x: Math.cos(angle) * dist, y: Math.sin(angle) * dist, scale: [0, 1.2, 0], opacity: [1, 1, 0] }, exit: { opacity: 0 }, transition: { duration: 0.9 + i % 4 * 0.15, ease: easeOutExpo }, style: { position: "absolute", width: 10, height: 10, borderRadius: "50%", background: colors[i % colors.length], boxShadow: "0 0 14px " + colors[i % colors.length] } });
  })));
}
function SuccessCheck({ show }) {
  return /* @__PURE__ */ React.createElement(AnimatePresence, null, show && /* @__PURE__ */ React.createElement(motion.div, { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, exit: { scale: 0, opacity: 0 }, transition: springBouncy, style: { width: 84, height: 84, borderRadius: "50%", background: "var(--coral-500)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--sh-pop)" } }, /* @__PURE__ */ React.createElement(motion.svg, { width: "44", height: "44", viewBox: "0 0 24 24", fill: "none", stroke: "#FFF", strokeWidth: "3.5", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement(motion.path, { d: "M5 13l4 4L19 7", initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.45, ease: easeOutExpo, delay: 0.1 } }))));
}
function FlyUpEmoji({ show, emoji = "🎉" }) {
  return /* @__PURE__ */ React.createElement(AnimatePresence, null, show && /* @__PURE__ */ React.createElement(React.Fragment, null, Array.from({ length: 8 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, initial: { x: (i - 4) * 8, y: 0, opacity: 1, scale: 0.6 }, animate: { x: (i - 4) * 28 + (Math.random() * 20 - 10), y: -180 - i % 3 * 30, opacity: [1, 1, 0], scale: [0.6, 1.3, 0.8] }, transition: { duration: 1.4 + i % 3 * 0.2, ease: "easeOut" }, style: { position: "absolute", fontSize: 28 + i % 3 * 6, pointerEvents: "none", zIndex: 100 } }, emoji))));
}
function Confetti({ count = 24 }) {
  const colors = ["#F25D3D", "#F5B84A", "#E89BA8", "#8EC8B8", "#7B3F6B", "#FF7F5E", "#FFA58A"];
  const items = React.useMemo(() => {
    const arr = [];
    for (let i = 0; i < count; i++) {
      arr.push({ id: i, left: Math.random() * 100, size: 6 + Math.random() * 6, height: 10 + Math.random() * 8, delay: Math.random() * 1.5, dur: 2.5 + Math.random() * 2, color: colors[i % colors.length], endRot: 360 + Math.random() * 540 });
    }
    return arr;
  }, [count]);
  return /* @__PURE__ */ React.createElement("div", { className: "byalah-particles" }, items.map((c) => /* @__PURE__ */ React.createElement(motion.div, { key: c.id, style: { position: "absolute", top: -20, left: c.left + "%", width: c.size, height: c.height, borderRadius: 2, background: c.color }, initial: { y: -20, rotate: 0, opacity: 1 }, animate: { y: "110vh", rotate: c.endRot, opacity: 0 }, transition: { duration: c.dur, delay: c.delay, ease: "easeIn" } })));
}
function BottomSheet({ open, onClose, title, children }) {
  return /* @__PURE__ */ React.createElement(AnimatePresence, null, open && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-sheet-backdrop", initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 }, onClick: onClose }), /* @__PURE__ */ React.createElement(
    motion.div,
    {
      className: "byalah-sheet",
      initial: { y: "100%" },
      animate: { y: 0 },
      exit: { y: "100%" },
      transition: { type: "spring", stiffness: 320, damping: 32 }
    },
    /* @__PURE__ */ React.createElement(
      motion.div,
      {
        drag: "y",
        dragConstraints: { top: 0, bottom: 0 },
        dragElastic: { top: 0, bottom: 0.5 },
        onDragEnd: (e, info) => {
          if (info.offset.y > 100 || info.velocity.y > 500) onClose();
        },
        style: { padding: "14px 0 6px", cursor: "grab", touchAction: "none", flexShrink: 0 }
      },
      /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-handle", style: { margin: "0 auto", width: 48, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.3)" } })
    ),
    title && /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-title", style: { flexShrink: 0 } }, title),
    /* @__PURE__ */ React.createElement("div", { style: { paddingBottom: 12 } }, children)
  )));
}
function SearchSheet({ open, onClose, events }) {
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef(null);
  React.useEffect(() => {
    if (!open) setQuery("");
    else setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 240);
  }, [open]);
  const q = query.trim().toLowerCase();
  const allEvents = events || [];
  const results = q ? allEvents.filter((e) => ((e.name || "") + " " + (e.location || "") + " " + (e.city || "") + " " + (e.host_name || "")).toLowerCase().indexOf(q) !== -1).slice(0, 40) : allEvents.slice(0, 40);
  const fmt = (s) => {
    if (!s) return "TBD";
    const d = new Date(s.replace(" ", "T"));
    if (isNaN(d.getTime())) return s;
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return days[d.getDay()] + " " + d.getHours() + ":" + d.getMinutes().toString().padStart(2, "0");
  };
  return /* @__PURE__ */ React.createElement(AnimatePresence, null, open && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.25 }, style: { position: "fixed", inset: 0, background: "rgba(10,1,24,0.97)", backdropFilter: "blur(24px)", zIndex: 200, display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { y: -40, opacity: 0 }, animate: { y: 0, opacity: 1 }, exit: { y: -40, opacity: 0 }, transition: { type: "spring", stiffness: 300, damping: 28, delay: 0.05 }, style: { padding: "calc(env(safe-area-inset-top, 0px) + 18px) 18px 14px", display: "flex", alignItems: "center", gap: 10, flexShrink: 0, borderBottom: "1px solid rgba(255,255,255,0.06)" } }, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.88 }, onClick: onClose, style: { width: 44, height: 44, borderRadius: 22, padding: 0, background: "rgba(58,31,92,0.7)", border: "1px solid var(--byalah-border)", color: "#FFF", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(IconX, null)), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", color: "#8A6A5F", display: "flex", zIndex: 1 } }, /* @__PURE__ */ React.createElement(IconSearch, null)), /* @__PURE__ */ React.createElement("input", { ref: inputRef, type: "text", value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Parties, hosts, places...", className: "byalah-input", style: { paddingLeft: 46, height: 48 } }))), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", WebkitOverflowScrolling: "touch", padding: "14px 12px calc(env(safe-area-inset-bottom, 0px) + 20px)" } }, /* @__PURE__ */ React.createElement(AnimatePresence, { mode: "wait" }, /* @__PURE__ */ React.createElement(motion.div, { key: q || "all", initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.2 } }, results.length === 0 && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", color: "#8A6A5F", fontSize: 14, padding: "50px 0" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 42, marginBottom: 10 } }, "🔎"), /* @__PURE__ */ React.createElement("div", null, query ? "No matches for “" + query + "”" : "Start typing to search")), /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.02 }, results.map((ev) => /* @__PURE__ */ React.createElement(StaggerItem, { key: ev.id, className: "byalah-row-card", style: { margin: "0 8px 10px" }, onClick: () => {
    onClose();
    setTimeout(() => nav("/event/" + ev.id), 180);
  } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-row-cover" }, /* @__PURE__ */ React.createElement(CoverImage, { eventId: ev.id, theme: ev.theme, height: 68, radius: 14 })), /* @__PURE__ */ React.createElement("div", { className: "byalah-row-body" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-row-title" }, (ev.name || "").replace("[mock] ", "")), /* @__PURE__ */ React.createElement("div", { className: "byalah-row-meta" }, /* @__PURE__ */ React.createElement(IconClock, null), " ", fmt(ev.start), " · ", ev.city_emoji, " ", ev.city || ev.location), /* @__PURE__ */ React.createElement("div", { className: "byalah-row-sub" }, "hosted by ", ev.host_name))))))))));
}
function CityPickerSheet({ open, onClose, cities, selected, onSelect }) {
  const rows = [
    { key: "all", name: "All cities", name_ar: "every byalah, everywhere", emoji: null, isAll: true },
    ...(cities || []).map((c) => ({ key: c.id, name: c.name, name_ar: c.name_ar, emoji: c.emoji, isAll: false }))
  ];
  return /* @__PURE__ */ React.createElement(BottomSheet, { open, onClose, title: "Choose a city" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column" } }, rows.map((r, idx) => {
    const isSelected = r.isAll ? selected === "all" : selected === r.name;
    return /* @__PURE__ */ React.createElement(
      motion.div,
      {
        key: r.key,
        className: "byalah-sheet-row" + (isSelected ? " active" : ""),
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: idx * 0.04, type: "spring", stiffness: 260, damping: 24 },
        whileTap: { scale: 0.97 },
        onClick: () => {
          onSelect(r.isAll ? "all" : r.name);
          onClose();
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-emoji" }, r.isAll ? /* @__PURE__ */ React.createElement(IconSparkle, null) : r.emoji),
      /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", null, r.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-ar", dir: r.isAll ? "ltr" : "rtl" }, r.name_ar)),
      isSelected && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--coral-500)", fontSize: 18 } }, "✓")
    );
  })));
}
function CoverImage({ eventId, theme, coverUrl, height = 180, radius = 18, children, style }) {
  const [loaded, setLoaded] = React.useState(false);
  const bgClass = "byalah-cover byalah-theme-" + (theme || "warm_sky");
  const src = coverUrl || (eventId ? coverUrlFor(eventId) : null);
  return /* @__PURE__ */ React.createElement("div", { className: bgClass, style: { width: "100%", height, borderRadius: radius, position: "relative", ...style || {} } }, src && /* @__PURE__ */ React.createElement(motion.img, { className: "byalah-cover-img", src, alt: "", loading: "lazy", initial: { opacity: 0, scale: 1.1 }, animate: { opacity: loaded ? 1 : 0, scale: loaded ? 1 : 1.1 }, transition: { duration: 0.6, ease: easeOutExpo }, onLoad: () => setLoaded(true), onError: (e) => {
    e.target.style.display = "none";
  } }), /* @__PURE__ */ React.createElement("div", { className: "byalah-cover-gradient" }), children && /* @__PURE__ */ React.createElement("div", { className: "byalah-cover-content" }, children));
}
function TabBar({ active }) {
  const tabs = [
    { key: "home", icon: IconHome, path: "/home" },
    { key: "create", icon: IconPlus, path: "/create", plus: true },
    { key: "messages", icon: IconChat, path: "/messages" }
  ];
  const [shake, setShake] = React.useState(false);
  React.useEffect(() => {
    const t2 = setTimeout(() => setShake(true), 2e3);
    return () => clearTimeout(t2);
  }, []);
  const navRef = React.useRef(null);
  const tabRefs = React.useRef({});
  const [underlinePos, setUnderlinePos] = React.useState(null);
  React.useLayoutEffect(() => {
    const measure = () => {
      const activeTab = tabs.find((t3) => t3.key === active);
      if (!activeTab || activeTab.plus || !navRef.current || !tabRefs.current[active]) {
        setUnderlinePos(null);
        return;
      }
      const navRect = navRef.current.getBoundingClientRect();
      const btnRect = tabRefs.current[active].getBoundingClientRect();
      setUnderlinePos(btnRect.left - navRect.left + btnRect.width / 2);
    };
    measure();
    const t1 = setTimeout(measure, 60);
    const t2 = setTimeout(measure, 250);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("resize", measure);
    };
  }, [active]);
  return /* @__PURE__ */ React.createElement("nav", { ref: navRef, className: "byalah-tabbar", style: { position: "fixed", bottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)" } }, tabs.map((t2) => {
    const Ico = t2.icon;
    const isActive = active === t2.key;
    return /* @__PURE__ */ React.createElement(
      motion.button,
      {
        key: t2.key,
        ref: (el) => {
          if (el) tabRefs.current[t2.key] = el;
        },
        className: "byalah-tab" + (isActive ? " active" : "") + (t2.plus ? " byalah-tab-plus" : ""),
        onClick: () => nav(t2.path),
        whileTap: { scale: t2.plus ? 0.94 : 0.88 },
        whileHover: t2.plus ? { y: -2, scale: 1.04 } : { y: -3 },
        animate: t2.plus && shake ? { rotate: [0, -16, 16, -14, 14, -10, 10, -6, 6, 0], scale: [1, 1.1, 1.1, 1.08, 1.08, 1.06, 1.06, 1.03, 1.03, 1], x: [0, -4, 4, -3, 3, -2, 2, -1, 1, 0] } : { rotate: 0, scale: 1, x: 0 },
        transition: t2.plus && shake ? { duration: 1, ease: "easeInOut", onComplete: () => setShake(false) } : { type: "spring", stiffness: 320, damping: 24 }
      },
      /* @__PURE__ */ React.createElement(Ico, null)
    );
  }), underlinePos !== null && /* @__PURE__ */ React.createElement(
    motion.div,
    {
      initial: false,
      animate: { left: underlinePos - 13 },
      transition: { type: "spring", stiffness: 340, damping: 28 },
      style: {
        position: "absolute",
        bottom: 8,
        width: 26,
        height: 3,
        borderRadius: 2,
        background: "var(--coral-500)",
        boxShadow: "0 0 12px rgba(255,46,147,0.6)",
        pointerEvents: "none"
      }
    }
  ));
}
const PAGES = {};
PAGES.Splash = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState }) {
    const [lang, setLang] = useLang(globalState, setGlobalState);
    React.useEffect(() => {
      if (globalState.user) {
        window.location.hash = "#/home";
      }
    }, [globalState.user]);
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative", overflow: "hidden", height: "100dvh", minHeight: "100dvh" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4 } }, /* @__PURE__ */ React.createElement(BreathingVignette, { intensity: 0.3, speed: 9, innerColor: "rgba(245,184,74,0.18)" }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, zIndex: 1 } }, /* @__PURE__ */ React.createElement(MotionConfetti, { count: 42 })), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 3, height: "100dvh", display: "flex", flexDirection: "column", paddingTop: "env(safe-area-inset-top, 0px)" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -8 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.9, duration: 0.45 }, style: { display: "flex", justifyContent: "center", paddingTop: 14 } }, /* @__PURE__ */ React.createElement(LangToggle, { lang, onChange: setLang })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 24px", gap: 14 } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 24, scale: 0.92 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { delay: 0.15, duration: 0.7, ease: easeOutExpo }, style: { flexShrink: 0, filter: "drop-shadow(0 12px 32px rgba(242,93,61,0.18)) drop-shadow(0 4px 14px rgba(123,63,107,0.12))" } }, /* @__PURE__ */ React.createElement(BayalahLogo, { size: 280, url: globalState.logoSvgUrl })), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.55, duration: 0.5 }, style: { marginTop: 4, color: "var(--ink-700)", fontSize: 16, fontWeight: 500, letterSpacing: 0.4, flexShrink: 0, fontFamily: "var(--f-display)", fontStyle: "italic" } }, t(lang, "splash.tagline")), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.8, duration: 0.5 }, style: { marginTop: 4, display: "flex", gap: 8, alignItems: "center", fontSize: 14, color: "var(--coral-700)", fontFamily: "'Tajawal', sans-serif", flexShrink: 0, fontWeight: 600 }, dir: "rtl" }, /* @__PURE__ */ React.createElement(motion.span, { animate: { scale: [1, 1.25, 1], rotate: [0, 180, 360] }, transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" }, style: { display: "inline-flex", color: "var(--accent-sun)" } }, /* @__PURE__ */ React.createElement(IconSparkle, null)), "اجمع أحبابك", /* @__PURE__ */ React.createElement(motion.span, { animate: { scale: [1, 1.25, 1], rotate: [0, -180, -360] }, transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 0.3 }, style: { display: "inline-flex", color: "var(--coral-500)" } }, /* @__PURE__ */ React.createElement(IconSparkle, null)))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { type: "spring", stiffness: 220, damping: 24, delay: 1 }, style: { padding: "12px 24px calc(env(safe-area-inset-bottom, 0px) + 18px)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Button, { onClick: () => nav("/signup") }, /* @__PURE__ */ React.createElement(IconSparkle, null), " ", t(lang, "splash.cta"), " ", /* @__PURE__ */ React.createElement(IconSparkle, null)), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", marginTop: 14, fontSize: 14, color: "var(--ink-700)" } }, t(lang, "auth.have_account"), " ", /* @__PURE__ */ React.createElement("a", { className: "byalah-link", onClick: () => nav("/signin") }, t(lang, "auth.sign_in"))))));
  }
  return Component;
}();
PAGES.SignUp = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [name, setName] = React.useState("");
    const [dial, setDial] = React.useState("+966");
    const [phone, setPhone] = React.useState("");
    const [error, setError] = React.useState(null);
    const [showDial, setShowDial] = React.useState(false);
    React.useEffect(() => {
      if (globalState.user) {
        window.location.hash = "#/home";
      }
    }, [globalState.user]);
    const dialCodes = [
      { code: "+966", flag: "SA", name: "Saudi Arabia" },
      { code: "+971", flag: "AE", name: "UAE" },
      { code: "+965", flag: "KW", name: "Kuwait" },
      { code: "+974", flag: "QA", name: "Qatar" },
      { code: "+973", flag: "BH", name: "Bahrain" },
      { code: "+968", flag: "OM", name: "Oman" },
      { code: "+20", flag: "EG", name: "Egypt" },
      { code: "+1", flag: "US", name: "USA" },
      { code: "+44", flag: "UK", name: "UK" }
    ];
    const submit = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setError(null);
      if (!name.trim()) {
        setError("Tell us your name.");
        return;
      }
      const normalizedPhone = toEnglishDigits(phone);
      if (!normalizedPhone.trim() || normalizedPhone.replace(/\D/g, "").length < 6) {
        setError("Enter a valid phone number.");
        return;
      }
      const fullPhone = dial + " " + normalizedPhone.trim();
      sessionStorage.setItem("byalah-otp-ctx", JSON.stringify({ phone: fullPhone, name: name.trim(), mode: "signup" }));
      window.location.hash = "#/otp";
    };
    const currentDial = dialCodes.find((d) => d.code === dial) || dialCodes[0];
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative", overflow: "hidden" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.35 } }, /* @__PURE__ */ React.createElement(motion.img, { src: "/web/image/x_byalah_event/1/x_cover_image", alt: "", style: { position: "absolute", inset: 0, width: "100%", height: 380, objectFit: "cover", zIndex: 0 }, initial: { opacity: 0, scale: 1.1 }, animate: { opacity: 0.4, scale: 1 }, transition: { duration: 1.2, ease: easeOutExpo } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: 380, background: "linear-gradient(180deg, rgba(255,251,247,0.40) 0%, rgba(255,251,247,0.95) 100%)", zIndex: 1 } }), /* @__PURE__ */ React.createElement(AnimatedWaves, { opacity: 0.85, heightPct: 65, speed: 1 }), /* @__PURE__ */ React.createElement(Particles, { count: 12 }), /* @__PURE__ */ React.createElement("form", { onSubmit: submit, style: { position: "relative", zIndex: 3, padding: 24, minHeight: "100vh", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, alignSelf: "flex-start" }, onClick: () => history.back(), whileTap: { scale: 0.9 }, whileHover: { x: -3 }, transition: springSnap }, /* @__PURE__ */ React.createElement(IconChevronLeft, null)), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.15, ...springGentle }, style: { marginTop: 34, marginBottom: 30, display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ React.createElement(BayalahLogo, { size: 200, url: globalState.logoSvgUrl }), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold byalah-grad-text", style: { fontSize: 36, margin: "14px 0 0", lineHeight: 0.95 } }, t(lang, "auth.join_party")), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: "10px 0 0" } }, t(lang, "auth.tag_signup"))), /* @__PURE__ */ React.createElement(AnimatePresence, null, error && /* @__PURE__ */ React.createElement(motion.div, { key: "err", initial: { opacity: 0, y: -10, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -10 }, className: "byalah-error" }, error)), /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.25 }, /* @__PURE__ */ React.createElement(StaggerItem, { tap: false }, /* @__PURE__ */ React.createElement(TextInput, { label: t(lang, "auth.your_name"), value: name, onChange: setName, placeholder: "Mohammed", autoFocus: true })), /* @__PURE__ */ React.createElement(StaggerItem, { tap: false }, /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ React.createElement("label", { className: "byalah-label" }, t(lang, "auth.phone")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10 }, dir: "ltr" }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", whileTap: { scale: 0.94 }, onClick: () => setShowDial(true), style: { height: 52, padding: "0 14px", borderRadius: 18, background: "#FFFFFF", border: "1.5px solid var(--ink-100)", color: "var(--ink-900)", fontSize: 15, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "inherit", boxShadow: "var(--sh-sm)" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, fontWeight: 700, background: "var(--coral-100)", color: "var(--coral-700)", padding: "3px 6px", borderRadius: 5 } }, currentDial.flag), dial, /* @__PURE__ */ React.createElement("span", { style: { color: "#8A6A5F", fontSize: 10 } }, "▾")), /* @__PURE__ */ React.createElement(motion.input, { className: "byalah-input", type: "tel", inputMode: "tel", value: phone, onChange: (e) => setPhone(toEnglishDigits(e.target.value)), placeholder: "50 123 4567", autoComplete: "tel", whileFocus: { scale: 1.01 }, transition: springSnap, style: { flex: 1 } })))), /* @__PURE__ */ React.createElement(StaggerItem, { tap: false }, /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Button, { type: "submit", onClick: submit }, t(lang, "common.send_code"), " ", /* @__PURE__ */ React.createElement(IconChevronLeft, { style: { transform: "rotate(180deg)" } }))))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.6 }, style: { textAlign: "center", marginTop: 22, fontSize: 14, color: "#5A3A31" } }, t(lang, "auth.have_account"), " ", /* @__PURE__ */ React.createElement("a", { className: "byalah-link", onClick: () => nav("/signin") }, t(lang, "auth.sign_in")))), /* @__PURE__ */ React.createElement(BottomSheet, { open: showDial, onClose: () => setShowDial(false), title: t(lang, "auth.country") }, /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.03 }, dialCodes.map((d) => /* @__PURE__ */ React.createElement(StaggerItem, { key: d.code, className: "byalah-sheet-row" + (dial === d.code ? " active" : ""), onClick: () => {
      setDial(d.code);
      setShowDial(false);
    } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-emoji", style: { fontSize: 13, fontWeight: 700, color: "var(--coral-600)" } }, d.flag), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", null, d.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-ar" }, d.code)), dial === d.code && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--coral-500)", fontSize: 18 } }, "✓"))))));
  }
  return Component;
}();
PAGES.ForgotPassword = /* @__PURE__ */ function() {
  function Component({ api: api2 }) {
    const [email, setEmail] = React.useState("");
    const [sent, setSent] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    const submit = async (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setError(null);
      setLoading(true);
      try {
        const res = await api2.post("auth/reset", { email });
        if (res && res.ok) {
          setSent(true);
        } else {
          setError(res && res.error || "Could not send reset email.");
        }
      } catch (err) {
        setError(err && err.message || "Network error");
      }
      setLoading(false);
    };
    return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell" }, /* @__PURE__ */ React.createElement("form", { onSubmit: submit, style: { padding: 24, minHeight: "100vh", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "byalah-btn byalah-btn-ghost", style: { width: 44, height: 44, borderRadius: 22, padding: 0, fontSize: 22, alignSelf: "flex-start" }, onClick: () => history.back() }, "‹"), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 24, marginBottom: 28, display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ React.createElement(TeaCupLogo, { size: 64 }), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display", style: { fontSize: 32, margin: "18px 0 4px", color: "var(--ink-900)", letterSpacing: "-0.02em" } }, "Reset your password"), /* @__PURE__ */ React.createElement("p", { style: { color: "var(--ink-500)", fontSize: 14, margin: 0, textAlign: "center" } }, "Enter your email and we’ll send you a reset link.")), error && /* @__PURE__ */ React.createElement("div", { className: "byalah-error" }, error), sent ? /* @__PURE__ */ React.createElement("div", { className: "byalah-card", style: { textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 36, marginBottom: 6 } }, "✉"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 700, marginBottom: 4 } }, "Check your inbox"), /* @__PURE__ */ React.createElement("p", { style: { color: "var(--ink-500)", fontSize: 14, margin: "0 0 16px" } }, "If an account exists for ", /* @__PURE__ */ React.createElement("strong", null, email), ", a reset link is on its way."), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: () => nav("/signin") }, "Back to sign in")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(TextInput, { label: "Email", type: "email", value: email, onChange: setEmail, placeholder: "you@example.com", autoComplete: "email", autoFocus: true }), /* @__PURE__ */ React.createElement(Button, { type: "submit", onClick: submit, disabled: loading }, loading ? "Sending…" : "Send reset link"), /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", marginTop: 18, fontSize: 14, color: "var(--ink-500)" } }, "Remembered it? ", /* @__PURE__ */ React.createElement("a", { className: "byalah-link", onClick: () => nav("/signin") }, "Sign in")))));
  }
  return Component;
}();
PAGES.SignIn = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [dial, setDial] = React.useState("+966");
    const [phone, setPhone] = React.useState("");
    const [error, setError] = React.useState(null);
    const [showDial, setShowDial] = React.useState(false);
    React.useEffect(() => {
      if (globalState.user) {
        window.location.hash = "#/home";
      }
    }, [globalState.user]);
    const dialCodes = [
      { code: "+966", flag: "SA", name: "Saudi Arabia" },
      { code: "+971", flag: "AE", name: "UAE" },
      { code: "+965", flag: "KW", name: "Kuwait" },
      { code: "+974", flag: "QA", name: "Qatar" },
      { code: "+973", flag: "BH", name: "Bahrain" },
      { code: "+968", flag: "OM", name: "Oman" },
      { code: "+20", flag: "EG", name: "Egypt" },
      { code: "+1", flag: "US", name: "USA" },
      { code: "+44", flag: "UK", name: "UK" }
    ];
    const submit = (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setError(null);
      const normalizedPhone = toEnglishDigits(phone);
      if (!normalizedPhone.trim() || normalizedPhone.replace(/\D/g, "").length < 6) {
        setError("Enter a valid phone number.");
        return;
      }
      const fullPhone = dial + " " + normalizedPhone.trim();
      sessionStorage.setItem("byalah-otp-ctx", JSON.stringify({ phone: fullPhone, mode: "signin" }));
      window.location.hash = "#/otp";
    };
    const currentDial = dialCodes.find((d) => d.code === dial) || dialCodes[0];
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative", overflow: "hidden" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.35 } }, /* @__PURE__ */ React.createElement(motion.img, { src: "/web/image/x_byalah_event/1/x_cover_image", alt: "", style: { position: "absolute", inset: 0, width: "100%", height: 460, objectFit: "cover", zIndex: 0, WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 55%, rgba(0,0,0,0.6) 80%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 0%, #000 55%, rgba(0,0,0,0.6) 80%, transparent 100%)" }, initial: { opacity: 0, scale: 1.1 }, animate: { opacity: 0.4, scale: 1 }, transition: { duration: 1.2, ease: easeOutExpo } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: 460, background: "linear-gradient(180deg, rgba(255,251,247,0.30) 0%, rgba(255,251,247,0.85) 70%, rgba(255,251,247,1) 100%)", zIndex: 1, pointerEvents: "none" } }), /* @__PURE__ */ React.createElement(AnimatedWaves, { opacity: 0.85, heightPct: 65, speed: 1 }), /* @__PURE__ */ React.createElement(Particles, { count: 12 }), /* @__PURE__ */ React.createElement("form", { onSubmit: submit, style: { position: "relative", zIndex: 3, padding: 24, minHeight: "100vh", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, alignSelf: "flex-start" }, onClick: () => history.back(), whileTap: { scale: 0.9 }, whileHover: { x: -3 }, transition: springSnap }, /* @__PURE__ */ React.createElement(IconChevronLeft, null)), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 }, transition: { type: "spring", stiffness: 220, damping: 18, delay: 0.15 }, style: { marginTop: 30, marginBottom: 30, display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ React.createElement(BayalahLogo, { size: 200, url: globalState.logoSvgUrl }), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold byalah-grad-text", style: { fontSize: 38, margin: "20px 0 6px" } }, t(lang, "auth.welcome_back")), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: 0 } }, t(lang, "auth.tag_signin"))), /* @__PURE__ */ React.createElement(AnimatePresence, null, error && /* @__PURE__ */ React.createElement(motion.div, { key: "err", initial: { opacity: 0, y: -10, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -10 }, className: "byalah-error" }, error)), /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.3 }, /* @__PURE__ */ React.createElement(StaggerItem, { tap: false }, /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 16 } }, /* @__PURE__ */ React.createElement("label", { className: "byalah-label" }, t(lang, "auth.phone")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10 }, dir: "ltr" }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", whileTap: { scale: 0.94 }, onClick: () => setShowDial(true), style: { height: 52, padding: "0 14px", borderRadius: 18, background: "#FFFFFF", border: "1.5px solid var(--ink-100)", color: "var(--ink-900)", fontSize: 15, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontFamily: "inherit", boxShadow: "var(--sh-sm)" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, fontWeight: 700, background: "var(--coral-100)", color: "var(--coral-700)", padding: "3px 6px", borderRadius: 5 } }, currentDial.flag), dial, /* @__PURE__ */ React.createElement("span", { style: { color: "#8A6A5F", fontSize: 10 } }, "▾")), /* @__PURE__ */ React.createElement(motion.input, { className: "byalah-input", type: "tel", inputMode: "tel", value: phone, onChange: (e) => setPhone(toEnglishDigits(e.target.value)), placeholder: "50 123 4567", autoComplete: "tel", autoFocus: true, whileFocus: { scale: 1.01 }, transition: springSnap, style: { flex: 1 }, onFocus: (e) => {
      const el = e.currentTarget;
      setTimeout(() => {
        try {
          el.scrollIntoView({ block: "center", behavior: "smooth" });
        } catch (err) {
        }
      }, 320);
    } })))), /* @__PURE__ */ React.createElement(StaggerItem, { tap: false }, /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14 } }, /* @__PURE__ */ React.createElement(Button, { type: "submit", onClick: submit }, t(lang, "common.send_code"))))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.55 }, style: { textAlign: "center", marginTop: 16, fontSize: 14, color: "#5A3A31" } }, t(lang, "auth.new_here"), " ", /* @__PURE__ */ React.createElement("a", { className: "byalah-link", onClick: () => nav("/signup") }, t(lang, "auth.create_account")))), /* @__PURE__ */ React.createElement(BottomSheet, { open: showDial, onClose: () => setShowDial(false), title: t(lang, "auth.country") }, /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.03 }, dialCodes.map((d) => /* @__PURE__ */ React.createElement(StaggerItem, { key: d.code, className: "byalah-sheet-row" + (dial === d.code ? " active" : ""), onClick: () => {
      setDial(d.code);
      setShowDial(false);
    } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-emoji", style: { fontSize: 13, fontWeight: 700, color: "var(--coral-600)" } }, d.flag), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", null, d.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-sheet-row-ar" }, d.code)), dial === d.code && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--coral-500)", fontSize: 18 } }, "✓"))))));
  }
  return Component;
}();
PAGES.OtpVerify = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState, api: api2 }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [ctx, setCtx] = React.useState({});
    const [code, setCode] = React.useState(["", "", "", ""]);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    const [resent, setResent] = React.useState(false);
    const inputRefs = [React.useRef(null), React.useRef(null), React.useRef(null), React.useRef(null)];
    React.useEffect(() => {
      try {
        const stored = sessionStorage.getItem("byalah-otp-ctx");
        if (!stored) {
          window.location.hash = "#/signin";
          return;
        }
        const parsed = JSON.parse(stored);
        if (!parsed.phone) {
          window.location.hash = "#/signin";
          return;
        }
        setCtx(parsed);
      } catch (e) {
        window.location.hash = "#/signin";
      }
      setTimeout(() => {
        if (inputRefs[0].current) inputRefs[0].current.focus();
      }, 400);
    }, []);
    const verify = async (fullCode) => {
      setLoading(true);
      setError(null);
      try {
        const res = await api2.post("auth/phone-verify", { phone: ctx.phone, name: ctx.name || "", mode: ctx.mode || "signin", code: fullCode });
        if (res && res.ok) {
          sessionStorage.removeItem("byalah-otp-ctx");
          setGlobalState({ ...globalState, user: res.user });
          window.location.hash = "#/home";
        } else {
          setError(res && res.error || "Verification failed");
          setCode(["", "", "", ""]);
          setTimeout(() => {
            if (inputRefs[0].current) inputRefs[0].current.focus();
          }, 100);
        }
      } catch (err) {
        setError(err && err.message || "Network error");
      }
      setLoading(false);
    };
    const handleDigit = (i, v) => {
      const normalized = toEnglishDigits(v);
      const digit = normalized.replace(/[^0-9]/g, "").slice(-1);
      const newCode = [...code];
      newCode[i] = digit;
      setCode(newCode);
      if (digit && i < 3) {
        setTimeout(() => {
          if (inputRefs[i + 1].current) inputRefs[i + 1].current.focus();
        }, 10);
      }
      if (i === 3 && digit) {
        const full = newCode.join("");
        if (full.length === 4) verify(full);
      }
    };
    const handleKey = (i, e) => {
      if (e.key === "Backspace" && !code[i] && i > 0) {
        if (inputRefs[i - 1].current) inputRefs[i - 1].current.focus();
      }
    };
    const resend = () => {
      setResent(true);
      setTimeout(() => setResent(false), 2500);
    };
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative", overflow: "hidden" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.35 } }, /* @__PURE__ */ React.createElement(motion.img, { src: "/web/image/x_byalah_event/1/x_cover_image", alt: "", style: { position: "absolute", inset: 0, width: "100%", height: 360, objectFit: "cover", zIndex: 0 }, initial: { opacity: 0, scale: 1.1 }, animate: { opacity: 0.35, scale: 1 }, transition: { duration: 1.2, ease: easeOutExpo } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: 0, left: 0, right: 0, height: 360, background: "linear-gradient(180deg, rgba(255,251,247,0.40) 0%, rgba(255,251,247,0.95) 100%)", zIndex: 1 } }), /* @__PURE__ */ React.createElement(AnimatedWaves, { opacity: 0.85, heightPct: 65, speed: 1 }), /* @__PURE__ */ React.createElement(Particles, { count: 12 }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 3, padding: 24, minHeight: "100vh", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, alignSelf: "flex-start" }, onClick: () => history.back(), whileTap: { scale: 0.9 }, whileHover: { x: -3 }, transition: springSnap }, /* @__PURE__ */ React.createElement(IconChevronLeft, null)), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.7 }, animate: { opacity: 1, scale: 1 }, transition: { type: "spring", stiffness: 220, damping: 18, delay: 0.15 }, style: { marginTop: 26, marginBottom: 30, display: "flex", flexDirection: "column", alignItems: "center" } }, /* @__PURE__ */ React.createElement(BayalahLogo, { size: 180, url: globalState.logoSvgUrl }), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold byalah-grad-text", style: { fontSize: 34, margin: "18px 0 6px", textAlign: "center" } }, t(lang, "auth.enter_code")), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: "0 0 6px", textAlign: "center" } }, t(lang, "auth.sent_to"), " ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--coral-600)", fontWeight: 700 } }, ctx.phone || "")), /* @__PURE__ */ React.createElement("p", { style: { color: "#8A6A5F", fontSize: 12, margin: 0, textAlign: "center" } }, t(lang, "auth.test_mode"))), /* @__PURE__ */ React.createElement(AnimatePresence, null, error && /* @__PURE__ */ React.createElement(motion.div, { key: "err", initial: { opacity: 0, y: -10, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -10 }, className: "byalah-error" }, error)), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3, ...springGentle }, style: { display: "flex", gap: 12, justifyContent: "center", marginBottom: 26 }, dir: "ltr" }, [0, 1, 2, 3].map((i) => /* @__PURE__ */ React.createElement(
      motion.input,
      {
        key: i,
        ref: inputRefs[i],
        type: "tel",
        inputMode: "numeric",
        maxLength: 1,
        value: code[i],
        onChange: (e) => handleDigit(i, e.target.value),
        onKeyDown: (e) => handleKey(i, e),
        className: "byalah-otp-input" + (code[i] ? " filled" : ""),
        disabled: loading,
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.35 + i * 0.06, ...springBouncy },
        whileFocus: { scale: 1.05 }
      }
    ))), loading && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, style: { textAlign: "center", color: "var(--coral-600)", fontSize: 13, fontWeight: 600, marginBottom: 14 } }, t(lang, "auth.verifying")), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.7 }, style: { textAlign: "center", fontSize: 14, color: "#5A3A31" } }, t(lang, "auth.didnt_get"), " ", /* @__PURE__ */ React.createElement("a", { className: "byalah-link", onClick: resend }, resent ? t(lang, "auth.sent") : t(lang, "auth.resend")))));
  }
  return Component;
}();
PAGES.Messages = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState }) {
    const [lang] = useLang(globalState, setGlobalState);
    const isAr = lang === "ar";
    const STORAGE_KEY = "byalah_dm_threads_v1";
    const MOCK_THREADS = React.useMemo(() => [
      { id: "t1", name: isAr ? "سارة العتيبي" : "Sarah Al-Otaibi", color: "#F25D3D", online: true, unread: 2, messages: [
        { id: "m1", fromMe: false, text: isAr ? "وصلتني دعوتك لعيد ميلاد حمد 🎉" : "Got your invite for Hamad's birthday 🎉", t: Date.now() - 36e5 * 26 },
        { id: "m2", fromMe: true, text: isAr ? "أتمنى أن أراك هناك!" : "Yay! Can't wait to see you", t: Date.now() - 36e5 * 25 },
        { id: "m3", fromMe: false, text: isAr ? "هل أحضر شيئا؟" : "Should I bring anything?", t: Date.now() - 6e4 * 14 },
        { id: "m4", fromMe: false, text: isAr ? "فكرت في كيكة الشوكولاتة 🍰" : "Maybe a chocolate cake 🍰", t: Date.now() - 6e4 * 8 }
      ] },
      { id: "t2", name: isAr ? "محمد الراشد" : "Mohammed Al-Rasheed", color: "#7B3F6B", online: true, unread: 0, messages: [
        { id: "m1", fromMe: true, text: isAr ? "جهّزت البلايلست" : "Finally finished the playlist", t: Date.now() - 36e5 * 5 },
        { id: "m2", fromMe: false, text: isAr ? "Yalla أرسلها!" : "Yalla send it!", t: Date.now() - 36e5 * 4 },
        { id: "m3", fromMe: true, text: "🎵 spotify.com/byalah-vibes", t: Date.now() - 36e5 * 3.9 },
        { id: "m4", fromMe: false, text: isAr ? "جبار 🔥" : "Banger 🔥", t: Date.now() - 36e5 * 3.5 }
      ] },
      { id: "t3", name: isAr ? "فاطمة الشيخ" : "Fatima Al-Shaikh", color: "#8EC8B8", online: false, unread: 1, messages: [
        { id: "m1", fromMe: false, text: isAr ? "سأحضر بعض الحلويات" : "I'll bring some sweets", t: Date.now() - 36e5 * 48 },
        { id: "m2", fromMe: true, text: isAr ? "تمام! ألف شكر" : "Perfect, thank you!", t: Date.now() - 36e5 * 47 },
        { id: "m3", fromMe: false, text: isAr ? "كم عدد الضيوف؟" : "How many guests are coming?", t: Date.now() - 36e5 * 3 }
      ] },
      { id: "t4", name: isAr ? "خالد القحطاني" : "Khalid Al-Qahtani", color: "#F5B84A", online: false, unread: 0, messages: [
        { id: "m1", fromMe: false, text: isAr ? "في أي ساعة ألحق؟" : "What time should I arrive?", t: Date.now() - 36e5 * 72 },
        { id: "m2", fromMe: true, text: isAr ? "الدعوة تبدأ الساعة 8 مساءً" : "Doors open at 8 pm", t: Date.now() - 36e5 * 71 },
        { id: "m3", fromMe: false, text: isAr ? "تمام أراك هناك" : "Cool, see you there", t: Date.now() - 36e5 * 70 }
      ] },
      { id: "t5", name: isAr ? "ليلى الهاشمي" : "Layla Al-Hashimi", color: "#E89BA8", online: true, unread: 0, messages: [
        { id: "m1", fromMe: false, text: isAr ? "شكرا على الدعوة ❤️" : "Thanks for the invite ❤️", t: Date.now() - 36e5 * 96 },
        { id: "m2", fromMe: true, text: isAr ? "وجودك يسعدنا" : "Wouldn't be the same without you", t: Date.now() - 36e5 * 95 }
      ] },
      { id: "t6", name: isAr ? "يارا المنصور" : "Yara Al-Mansour", color: "#4E9D6C", online: false, unread: 0, messages: [
        { id: "m1", fromMe: false, text: isAr ? "هل تتوفر مواقف سيارات؟" : "Is parking available?", t: Date.now() - 36e5 * 120 },
        { id: "m2", fromMe: true, text: isAr ? "نعم! في موقف عام بجانب المبنى" : "Yes! Public garage right next door", t: Date.now() - 36e5 * 119 },
        { id: "m3", fromMe: false, text: isAr ? "ممتاز شكرا" : "Perfect, thanks", t: Date.now() - 36e5 * 118 }
      ] }
    ], [isAr]);
    const loadStored = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return JSON.parse(raw);
      } catch (e) {
      }
      return null;
    };
    const [threads, setThreads] = React.useState(() => loadStored() || MOCK_THREADS);
    const [selectedId, setSelectedId] = React.useState(null);
    const [draft, setDraft] = React.useState("");
    const [isTyping, setIsTyping] = React.useState(false);
    const scrollRef = React.useRef(null);
    const inputRef = React.useRef(null);
    React.useEffect(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
      } catch (e) {
      }
    }, [threads]);
    const selected = selectedId ? threads.find((t2) => t2.id === selectedId) : null;
    React.useEffect(() => {
      if (selected && scrollRef.current) {
        requestAnimationFrame(() => {
          if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        });
      }
    }, [selectedId, selected && selected.messages.length, isTyping]);
    const openThread = (id) => {
      setSelectedId(id);
      setThreads((prev) => prev.map((t2) => t2.id === id ? { ...t2, unread: 0 } : t2));
    };
    const closeThread = () => {
      setSelectedId(null);
      setDraft("");
    };
    const sendMessage = () => {
      const text = draft.trim();
      if (!text || !selected) return;
      const newMsg = { id: "m" + Date.now(), fromMe: true, text, t: Date.now() };
      const tid = selected.id;
      setThreads((prev) => prev.map((th) => th.id === tid ? { ...th, messages: [...th.messages, newMsg] } : th));
      setDraft("");
      if (inputRef.current) {
        inputRef.current.style.height = "auto";
      }
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          const replies = isAr ? ["تمام! 👍", "أراك قريبا", "جميل!", "ممتاز ✨", "شكرا ❤️", "رائع!"] : ["Sounds good 👍", "See you soon!", "Love it!", "Perfect ✨", "Thanks ❤️", "Awesome!"];
          const reply = replies[Math.floor(Math.random() * replies.length)];
          const replyMsg = { id: "m" + Date.now() + "r", fromMe: false, text: reply, t: Date.now() };
          setThreads((prev) => prev.map((th) => th.id === tid ? { ...th, messages: [...th.messages, replyMsg] } : th));
          setIsTyping(false);
        }, 1400 + Math.random() * 800);
      }, 600);
    };
    const fmtTime = (t2) => {
      const d = new Date(t2);
      const diff = Date.now() - t2;
      if (diff < 6e4) return isAr ? "الآن" : "now";
      if (diff < 36e5) return Math.floor(diff / 6e4) + (isAr ? "د" : "m");
      if (diff < 864e5) return d.toLocaleTimeString(isAr ? "ar" : "en-US", { hour: "numeric", minute: "2-digit" });
      if (diff < 6048e5) return d.toLocaleDateString(isAr ? "ar" : "en-US", { weekday: "short" });
      return d.toLocaleDateString(isAr ? "ar" : "en-US", { month: "short", day: "numeric" });
    };
    const fmtDay = (t2) => {
      const d = new Date(t2);
      const today = /* @__PURE__ */ new Date();
      const yest = new Date(today.getTime() - 864e5);
      const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
      if (same(d, today)) return isAr ? "اليوم" : "Today";
      if (same(d, yest)) return isAr ? "أمس" : "Yesterday";
      return d.toLocaleDateString(isAr ? "ar" : "en-US", { weekday: "long", month: "short", day: "numeric" });
    };
    const initialsOf = (n) => (n || "?").split(" ").map((s) => s[0]).filter(Boolean).slice(0, 2).join("").toUpperCase();
    const sortedThreads = [...threads].sort((a, b) => {
      const at = a.messages.length ? a.messages[a.messages.length - 1].t : 0;
      const bt = b.messages.length ? b.messages[b.messages.length - 1].t : 0;
      return bt - at;
    });
    const totalUnread = threads.reduce((s, t2) => s + (t2.unread || 0), 0);
    if (selected) {
      const grouped = [];
      let lastDay = null;
      selected.messages.forEach((m) => {
        const d = new Date(m.t);
        const k = d.getFullYear() + "-" + d.getMonth() + "-" + d.getDate();
        if (k !== lastDay) {
          grouped.push({ divider: m.t });
          lastDay = k;
        }
        grouped.push({ msg: m });
      });
      return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 }, style: { minHeight: "100vh", display: "flex", flexDirection: "column" } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-thread-header" }, /* @__PURE__ */ React.createElement("button", { className: "byalah-dm-back-btn", onClick: closeThread, "aria-label": "Back" }, /* @__PURE__ */ React.createElement(IconBack, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-avatar", style: { background: selected.color, width: 44, height: 44, fontSize: 16 } }, initialsOf(selected.name), selected.online && /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-online", style: { width: 11, height: 11 } })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 16, fontWeight: 700, color: "var(--ink-900)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "var(--f-display)" } }, selected.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: selected.online ? "var(--success)" : "var(--ink-500)" } }, selected.online ? isAr ? "متصل الآن" : "Active now" : isAr ? "غير متصل" : "Offline"))), /* @__PURE__ */ React.createElement("div", { ref: scrollRef, style: { flex: 1, overflowY: "auto", padding: "12px 14px 90px", display: "flex", flexDirection: "column", gap: 0 } }, grouped.map((it, i) => {
        if (it.divider) return /* @__PURE__ */ React.createElement("div", { key: "d" + i, className: "byalah-dm-day-divider" }, fmtDay(it.divider));
        const m = it.msg;
        return /* @__PURE__ */ React.createElement(motion.div, { key: m.id, className: "byalah-dm-bubble-row " + (m.fromMe ? "me" : "them"), initial: { opacity: 0, y: 6, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, transition: { type: "spring", stiffness: 360, damping: 26 }, style: { alignItems: m.fromMe ? "flex-end" : "flex-start" } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-bubble " + (m.fromMe ? "me" : "them") }, m.text), /* @__PURE__ */ React.createElement("div", { className: "ts" }, new Date(m.t).toLocaleTimeString(isAr ? "ar" : "en-US", { hour: "numeric", minute: "2-digit" })));
      }), isTyping && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 4 }, animate: { opacity: 1, y: 0 }, className: "byalah-dm-typing" }, /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null))), /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-input-bar" }, /* @__PURE__ */ React.createElement("textarea", { ref: inputRef, value: draft, onChange: (e) => {
        setDraft(e.target.value);
        const el = e.target;
        el.style.height = "auto";
        el.style.height = Math.min(120, el.scrollHeight) + "px";
      }, onKeyDown: (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          sendMessage();
        }
      }, placeholder: isAr ? "اكتب رسالة..." : "Type a message...", className: "byalah-dm-input-field", rows: 1, dir: "auto" }), /* @__PURE__ */ React.createElement("button", { className: "byalah-dm-send-btn", onClick: sendMessage, disabled: !draft.trim(), "aria-label": "Send" }, /* @__PURE__ */ React.createElement(IconSend, null))));
    }
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement("div", { style: { padding: "22px 16px 140px" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, transition: springGentle, style: { marginBottom: 18, padding: "0 4px" } }, /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold", style: { fontSize: 36, margin: 0, letterSpacing: "-0.03em", color: "#2A140E" } }, isAr ? "الرسائل" : "Messages"), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: "4px 0 0" } }, totalUnread > 0 ? isAr ? totalUnread + " غير مقروءة" : totalUnread + " unread" : isAr ? "لا توجد رسائل جديدة" : "All caught up")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 2 } }, sortedThreads.map((th, i) => {
      const last = th.messages[th.messages.length - 1];
      const lastFromMe = last && last.fromMe;
      return /* @__PURE__ */ React.createElement(motion.div, { key: th.id, className: "byalah-dm-row", onClick: () => openThread(th.id), initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.04 * i, ...springGentle }, whileTap: { scale: 0.98 } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-avatar", style: { background: th.color } }, initialsOf(th.name), th.online && /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-online" })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 700, color: "var(--ink-900)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", fontFamily: "var(--f-display)" } }, th.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-time" }, last ? fmtTime(last.t) : "")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginTop: 2 } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-snippet" + (th.unread ? " unread" : "") }, lastFromMe ? isAr ? "أنت: " : "You: " : "", last ? last.text : ""), th.unread > 0 && /* @__PURE__ */ React.createElement("div", { className: "byalah-dm-unread-pill" }, th.unread))));
    }))), /* @__PURE__ */ React.createElement(TabBar, { active: "messages" }));
  }
  return Component;
}();
PAGES.Home = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState, api: api2 }) {
    const [expandedId, setExpandedId] = React.useState(null);
    const [showSearch, setShowSearch] = React.useState(false);
    const [myEventsLocal, setMyEventsLocal] = React.useState(null);
    const [lang] = useLang(globalState, setGlobalState);
    React.useEffect(() => {
      if (!globalState.user) {
        api2.get("me").then((res) => {
          if (res && res.ok && res.user) {
            setGlobalState({ ...globalState, user: res.user });
          } else {
            window.location.hash = "#/signin";
          }
        }).catch(() => {
          window.location.hash = "#/signin";
        });
      }
    }, []);
    React.useEffect(() => {
      api2.get("my-events").then((res) => {
        if (res && res.ok && Array.isArray(res.events)) {
          setMyEventsLocal(res.events.slice(0, 4));
        }
      }).catch(() => {
      });
    }, []);
    React.useEffect(() => {
      const onKey = (e) => {
        if (e.key === "Escape") setExpandedId(null);
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);
    if (!globalState.user) return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell", style: { padding: 40, textAlign: "center", color: "#5A3A31" } }, t(lang, "common.loading"));
    const myEvents = (myEventsLocal !== null ? myEventsLocal : globalState.myEvents || []).slice(0, 4);
    const roleLabel = (ev) => ev.is_host ? t(lang, "home.role.host") : ev.my_rsvp === "going" ? t(lang, "home.role.going") : ev.my_rsvp === "maybe" ? t(lang, "home.role.maybe") : t(lang, "home.role.invited");
    const allFeed = globalState.feed || [];
    const firstName = (globalState.user.name || "").split(" ")[0] || "friend";
    const searchableEvents = [...myEvents, ...allFeed.filter((f) => !myEvents.find((m) => m.id === f.id))];
    const fmt = (s) => {
      if (!s) return "TBD";
      const d = new Date(s.replace(" ", "T"));
      if (isNaN(d.getTime())) return s;
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      return days[d.getDay()] + " " + months[d.getMonth()] + " " + d.getDate() + " · " + d.getHours() + ":" + d.getMinutes().toString().padStart(2, "0");
    };
    const fmtShort = (s) => {
      if (!s) return { day: "—", mon: "—", time: "", year: "" };
      const d = new Date(s.replace(" ", "T"));
      if (isNaN(d.getTime())) return { day: "—", mon: "—", time: "", year: "" };
      const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
      return { day: d.getDate(), mon: months[d.getMonth()], time: d.getHours() + ":" + d.getMinutes().toString().padStart(2, "0"), year: d.getFullYear() };
    };
    const THEME_GRAD = {
      warm_sky: "linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)",
      night: "linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)",
      desert: "linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)",
      karak: "linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)",
      classic: "linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)",
      coastal: "linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)",
      mountain: "linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)"
    };
    const HEADER_H = 138;
    const PEEK = 116;
    const EXPAND_BODY = 168;
    const N = Math.min(myEvents.length, 4);
    const stackHeight = N > 0 ? HEADER_H + Math.max(0, N - 1) * PEEK + 16 : 0;
    const containerH = expandedId ? stackHeight + EXPAND_BODY : stackHeight;
    const expandedIdx = expandedId ? myEvents.findIndex((e) => e.id === expandedId) : -1;
    const spring = { type: "spring", stiffness: 320, damping: 30, mass: 0.9 };
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement(BreathingVignette, { intensity: 0.3, speed: 9, innerColor: "rgba(245,184,74,0.15)" }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 2, padding: "24px 20px 220px" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: easeOutExpo }, style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(BayalahLogo, { size: 88, url: globalState.logoSvgUrl })), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, whileHover: { y: -2 }, onClick: () => nav("/profile"), "aria-label": "Profile", style: { width: 46, height: 46, borderRadius: 23, background: "linear-gradient(135deg, var(--coral-500), var(--coral-600))", border: "none", boxShadow: "var(--sh-md)", display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", cursor: "pointer", padding: 0, fontSize: 14, fontWeight: 800, letterSpacing: "0.02em", fontFamily: "'DM Sans', sans-serif" } }, (globalState.user && globalState.user.name || "??").split(" ").map((s) => s[0]).filter(Boolean).slice(0, 2).join("").toUpperCase())), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold", style: { fontSize: 40, fontWeight: 800, margin: "0 0 4px", letterSpacing: "-0.03em", color: "#2A140E" } }, t(lang, "home.hey", { name: firstName })), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 16, margin: "0 0 22px", lineHeight: 1.5 } }, t(lang, "home.subtitle"), " ", /* @__PURE__ */ React.createElement("span", { className: "byalah-link", onClick: () => nav("/create") }, t(lang, "home.throw_one"))), /* @__PURE__ */ React.createElement("div", { className: "byalah-section-title", style: { display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement(IconSparkle, { className: "byalah-sparkle" }), " ", t(lang, "home.next_up"), /* @__PURE__ */ React.createElement("span", { style: { color: "#8A6A5F", fontSize: 13, fontWeight: 500 } }, "(", myEvents.length, ")"), /* @__PURE__ */ React.createElement(AnimatePresence, null, expandedId && /* @__PURE__ */ React.createElement(
      motion.button,
      {
        key: "collapse",
        initial: { opacity: 0, scale: 0.8 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.8 },
        whileTap: { scale: 0.92 },
        onClick: () => setExpandedId(null),
        style: { marginInlineStart: "auto", background: "#2A140E", color: "#FFF4EA", border: "none", fontSize: 11, fontWeight: 700, padding: "6px 12px", borderRadius: 999, cursor: "pointer", letterSpacing: 0.3 }
      },
      t(lang, "common.collapse")
    ))), myEvents.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "byalah-card", style: { textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 42, marginBottom: 8 } }, "✨"), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: "0 0 14px" } }, t(lang, "home.empty_title"), " ", t(lang, "home.empty_sub")), /* @__PURE__ */ React.createElement("button", { onClick: () => nav("/create"), style: { background: "#F25D3D", color: "#FFF", border: "none", fontSize: 14, fontWeight: 600, padding: "12px 24px", borderRadius: 999, cursor: "pointer", boxShadow: "var(--sh-pop)" } }, t(lang, "home.throw_byalah"))) : /* @__PURE__ */ React.createElement(
      motion.div,
      {
        onClick: () => setExpandedId(null),
        animate: { height: containerH },
        transition: spring,
        style: { position: "relative", paddingBottom: 8 }
      },
      myEvents.map((ev, i) => {
        const grad = THEME_GRAD[ev.theme] || THEME_GRAD.warm_sky;
        const ds = fmtShort(ev.start);
        const role = roleLabel(ev);
        const expanded = expandedId === ev.id;
        const anyExpanded = expandedId !== null;
        const isAfter = expandedIdx >= 0 && i > expandedIdx;
        let yPos = i * PEEK;
        if (anyExpanded && isAfter) yPos = i * PEEK + EXPAND_BODY;
        const coverUrl = ev.cover_url || ev.cover_clean_url || "/web/image/x_byalah_event/" + ev.id + "/x_cover_image";
        return /* @__PURE__ */ React.createElement(
          motion.div,
          {
            key: ev.id,
            animate: { y: yPos, height: expanded ? HEADER_H + EXPAND_BODY : HEADER_H, scale: anyExpanded && !expanded ? 0.98 : 1 },
            transition: spring,
            whileTap: !expanded ? { scale: 0.985 } : {},
            onClick: (e) => {
              e.stopPropagation();
              setExpandedId(expanded ? null : ev.id);
            },
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              background: grad,
              borderRadius: 22,
              overflow: "hidden",
              cursor: "pointer",
              color: "#FFFFFF",
              WebkitTapHighlightColor: "transparent",
              willChange: "transform, height",
              zIndex: expanded ? 50 : anyExpanded && !isAfter ? i : N - i + 5,
              boxShadow: expanded ? "0 32px 64px rgba(74,22,13,0.35), 0 12px 24px rgba(74,22,13,0.20)" : "0 18px 36px rgba(74,22,13,0.22), 0 6px 14px rgba(74,22,13,0.12)"
            }
          },
          /* @__PURE__ */ React.createElement(
            "img",
            {
              src: coverUrl,
              alt: "",
              onError: (e) => {
                e.target.style.display = "none";
              },
              style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", zIndex: 1, pointerEvents: "none" }
            }
          ),
          /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.20) 0%, rgba(0,0,0,0.35) 50%, rgba(0,0,0,0.65) 100%)", zIndex: 2, pointerEvents: "none" } }),
          expanded && ev.effect === "confetti" && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 3 } }, Array.from({ length: 18 }).map((_, j) => /* @__PURE__ */ React.createElement(
            motion.div,
            {
              key: j,
              style: { position: "absolute", top: -10, left: j * 5.7 % 100 + "%", width: 6, height: 11, borderRadius: 1.5, background: ["#F25D3D", "#F5B84A", "#E89BA8", "#8EC8B8", "#FFFFFF"][j % 5] },
              animate: { y: "320%", rotate: 540, opacity: [1, 1, 0] },
              transition: { duration: 3 + j % 4 * 0.4, repeat: Infinity, delay: j % 7 * 0.35, ease: "easeIn" }
            }
          ))),
          expanded && ev.effect === "sparkles" && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 3 } }, Array.from({ length: 12 }).map((_, j) => /* @__PURE__ */ React.createElement(
            motion.div,
            {
              key: j,
              style: { position: "absolute", top: j * 13 % 90 + "%", left: j * 29 % 90 + "%", fontSize: 12 + j % 3 * 4, color: "#FFFFFF", textShadow: "0 0 10px rgba(255,255,255,0.9)" },
              animate: { scale: [0, 1.3, 0], rotate: [0, 180, 360], opacity: [0, 1, 0] },
              transition: { duration: 2.4, repeat: Infinity, delay: j * 0.18 % 3, ease: "easeInOut" }
            },
            "✦"
          ))),
          expanded && ev.effect === "bokeh" && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 3 } }, Array.from({ length: 10 }).map((_, j) => /* @__PURE__ */ React.createElement(
            motion.div,
            {
              key: j,
              style: { position: "absolute", top: j * 17 % 90 + "%", left: j * 31 % 90 + "%", width: 18 + j * 7 % 30, height: 18 + j * 7 % 30, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.85), transparent 70%)", filter: "blur(2px)" },
              animate: { y: [0, -22, 0], opacity: [0.25, 0.85, 0.25] },
              transition: { duration: 4 + j % 4, repeat: Infinity, delay: j * 0.45 % 4, ease: "easeInOut" }
            }
          ))),
          expanded && ev.effect === "hearts" && /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 3 } }, Array.from({ length: 10 }).map((_, j) => /* @__PURE__ */ React.createElement(
            motion.div,
            {
              key: j,
              style: { position: "absolute", bottom: -20, left: j * 13 % 95 + "%", fontSize: 14 + j % 3 * 6 },
              animate: { y: "-180%", x: [0, 14, -14, 0], opacity: [0, 1, 0] },
              transition: { duration: 4 + j % 3 * 0.5, repeat: Infinity, delay: j * 0.5 % 4, ease: "easeOut" }
            },
            "💗"
          ))),
          /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 4, padding: "20px 20px", display: "flex", alignItems: "center", gap: 14, height: HEADER_H, boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: { flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: 70, padding: "10px 0", borderRadius: 14, background: "rgba(0,0,0,0.32)", backdropFilter: "blur(14px) saturate(140%)", WebkitBackdropFilter: "blur(10px)", border: "1px solid rgba(255,255,255,0.25)", lineHeight: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 10, fontWeight: 700, letterSpacing: 1.6, opacity: 0.9, marginBottom: 6 } }, ds.mon), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--f-display)", fontSize: 30, fontWeight: 800, letterSpacing: "-0.03em" } }, ds.day)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--f-display)", fontSize: 22, fontWeight: 700, letterSpacing: "-0.01em", lineHeight: 1.1, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", textShadow: "0 2px 12px rgba(0,0,0,0.5)" } }, (ev.name || "Untitled").replace("[mock] ", "")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "rgba(255,255,255,0.92)", marginTop: 2, display: "flex", alignItems: "center", gap: 6, fontWeight: 500, textShadow: "0 1px 8px rgba(0,0,0,0.5)" } }, /* @__PURE__ */ React.createElement("span", null, ds.time), ev.location && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.5 } }, "·"), /* @__PURE__ */ React.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, ev.location)))), /* @__PURE__ */ React.createElement("div", { style: { flex: "0 0 auto", padding: "6px 12px", borderRadius: 999, background: "rgba(255,255,255,0.95)", color: "#2A140E", fontSize: 10, fontWeight: 700, letterSpacing: 0.6, textTransform: "uppercase", boxShadow: "0 4px 12px rgba(0,0,0,0.18)" } }, role)),
          /* @__PURE__ */ React.createElement(AnimatePresence, null, expanded && /* @__PURE__ */ React.createElement(
            motion.div,
            {
              key: "body",
              initial: { opacity: 0, y: 14 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: 14 },
              transition: { duration: 0.42, delay: 0.18, ease: [0.16, 1, 0.3, 1] },
              style: { position: "relative", zIndex: 4, padding: "8px 20px 20px", display: "flex", flexDirection: "column", gap: 12 }
            },
            /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { backgroundColor: "rgba(0,0,0,0)", borderColor: "rgba(255,255,255,0)" }, animate: { backgroundColor: "rgba(0,0,0,0.55)", borderColor: "rgba(255,255,255,0.20)" }, transition: { duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }, style: { border: "1px solid rgba(255,255,255,0)", borderRadius: 12, padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 9, fontWeight: 700, letterSpacing: 1.3, opacity: 0.85, marginBottom: 3 } }, "WHEN"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 600 } }, fmt(ev.start))), /* @__PURE__ */ React.createElement(motion.div, { initial: { backgroundColor: "rgba(0,0,0,0)", borderColor: "rgba(255,255,255,0)" }, animate: { backgroundColor: "rgba(0,0,0,0.55)", borderColor: "rgba(255,255,255,0.20)" }, transition: { duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }, style: { border: "1px solid rgba(255,255,255,0)", borderRadius: 12, padding: "10px 12px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 9, fontWeight: 700, letterSpacing: 1.3, opacity: 0.85, marginBottom: 3 } }, "WHERE"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, ev.location || ev.city || "—"))),
            /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "rgba(255,255,255,0.92)", display: "flex", alignItems: "center", gap: 6, minWidth: 0, textShadow: "0 1px 8px rgba(0,0,0,0.5)" } }, /* @__PURE__ */ React.createElement("span", null, ev.city_emoji), /* @__PURE__ */ React.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, ev.city || (lang === "ar" ? "غير محدد" : "TBD"), " · ", lang === "ar" ? "يستضيفها" : "hosted by", " ", ev.host_name || (lang === "ar" ? "أنت" : "you"))), /* @__PURE__ */ React.createElement(
              motion.button,
              {
                whileTap: { scale: 0.94 },
                whileHover: { scale: 1.05 },
                onClick: (e) => {
                  e.stopPropagation();
                  nav("/event/" + ev.id);
                },
                style: {
                  flex: "0 0 auto",
                  padding: "10px 18px",
                  borderRadius: 999,
                  background: "#FFFFFF",
                  color: "#2A140E",
                  border: "none",
                  fontFamily: "inherit",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: 0.4,
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                  textTransform: "uppercase"
                }
              },
              "Open →"
            ))
          ))
        );
      })
    )), /* @__PURE__ */ React.createElement(TabBar, { active: "home" }));
  }
  return Component;
}();
PAGES.EventDetail = /* @__PURE__ */ function() {
  function Component({ data, routeParams, globalState, setGlobalState, api: api2 }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [myRsvp, setMyRsvp] = React.useState(data && data.my_rsvp || null);
    const [loading, setLoading] = React.useState(false);
    const [counts, setCounts] = React.useState({ going: data && data.going_count || 0, maybe: data && data.maybe_count || 0 });
    const [showConfetti, setShowConfetti] = React.useState(false);
    const [flyUpKey, setFlyUpKey] = React.useState(0);
    const [flyUpFor, setFlyUpFor] = React.useState(null);
    const [shareToast, setShareToast] = React.useState(null);
    const [comments, setComments] = React.useState(data && data.comments || []);
    const [commentText, setCommentText] = React.useState("");
    const [commentSending, setCommentSending] = React.useState(false);
    const [showAllGuests, setShowAllGuests] = React.useState(false);
    const [invites, setInvites] = React.useState(null);
    const [showGuestList, setShowGuestList] = React.useState(false);
    const [showAddGuest, setShowAddGuest] = React.useState(false);
    const [pendingGuests, setPendingGuests] = React.useState([]);
    const [newGuestName, setNewGuestName] = React.useState("");
    const [newGuestPhone, setNewGuestPhone] = React.useState("");
    const [newGuestDial, setNewGuestDial] = React.useState("+966");
    const GUEST_DIAL_CODES = [
      { code: "+966", label: "🇸🇦 +966" },
      { code: "+971", label: "🇦🇪 +971" },
      { code: "+965", label: "🇰🇼 +965" },
      { code: "+974", label: "🇶🇦 +974" },
      { code: "+973", label: "🇧🇭 +973" },
      { code: "+968", label: "🇴🇲 +968" },
      { code: "+20", label: "🇪🇬 +20" },
      { code: "+1", label: "🇺🇸 +1" },
      { code: "+44", label: "🇬🇧 +44" }
    ];
    const normalizeForStorage = (raw, dial) => {
      let p = (raw || "").replace(/[^0-9+]/g, "");
      if (p.startsWith("+")) p = p.slice(1);
      const cc = (dial || "+966").replace(/[^0-9]/g, "");
      if (p.startsWith(cc)) return p;
      if (p.startsWith("0")) return cc + p.slice(1);
      if (!p) return p;
      return cc + p;
    };
    const [guestErr, setGuestErr] = React.useState(null);
    const [guestBusy, setGuestBusy] = React.useState(false);
    const isHost = !!(globalState.user && data && data.host_id === globalState.user.partner_id);
    const hasContactPicker = typeof navigator !== "undefined" && "contacts" in navigator && "ContactsManager" in window;
    const fetchInvites = React.useCallback(async () => {
      if (!isHost || !data || !routeParams.id) return;
      try {
        const res = await api2.get("events/" + routeParams.id + "/invites");
        if (res && res.ok) setInvites(res.invites || []);
      } catch (e) {
      }
    }, [isHost, data && data.host_id, routeParams.id]);
    React.useEffect(() => {
      fetchInvites();
    }, [fetchInvites]);
    const buildShareUrl = (token) => {
      const sharePath = data && data.share_url || "";
      if (!sharePath) return window.location.origin + window.location.pathname + "#/event/" + routeParams.id;
      const abs = sharePath.startsWith("http") ? sharePath : window.location.origin + sharePath;
      return abs + (token ? "?inv=" + encodeURIComponent(token) : "");
    };
    const buildShareText = (guestName) => {
      const title = data && data.name || "byalah invitation";
      const when = data && data.start ? " · " + data.start : "";
      const greeting = guestName ? lang === "ar" ? "أهلاً " + guestName + "، " : "Hi " + guestName + ", " : "";
      const youAre = lang === "ar" ? "أنت مدعو إلى" : "you're invited to";
      return greeting + youAre + " " + title + when;
    };
    const cleanPhone = (s) => {
      let p = (s || "").replace(/[^0-9+]/g, "");
      if (p.startsWith("+")) p = p.slice(1);
      if (p.startsWith("0")) p = "966" + p.slice(1);
      return p;
    };
    const shareToOne = (inv) => {
      const text = buildShareText(inv.name) + "\n" + buildShareUrl(inv.token);
      const phone = cleanPhone(inv.phone);
      if (phone) {
        window.open("https://wa.me/" + phone + "?text=" + encodeURIComponent(text), "_blank");
      } else if (navigator.share) {
        try {
          navigator.share({ text });
        } catch (e) {
        }
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(text);
        setShareToast("Copied");
        setTimeout(() => setShareToast(null), 1500);
      }
    };
    const shareToAll = () => {
      if (!invites || !invites.length) return;
      let i = 0;
      const next = () => {
        if (i >= invites.length) return;
        shareToOne(invites[i]);
        i += 1;
        if (i < invites.length) setTimeout(next, 1200);
      };
      next();
    };
    const pickFromContacts = async () => {
      if (!hasContactPicker) return;
      try {
        const list = await navigator.contacts.select(["name", "tel"], { multiple: true });
        const queue = [];
        for (const c of list || []) {
          const n = c.name && c.name[0] || "";
          const p = c.tel && c.tel[0] || "";
          if (n || p) queue.push({ name: n, phone: p });
        }
        if (queue.length) setPendingGuests([...pendingGuests, ...queue]);
      } catch (e) {
        setGuestErr(e.message || String(e));
      }
    };
    const addPendingManually = () => {
      if (!newGuestName.trim() && !newGuestPhone.trim()) return;
      const normalized = normalizeForStorage(newGuestPhone, newGuestDial);
      setPendingGuests([...pendingGuests, { name: newGuestName.trim(), phone: normalized }]);
      setNewGuestName("");
      setNewGuestPhone("");
    };
    const removePending = (idx) => setPendingGuests(pendingGuests.filter((_, i) => i !== idx));
    const submitGuests = async () => {
      if (!pendingGuests.length) {
        setShowAddGuest(false);
        return;
      }
      setGuestErr(null);
      setGuestBusy(true);
      try {
        const res = await api2.post("events/" + routeParams.id + "/invites", { guests: pendingGuests });
        if (res && res.ok) {
          setPendingGuests([]);
          setShowAddGuest(false);
          await fetchInvites();
        } else {
          setGuestErr(res && res.error || "failed");
        }
      } catch (e) {
        setGuestErr(e.message || "network error");
      }
      setGuestBusy(false);
    };
    const { scrollY } = useScroll();
    const heroScale = useTransform(scrollY, [0, 300], [1, 1.15]);
    const heroY = useTransform(scrollY, [0, 300], [0, -60]);
    const heroOpacity = useTransform(scrollY, [0, 250, 380], [1, 0.6, 0]);
    const THEME_BG = {
      warm_sky: "linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)",
      night: "linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)",
      desert: "linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)",
      karak: "linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)",
      classic: "linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)",
      coastal: "linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)",
      mountain: "linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)"
    };
    React.useEffect(() => {
      if (!data || !data.found) return;
      const html = document.documentElement;
      const prev = html.style.cssText;
      html.style.background = THEME_BG[data.theme] || THEME_BG.warm_sky;
      html.style.backgroundAttachment = "fixed";
      html.style.backgroundSize = "200% 200%";
      return () => {
        html.style.cssText = prev;
      };
    }, [data && data.theme]);
    if (!data || !data.found) {
      return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", initial: { opacity: 0 }, animate: { opacity: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { padding: 24, textAlign: "center", marginTop: 80 } }, /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31" } }, "Gathering not found."), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: () => history.back() }, "Go back")));
    }
    const handleShare = async () => {
      const eventUrl = window.location.origin + window.location.pathname + "#/event/" + routeParams.id;
      const shareTitle = (data.name || "").replace("[mock] ", "");
      const shareText = shareTitle + (data.start ? " • " + data.start : "");
      const shareUrl = data.share_url && (data.share_url.startsWith("http") ? data.share_url : window.location.origin + data.share_url) || eventUrl;
      try {
        if (navigator.share) {
          await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
          setShareToast("Shared!");
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(shareUrl);
          setShareToast("Link copied");
        }
      } catch (err) {
        if (err && err.name === "AbortError") return;
        try {
          await navigator.clipboard.writeText(shareUrl);
          setShareToast("Link copied");
        } catch (e) {
          setShareToast("Could not share");
        }
      }
      setTimeout(() => setShareToast(null), 2200);
    };
    const handleRsvp = async (state) => {
      if (!globalState.user) {
        window.location.hash = "#/signin";
        return;
      }
      if (loading) return;
      const isNewSelection = myRsvp !== state;
      setLoading(true);
      try {
        const res = await api2.post("events/" + routeParams.id + "/rsvp", { state });
        if (res && res.ok) {
          setMyRsvp(state);
          setCounts({ going: res.going_count || 0, maybe: res.maybe_count || 0 });
          if (isNewSelection) {
            setFlyUpFor(state);
            setFlyUpKey((k) => k + 1);
            setTimeout(() => setFlyUpFor(null), 1500);
            if (state === "going") {
              setShowConfetti(true);
              setTimeout(() => setShowConfetti(false), 4200);
            }
          }
        }
      } catch (e) {
      }
      setLoading(false);
    };
    const sendComment = async () => {
      const txt = commentText.trim();
      if (!txt || commentSending) return;
      if (!globalState.user) {
        window.location.hash = "#/signin";
        return;
      }
      setCommentSending(true);
      try {
        const res = await api2.post("events/" + routeParams.id + "/comments", { body: txt });
        if (res && res.ok && res.comment) {
          setComments([res.comment, ...comments]);
          setCommentText("");
        }
      } catch (e) {
      }
      setCommentSending(false);
    };
    const rsvpOptions = [
      { state: "going", label: lang === "ar" ? "سأحضر" : "Going", emoji: "🎉", bg: "radial-gradient(circle at 30% 30%,#FF7F5E 0%,#F25D3D 55%,#7E2516 100%)", shadow: "rgba(242,93,61,0.45)" },
      { state: "maybe", label: lang === "ar" ? "ربّما" : "Maybe", emoji: "🤔", bg: "radial-gradient(circle at 30% 30%,#FFD4C2 0%,#F5B84A 55%,#7E2516 100%)", shadow: "rgba(245,184,74,0.45)" },
      { state: "no", label: lang === "ar" ? "لن أحضر" : "Can't go", emoji: "😞", bg: "radial-gradient(circle at 30% 30%,#FFE4DA 0%,#C7B1A7 55%,#5A3A31 100%)", shadow: "rgba(199,177,167,0.45)" }
    ];
    const flyUpEmoji = flyUpFor ? (rsvpOptions.find((o) => o.state === flyUpFor) || {}).emoji : null;
    const goingGuests = (data.guests || []).filter((g) => g.state === "going");
    const visibleGuests = showAllGuests ? goingGuests : goingGuests.slice(0, 8);
    const effect = data.effect || "none";
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement(ScrollProgress, null), /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, zIndex: 0, backgroundImage: THEME_BG[data.theme] || THEME_BG.warm_sky, backgroundSize: "200% 200%", animation: "byalahGradShift 14s ease-in-out infinite", pointerEvents: "none" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, zIndex: 1, background: "linear-gradient(180deg, rgba(255,251,247,0.25) 0%, rgba(255,251,247,0.55) 60%, rgba(255,251,247,0.85) 100%)", pointerEvents: "none" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 4, overflow: "hidden" } }, effect === "confetti" && Array.from({ length: 22 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: -24, left: i * 4.5 % 100 + "%", width: 8, height: 14, borderRadius: 2, background: ["#F25D3D", "#F5B84A", "#E89BA8", "#8EC8B8", "#7B3F6B", "#FF7F5E"][i % 6] }, animate: { y: "110vh", rotate: 360 * 4, opacity: [1, 1, 0] }, transition: { duration: 3.4 + i % 4 * 0.4, repeat: Infinity, delay: i % 8 * 0.4, ease: "easeIn" } })), effect === "sparkles" && Array.from({ length: 18 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: i * 13 % 100 + "%", left: i * 29 % 100 + "%", fontSize: 18 + i % 3 * 6, color: "#FFF", textShadow: "0 0 14px #F5B84A" }, animate: { scale: [0, 1.3, 0], rotate: [0, 180, 360], opacity: [0, 1, 0] }, transition: { duration: 2.4, repeat: Infinity, delay: i * 0.13 % 3, ease: "easeInOut" } }, "✦")), effect === "bokeh" && Array.from({ length: 14 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", top: i * 17 % 100 + "%", left: i * 31 % 100 + "%", width: 30 + i * 7 % 50, height: 30 + i * 7 % 50, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.7), transparent 70%)" }, animate: { y: [0, -60, 0], opacity: [0.2, 0.85, 0.2] }, transition: { duration: 4 + i % 4, repeat: Infinity, delay: i * 0.35 % 4, ease: "easeInOut" } })), effect === "hearts" && Array.from({ length: 14 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, style: { position: "absolute", bottom: -30, left: i * 7 % 100 + "%", fontSize: 22 + i % 3 * 10 }, animate: { y: "-120vh", x: [0, 30, -30, 0], opacity: [0, 1, 0] }, transition: { duration: 5 + i % 3 * 0.6, repeat: Infinity, delay: i * 0.4 % 4, ease: "easeOut" } }, "💗"))), /* @__PURE__ */ React.createElement(AnimatePresence, null, showConfetti && /* @__PURE__ */ React.createElement("div", { style: { position: "fixed", inset: 0, pointerEvents: "none", zIndex: 150 } }, /* @__PURE__ */ React.createElement(Confetti, { count: 60 }))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.96, y: 20 }, animate: { opacity: 1, scale: 1, y: 0 }, transition: { type: "spring", stiffness: 220, damping: 26, delay: 0.05 }, style: { position: "relative", width: "calc(100% - 40px)", maxWidth: 480, margin: "74px auto 0", aspectRatio: "3/4", borderRadius: 28, overflow: "hidden", boxShadow: "0 30px 70px rgba(74,22,13,0.28), 0 12px 28px rgba(74,22,13,0.14)", border: "1px solid rgba(0,0,0,0.06)", background: "#FFFFFF", zIndex: 2 } }, /* @__PURE__ */ React.createElement("img", { src: data.cover_url || "/web/image/x_byalah_event/" + routeParams.id + "/x_cover_image", alt: data.name || "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }, loading: "eager" })), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.1 }, style: { position: "fixed", top: 18, left: 20, right: 20, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 20 } }, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, whileHover: { x: -2 }, className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, background: "#FFFFFF", boxShadow: "var(--sh-sm)", color: "var(--ink-900)" }, onClick: () => history.back() }, /* @__PURE__ */ React.createElement(IconChevronLeft, null)), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, data.is_public && /* @__PURE__ */ React.createElement(motion.span, { initial: { scale: 0 }, animate: { scale: 1 }, transition: springBouncy, style: { display: "inline-flex", alignItems: "center", justifyContent: "center", height: 46, padding: "0 18px", background: "#FFFFFF", color: "#2A140E", fontSize: 11, fontWeight: 700, borderRadius: 999, textTransform: "uppercase", letterSpacing: 0.8, border: "1px solid var(--ink-100)", boxShadow: "var(--sh-sm)", lineHeight: 1, boxSizing: "border-box" } }, lang === "ar" ? "عام" : "Public"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.85, rotate: -8 }, whileHover: { y: -2, scale: 1.05 }, transition: springBouncy, className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, background: "#FFFFFF", boxShadow: "var(--sh-sm)", color: "var(--ink-900)" }, onClick: handleShare }, /* @__PURE__ */ React.createElement(IconShare, null)), globalState.user && data.host_id === globalState.user.partner_id && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, whileHover: { y: -2 }, className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, background: "#FFFFFF", boxShadow: "var(--sh-sm)", color: "var(--ink-900)" }, onClick: () => setShowGuestList(true) }, /* @__PURE__ */ React.createElement(IconUsers, null)), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9, rotate: 20 }, whileHover: { rotate: 15 }, className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0, background: "#FFFFFF", boxShadow: "var(--sh-sm)", color: "var(--ink-900)" }, onClick: () => nav("/event/" + routeParams.id + "/settings") }, /* @__PURE__ */ React.createElement(IconGear, null))))), /* @__PURE__ */ React.createElement("div", { style: { padding: "0 20px 220px", marginTop: 24, position: "relative", zIndex: 6 } }, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { type: "spring", stiffness: 220, damping: 26, delay: 0.15 }, style: { padding: 22 } }, /* @__PURE__ */ React.createElement(motion.h1, { className: "byalah-display-bold", style: { fontSize: 32, margin: "0 0 14px", color: "var(--ink-900)", lineHeight: 1.05, perspective: 800 } }, /* @__PURE__ */ React.createElement(WordReveal, { text: (data.name || "").replace("[mock] ", ""), delay: 0.3, stagger: 0.07 })), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.4 }, style: { display: "flex", alignItems: "center", gap: 14, color: "#5A3A31", fontSize: 13, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement(IconClock, null), " ", data.start || "TBD"), data.location && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5 } }, /* @__PURE__ */ React.createElement(IconMap, null), " ", data.location), data.city && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 5 } }, data.city_emoji, " ", data.city))), data.hosts && data.hosts.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "👑 ", lang === "ar" ? "يستضيفها" : "Hosted by"), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: "4px 18px" } }, data.hosts.map((h, i) => /* @__PURE__ */ React.createElement(motion.div, { key: h.id, className: "byalah-host-row", initial: { opacity: 0, x: -16 }, animate: { opacity: 1, x: 0 }, transition: { delay: 0.15 + i * 0.08, type: "spring", stiffness: 260, damping: 22 } }, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-host-avatar", whileHover: { scale: 1.1, rotate: 4 }, transition: springBouncy }, /* @__PURE__ */ React.createElement("img", { src: h.avatar_url || "/web/image/res.partner/" + h.id + "/image_512", alt: "", onError: (e) => {
      e.target.style.display = "none";
      e.target.parentElement.textContent = (h.name || "?").charAt(0).toUpperCase();
    } })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-host-name" }, h.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-host-role" }, h.is_main ? lang === "ar" ? "مضيف" : "Host" : lang === "ar" ? "مضيف مشارك" : "Co-host")))))), data.description && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "✨ ", lang === "ar" ? "الأجواء" : "The vibe"), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, className: "byalah-glass", style: { padding: 18, color: "#2A140E", lineHeight: 1.6, fontSize: 14 }, dangerouslySetInnerHTML: { __html: data.description } })), (data.location || data.address || data.city) && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "📍 ", lang === "ar" ? "الموقع" : "Location"), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: 18, display: "flex", gap: 14, alignItems: "flex-start" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 44, borderRadius: 22, background: "var(--coral-500)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(IconMap, null)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, data.location && /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-900)", fontSize: 15, fontWeight: 700, marginBottom: 4 } }, data.location), data.address && /* @__PURE__ */ React.createElement("div", { style: { color: "#5A3A31", fontSize: 13, marginBottom: 4 } }, data.address), data.city && /* @__PURE__ */ React.createElement("div", { style: { color: "#8A6A5F", fontSize: 12 } }, data.city_emoji, " ", data.city)))), (data.dress_code || data.playlist_url || data.link_url || data.cost_per_person || data.capacity > 0 || data.rsvp_deadline) && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "📋 ", lang === "ar" ? "التفاصيل" : "Details"), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: 6 } }, data.capacity > 0 && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconUsers, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, "Capacity"), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-900)", fontSize: 14, fontWeight: 600 } }, data.capacity)), data.cost_per_person && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconCash, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, "Cost"), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-900)", fontSize: 14, fontWeight: 600 } }, data.cost_per_person)), data.rsvp_deadline && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconHourglass, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, "RSVP by"), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-900)", fontSize: 14, fontWeight: 600 } }, data.rsvp_deadline)), data.dress_code && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconTshirt, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, lang === "ar" ? "الزي" : "Dress code"), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-900)", fontSize: 14, fontWeight: 600, textAlign: "end", maxWidth: "60%" } }, data.dress_code)), data.playlist_url && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconMusic, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, "Playlist"), /* @__PURE__ */ React.createElement("a", { href: data.playlist_url, target: "_blank", rel: "noopener", style: { color: "var(--coral-600)", fontSize: 12, fontWeight: 700, textDecoration: "none" } }, "Open →")), data.link_url && /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconLink, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, "Link"), /* @__PURE__ */ React.createElement("a", { href: data.link_url, target: "_blank", rel: "noopener", style: { color: "var(--coral-600)", fontSize: 12, fontWeight: 700, textDecoration: "none" } }, "Open →")))), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "🎉 ", lang === "ar" ? "قائمة الضيوف" : "Guest list", /* @__PURE__ */ React.createElement("span", { style: { color: "#8A6A5F", fontWeight: 500, marginInlineStart: "auto", textTransform: "none", letterSpacing: 0 } }, /* @__PURE__ */ React.createElement(AnimatedNumber, { value: counts.going }), " ", lang === "ar" ? "سيحضر" : "going", " · ", /* @__PURE__ */ React.createElement(AnimatedNumber, { value: counts.maybe }), " ", lang === "ar" ? "ربّما" : "maybe")), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", marginBottom: goingGuests.length > 0 ? 14 : 0 } }, goingGuests.slice(0, 6).map((g, i) => /* @__PURE__ */ React.createElement(motion.div, { key: g.id + "-" + i, initial: { opacity: 0, x: -10, scale: 0.6 }, animate: { opacity: 1, x: 0, scale: 1 }, transition: { delay: i * 0.06, type: "spring", stiffness: 280, damping: 22 }, style: { marginLeft: i === 0 ? 0 : -14, zIndex: 6 - i }, whileHover: { y: -4, zIndex: 20 } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-guest-avatar" }, /* @__PURE__ */ React.createElement("img", { src: g.avatar_url || "/web/image/res.partner/" + g.id + "/image_256", alt: "", onError: (e) => {
      e.target.style.display = "none";
    } })))), goingGuests.length > 6 && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.6 }, animate: { opacity: 1, scale: 1 }, transition: { delay: 0.4, type: "spring" }, style: { marginLeft: -14, width: 42, height: 42, borderRadius: 21, background: "var(--ink-900)", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--cream-100)", fontSize: 12, fontWeight: 700 } }, "+", goingGuests.length - 6)), /* @__PURE__ */ React.createElement(AnimatePresence, { initial: false }, showAllGuests && /* @__PURE__ */ React.createElement(motion.div, { initial: { height: 0, opacity: 0 }, animate: { height: "auto", opacity: 1 }, exit: { height: 0, opacity: 0 }, style: { overflow: "hidden" } }, visibleGuests.map((g, i) => /* @__PURE__ */ React.createElement(motion.div, { key: g.id + "-row-" + i, initial: { opacity: 0, x: -10 }, animate: { opacity: 1, x: 0 }, transition: { delay: i * 0.03 }, className: "byalah-guest-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-guest-avatar" }, /* @__PURE__ */ React.createElement("img", { src: g.avatar_url || "/web/image/res.partner/" + g.id + "/image_256", alt: "" })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, color: "#2A140E", fontSize: 14, fontWeight: 600 } }, g.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "#8A6A5F", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5 } }, g.state))))), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: () => setShowAllGuests(!showAllGuests), style: { marginTop: 10, width: "100%", background: "var(--cream-100)", border: "1px solid var(--ink-100)", color: "var(--ink-900)", borderRadius: 12, padding: "10px 14px", fontSize: 12, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" } }, showAllGuests ? lang === "ar" ? "إخفاء القائمة" : "Hide guest list" : lang === "ar" ? "عرض كل الضيوف" : "View all guests")), data.activity && data.activity.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "⚡ ", lang === "ar" ? "النشاط" : "Activity"), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: 14 } }, data.activity.slice(0, 6).map((a, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, initial: { opacity: 0, x: -14 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true }, transition: { delay: i * 0.06, type: "spring", stiffness: 240, damping: 22 }, style: { display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < Math.min(data.activity.length, 6) - 1 ? "1px solid rgba(58,31,92,0.4)" : "none" } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-guest-avatar", style: { width: 36, height: 36 } }, /* @__PURE__ */ React.createElement("img", { src: a.avatar_url || "/web/image/res.partner/" + a.partner_id + "/image_256", alt: "" })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, fontSize: 13, color: "#5A3A31" } }, /* @__PURE__ */ React.createElement("strong", { style: { color: "#2A140E" } }, a.name), " ", a.verb), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 16 } }, a.state === "going" ? "🎉" : a.state === "maybe" ? "🤔" : "😞"))))), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-section-header", initial: { opacity: 0, x: -10 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } }, "💬 ", lang === "ar" ? "التعليقات" : "Comments", " ", /* @__PURE__ */ React.createElement("span", { style: { color: "#8A6A5F", fontWeight: 500, marginInlineStart: "auto", textTransform: "none", letterSpacing: 0 } }, comments.length)), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 14 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { padding: "14px 16px" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, marginBottom: comments.length > 0 ? 14 : 0 } }, /* @__PURE__ */ React.createElement("input", { value: commentText, onChange: (e) => setCommentText(e.target.value), onKeyDown: (e) => {
      if (e.key === "Enter") sendComment();
    }, placeholder: lang === "ar" ? "أضف تعليقاً..." : "Add a comment…", style: { flex: 1, background: "#FFFFFF", border: "1.5px solid var(--ink-100)", borderRadius: 12, padding: "10px 14px", color: "var(--ink-900)", fontSize: 14, fontFamily: "inherit", outline: "none" } }), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: sendComment, disabled: commentSending || !commentText.trim(), style: { background: "var(--coral-500)", color: "#FFF", border: "none", borderRadius: 12, padding: "0 18px", fontSize: 12, fontWeight: 700, cursor: "pointer", opacity: commentText.trim() ? 1 : 0.5, boxShadow: "var(--sh-pop)" } }, lang === "ar" ? "إرسال" : "Send")), /* @__PURE__ */ React.createElement(AnimatePresence, { initial: false }, comments.map((c, i) => /* @__PURE__ */ React.createElement(motion.div, { key: c.id || i, initial: { opacity: 0, y: -10, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, x: -20 }, transition: { delay: i * 0.04, type: "spring", stiffness: 280, damping: 22 }, className: "byalah-comment-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-guest-avatar", style: { width: 36, height: 36 } }, /* @__PURE__ */ React.createElement("img", { src: c.avatar_url || "/web/image/res.partner/" + (c.author_id || 1) + "/image_256", alt: "", onError: (e) => {
      e.target.style.display = "none";
    } })), /* @__PURE__ */ React.createElement("div", { className: "byalah-comment-bubble" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-comment-author" }, c.author_name), /* @__PURE__ */ React.createElement("div", { className: "byalah-comment-body" }, c.body))))), comments.length === 0 && /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", color: "#8A6A5F", fontSize: 12, padding: "8px 0" } }, lang === "ar" ? "كن أول من يقول شيئًا ✨" : "Be the first to say something ✨"))), /* @__PURE__ */ React.createElement("div", { className: "byalah-rsvp-dock" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-rsvp-dock-row" }, rsvpOptions.map((r) => /* @__PURE__ */ React.createElement(motion.button, { key: r.state, whileTap: { scale: 0.85 }, whileHover: { y: -6, scale: 1.06 }, animate: myRsvp === r.state ? { scale: [1, 1.18, 1], rotate: [0, -8, 8, 0] } : {}, transition: myRsvp === r.state ? { duration: 0.65, type: "spring", stiffness: 240, damping: 12 } : springBouncy, onClick: () => handleRsvp(r.state), disabled: loading, className: "byalah-rsvp-circle", style: { background: r.bg, boxShadow: myRsvp === r.state ? "inset 0 0 0 3px #FFF, 0 18px 50px " + r.shadow + ", 0 6px 18px rgba(74,22,13,0.20)" : "0 14px 38px " + r.shadow + ", 0 6px 18px rgba(74,22,13,0.18)", color: r.state === "no" ? "#2A140E" : "#FFF" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 38, lineHeight: 1 } }, r.emoji), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, fontWeight: 800, marginTop: 6, textShadow: r.state !== "no" ? "0 1px 4px rgba(0,0,0,0.55)" : "none" } }, r.label))))), /* @__PURE__ */ React.createElement(AnimatePresence, null, flyUpFor && flyUpEmoji && /* @__PURE__ */ React.createElement("div", { key: flyUpKey, style: { position: "fixed", bottom: 90, left: flyUpFor === "going" ? "25%" : flyUpFor === "maybe" ? "50%" : "75%", transform: "translateX(-50%)", pointerEvents: "none", zIndex: 95 } }, Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, initial: { x: 0, y: 0, opacity: 1, scale: 0.5 }, animate: { x: (i - 2.5) * 22, y: -120, opacity: [1, 1, 0], scale: [0.5, 1.3, 0.9] }, exit: { opacity: 0 }, transition: { duration: 1.2, ease: "easeOut" }, style: { position: "absolute", fontSize: 28 + i % 3 * 4 } }, flyUpEmoji)))), /* @__PURE__ */ React.createElement(AnimatePresence, null, shareToast && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -18, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -18, scale: 0.9 }, transition: springBouncy, style: { position: "fixed", top: 78, left: "50%", transform: "translateX(-50%)", zIndex: 400, background: "var(--coral-500)", color: "#FFF", fontSize: 13, fontWeight: 700, padding: "12px 22px", borderRadius: 999, boxShadow: "var(--sh-pop)", border: "1px solid rgba(255,255,255,0.25)", display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement(IconShare, null), " ", shareToast)), /* @__PURE__ */ React.createElement(AnimatePresence, null, showGuestList && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setShowGuestList(false), style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.55)", backdropFilter: "blur(8px)", zIndex: 220 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", stiffness: 280, damping: 30 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 480, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, height: "88dvh", display: "flex", flexDirection: "column", zIndex: 221 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "12px auto 8px" } }), /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 18px 0", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: "var(--ink-900)" } }, lang === "ar" ? "قائمة المدعوين" : "Guest list", " ", invites && invites.length ? "(" + invites.length + ")" : ""), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => setShowGuestList(false), style: { width: 36, height: 36, borderRadius: 18, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 16 } }, "×")), /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 18px", display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: () => {
      setPendingGuests([]);
      setShowAddGuest(true);
    }, style: { flex: 1, padding: "12px", borderRadius: 14, border: "1.5px solid var(--ink-300)", background: "#FFFFFF", color: "var(--ink-900)", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" } }, "+ ", lang === "ar" ? "إضافة" : "Add guests"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: shareToAll, disabled: !invites || !invites.length, style: { flex: 1, padding: "12px", borderRadius: 14, border: "none", background: invites && invites.length ? "var(--coral-500)" : "var(--ink-300)", color: "#FFFFFF", fontSize: 13, fontWeight: 700, cursor: invites && invites.length ? "pointer" : "not-allowed", fontFamily: "inherit", boxShadow: "var(--sh-pop)" } }, "↗ ", lang === "ar" ? "إرسال للكل" : "Share to all")), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "6px 18px 18px" } }, !invites ? /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", color: "var(--ink-500)", padding: 28, fontSize: 13 } }, t(lang, "common.loading")) : invites.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { textAlign: "center", padding: 28, color: "var(--ink-500)", fontSize: 13 } }, lang === "ar" ? "لا يوجد مدعوون بعد. أضف من جهات الاتصال أو يدويًا." : "No guests yet. Add from your contacts or manually.") : invites.map((inv) => {
      const initial = (inv.name || inv.phone || "?").trim().charAt(0).toUpperCase();
      const statusColor = inv.status === "going" ? "#4E9D6C" : inv.status === "maybe" ? "#F5B84A" : inv.status === "declined" ? "#D43F3F" : inv.status === "opened" ? "#7B3F6B" : "var(--ink-300)";
      const statusLabel = { going: lang === "ar" ? "سيحضر" : "Going", maybe: lang === "ar" ? "ربما" : "Maybe", declined: lang === "ar" ? "لن يحضر" : "Declined", opened: lang === "ar" ? "فتح" : "Opened", pending: lang === "ar" ? "لم يفتح" : "Pending" }[inv.status || "pending"];
      return /* @__PURE__ */ React.createElement(motion.div, { key: inv.id, initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, style: { display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: "#FFFFFF", borderRadius: 14, border: "1px solid var(--ink-100)", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 38, height: 38, borderRadius: 19, background: "var(--coral-100)", color: "var(--coral-700)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, flexShrink: 0 } }, initial), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, color: "var(--ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, inv.name || (lang === "ar" ? "بدون اسم" : "No name")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, inv.phone || ""), /* @__PURE__ */ React.createElement("div", { style: { display: "inline-block", marginTop: 4, padding: "2px 8px", borderRadius: 999, fontSize: 10, fontWeight: 700, color: "#FFFFFF", background: statusColor, letterSpacing: 0.4, textTransform: "uppercase" } }, statusLabel)), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: () => shareToOne(inv), style: { width: 38, height: 38, borderRadius: 19, border: "none", background: "var(--coral-500)", color: "#FFFFFF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }, "aria-label": "share" }, /* @__PURE__ */ React.createElement(IconShare, null)));
    })))), showAddGuest && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => {
      if (!guestBusy) setShowAddGuest(false);
    }, style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.65)", backdropFilter: "blur(10px)", zIndex: 240 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", stiffness: 280, damping: 30 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 480, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: "90dvh", overflowY: "auto", zIndex: 241, padding: "12px 18px 22px" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "0 auto 14px" } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: "var(--ink-900)" } }, lang === "ar" ? "إضافة مدعوين" : "Add guests"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => {
      if (!guestBusy) setShowAddGuest(false);
    }, style: { width: 36, height: 36, borderRadius: 18, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 16 } }, "×")), hasContactPicker && /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: pickFromContacts, style: { width: "100%", padding: "14px", borderRadius: 14, border: "1.5px dashed var(--coral-500)", background: "var(--coral-50)", color: "var(--coral-700)", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", marginBottom: 14 } }, "📇 ", lang === "ar" ? "اختر من جهات الاتصال" : "Pick from contacts"), !hasContactPicker && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-500)", background: "var(--peach-100)", padding: "10px 12px", borderRadius: 10, marginBottom: 12 } }, lang === "ar" ? "iOS لا يدعم اختيار جهات الاتصال من المتصفح. أضف يدويًا أدناه أو افتح هذه الصفحة على Android للاختيار من الدليل." : "iOS Safari doesn't expose your contacts to web apps. Add manually below, or open this page in Android Chrome to pick from your contact list."), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8 } }, lang === "ar" ? "أضف يدويًا" : "Add manually"), /* @__PURE__ */ React.createElement("input", { className: "byalah-input", placeholder: lang === "ar" ? "الاسم" : "Name", value: newGuestName, onChange: (e) => setNewGuestName(e.target.value), style: { width: "100%", marginBottom: 8 } }), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "110px 1fr auto", gap: 8, marginBottom: 6 } }, /* @__PURE__ */ React.createElement("select", { value: newGuestDial, onChange: (e) => setNewGuestDial(e.target.value), className: "byalah-input", style: { padding: "0 8px", fontFamily: "inherit", fontSize: 14, background: "#FFFFFF", cursor: "pointer" } }, GUEST_DIAL_CODES.map((d) => /* @__PURE__ */ React.createElement("option", { key: d.code, value: d.code }, d.label))), /* @__PURE__ */ React.createElement("input", { className: "byalah-input", type: "tel", inputMode: "tel", placeholder: "599961664", value: newGuestPhone, onChange: (e) => setNewGuestPhone(e.target.value) }), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: addPendingManually, style: { padding: "0 14px", borderRadius: 12, border: "none", background: "var(--coral-500)", cursor: "pointer", fontWeight: 700, color: "#FFFFFF", fontFamily: "inherit" } }, "+")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-500)", marginBottom: 12 } }, lang === "ar" ? "أدخل الرقم بدون مفتاح الدولة (مثال: 599961664). سنضيف المفتاح تلقائيًا." : "Enter the number without the country code (e.g. 599961664). We add the dial code for you."), pendingGuests.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 6, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 8 } }, lang === "ar" ? "سيُضاف" : "Will be added", " (", pendingGuests.length, ")"), pendingGuests.map((g, idx) => /* @__PURE__ */ React.createElement("div", { key: idx, style: { display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", background: "#FFFFFF", borderRadius: 10, border: "1px solid var(--ink-100)", marginBottom: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, fontSize: 13, color: "var(--ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, g.name || "(no name)", " ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--ink-500)" } }, g.phone || "")), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => removePending(idx), style: { width: 28, height: 28, borderRadius: 14, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 14 } }, "×")))), guestErr && /* @__PURE__ */ React.createElement("div", { className: "byalah-error", style: { marginTop: 6 } }, guestErr), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: submitGuests, disabled: guestBusy || !pendingGuests.length, style: { width: "100%", marginTop: 8, padding: "14px", borderRadius: 14, border: "none", background: guestBusy || !pendingGuests.length ? "var(--ink-300)" : "var(--coral-500)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: guestBusy || !pendingGuests.length ? "not-allowed" : "pointer", fontFamily: "inherit", boxShadow: "var(--sh-pop)" } }, guestBusy ? "…" : lang === "ar" ? "حفظ المدعوين" : "Save " + (pendingGuests.length ? pendingGuests.length + " guest" + (pendingGuests.length > 1 ? "s" : "") : "guests"))))));
  }
  return Component;
}();
PAGES.CreateEvent = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState, api: api2 }) {
    const [lang] = useLang(globalState, setGlobalState);
    const dirAttr = lang === "ar" ? "rtl" : "ltr";
    const textAlignDir = lang === "ar" ? "right" : "left";
    const TITLE_FONTS = [
      { key: "fraunces", label: "Fraunces", family: "'Fraunces', Georgia, serif", script: "en" },
      { key: "playfair", label: "Playfair", family: "'Playfair Display', Georgia, serif", script: "en" },
      { key: "dm_serif", label: "DM Serif", family: "'DM Serif Display', Georgia, serif", script: "en" },
      { key: "bodoni", label: "Bodoni", family: "'Bodoni Moda', Georgia, serif", script: "en" },
      { key: "inter", label: "Inter", family: "'Inter', system-ui, sans-serif", script: "en" },
      { key: "cinzel", label: "Cinzel", family: "'Cinzel', serif", script: "en" },
      { key: "cormorant", label: "Cormorant", family: "'Cormorant Garamond', serif", script: "en" },
      { key: "marcellus", label: "Marcellus", family: "'Marcellus', serif", script: "en" },
      { key: "libre_bodoni", label: "Libre Bodoni", family: "'Libre Bodoni', serif", script: "en" },
      { key: "abril", label: "Abril", family: "'Abril Fatface', display", script: "en" },
      { key: "yeseva", label: "Yeseva", family: "'Yeseva One', display", script: "en" },
      { key: "lobster", label: "Lobster", family: "'Lobster', display", script: "en" },
      { key: "pacifico", label: "Pacifico", family: "'Pacifico', cursive", script: "en" },
      { key: "great_vibes", label: "Great Vibes", family: "'Great Vibes', cursive", script: "en" },
      { key: "italianno", label: "Italianno", family: "'Italianno', cursive", script: "en" },
      { key: "pinyon", label: "Pinyon", family: "'Pinyon Script', cursive", script: "en" },
      { key: "sacramento", label: "Sacramento", family: "'Sacramento', cursive", script: "en" },
      { key: "allura", label: "Allura", family: "'Allura', cursive", script: "en" },
      { key: "tangerine", label: "Tangerine", family: "'Tangerine', cursive", script: "en" },
      { key: "dancing", label: "Dancing", family: "'Dancing Script', cursive", script: "en" },
      { key: "parisienne", label: "Parisienne", family: "'Parisienne', cursive", script: "en" },
      { key: "alex_brush", label: "Alex Brush", family: "'Alex Brush', cursive", script: "en" },
      { key: "thmanyah_serif", label: "ثمانية دسبلي", family: "'Thmanyah Serif Display', serif", script: "ar" },
      { key: "thmanyah_sans", label: "ثمانية سانس", family: "'Thmanyah Sans', sans-serif", script: "ar" },
      { key: "amiri", label: "أميري", family: "'Amiri', 'Tajawal', serif", script: "ar" },
      { key: "aref", label: "عارف رقعة", family: "'Aref Ruqaa', serif", script: "ar" },
      { key: "aref_ink", label: "رقعة حبر", family: "'Aref Ruqaa Ink', serif", script: "ar" },
      { key: "reem_kufi", label: "ريم كوفي", family: "'Reem Kufi', serif", script: "ar" },
      { key: "reem_kufi_fun", label: "ريم لعوب", family: "'Reem Kufi Fun', serif", script: "ar" },
      { key: "el_messiri", label: "المصيري", family: "'El Messiri', serif", script: "ar" },
      { key: "jomhuria", label: "جمهورية", family: "'Jomhuria', display", script: "ar" },
      { key: "rakkas", label: "رقّاص", family: "'Rakkas', display", script: "ar" },
      { key: "lalezar", label: "لاله‌زار", family: "'Lalezar', cursive", script: "ar" },
      { key: "lemonada", label: "ليمونادا", family: "'Lemonada', cursive", script: "ar" },
      { key: "mirza", label: "ميرزا", family: "'Mirza', serif", script: "ar" },
      { key: "gulzar", label: "گلزار", family: "'Gulzar', serif", script: "ar" },
      { key: "marhey", label: "مرحى", family: "'Marhey', cursive", script: "ar" },
      { key: "cairo", label: "القاهرة", family: "'Cairo', sans-serif", script: "ar" },
      { key: "tajawal", label: "تجوال", family: "'Tajawal', sans-serif", script: "ar" },
      { key: "almarai", label: "المراعي", family: "'Almarai', sans-serif", script: "ar" },
      { key: "lateef", label: "لطيف", family: "'Lateef', serif", script: "ar" },
      { key: "markazi", label: "مركزي", family: "'Markazi Text', serif", script: "ar" },
      { key: "reem_kufi_ink", label: "ريم حبر", family: "'Reem Kufi Ink', serif", script: "ar" },
      { key: "qahiri", label: "قاهري", family: "'Qahiri', serif", script: "ar" },
      { key: "kufam", label: "كوفام", family: "'Kufam', serif", script: "ar" },
      { key: "noto_kufi", label: "نوتو كوفي", family: "'Noto Kufi Arabic', serif", script: "ar" },
      { key: "noto_naskh", label: "نوتو نسخ", family: "'Noto Naskh Arabic', serif", script: "ar" },
      { key: "noto_sans_ar", label: "نوتو سّنس", family: "'Noto Sans Arabic', sans-serif", script: "ar" },
      { key: "noto_nastaliq", label: "نوتو نستعليق", family: "'Noto Nastaliq Urdu', serif", script: "ar" },
      { key: "scheherazade", label: "شهرزاد", family: "'Scheherazade New', serif", script: "ar" },
      { key: "ibm_plex_ar", label: "IBM بلكس", family: "'IBM Plex Sans Arabic', sans-serif", script: "ar" },
      { key: "mada", label: "مدى", family: "'Mada', sans-serif", script: "ar" },
      { key: "changa", label: "شنغا", family: "'Changa', sans-serif", script: "ar" },
      { key: "harmattan", label: "هرمتان", family: "'Harmattan', serif", script: "ar" },
      { key: "vazirmatn", label: "وزيرمتن", family: "'Vazirmatn', sans-serif", script: "ar" },
      { key: "readex", label: "ريدكس", family: "'Readex Pro', sans-serif", script: "ar" }
    ];
    const COVER_CATEGORIES = [
      { key: "engagement", label: { en: "Engagement", ar: "خطوبة" } },
      { key: "dinner", label: { en: "Dinner", ar: "دعوة عشاء" } },
      { key: "birthday_girl", label: { en: "Birthday (Girl)", ar: "ميلاد بنت" } },
      { key: "birthday_boy", label: { en: "Birthday (Boy)", ar: "ميلاد ولد" } },
      { key: "graduation", label: { en: "Graduation", ar: "تخرّج" } },
      { key: "baby", label: { en: "New Baby", ar: "مولود" } },
      { key: "aqeeqah", label: { en: "Aqeeqah", ar: "عقيقة" } },
      { key: "iftar", label: { en: "Iftar", ar: "إفطار" } },
      { key: "memorial", label: { en: "Memorial", ar: "عزاء" } },
      { key: "general", label: { en: "Party", ar: "حفلة" } }
    ];
    const COVER_LIBRARY = [
      { key: "engagement", url: B_content(192761) },
      { key: "engagement", url: B_content(192820) },
      { key: "engagement", url: B_content(192821) },
      { key: "engagement", url: B_content(192822) },
      { key: "engagement", url: B_content(192823) },
      { key: "dinner", url: B_content(192762) },
      { key: "dinner", url: B_content(192816) },
      { key: "dinner", url: B_content(192817) },
      { key: "dinner", url: B_content(192818) },
      { key: "dinner", url: B_content(192819) },
      { key: "birthday_girl", url: B_content(192760) },
      { key: "birthday_girl", url: B_content(192812) },
      { key: "birthday_girl", url: B_content(192813) },
      { key: "birthday_girl", url: B_content(192814) },
      { key: "birthday_girl", url: B_content(192815) },
      { key: "birthday_boy", url: B_content(192763) },
      { key: "birthday_boy", url: B_content(192808) },
      { key: "birthday_boy", url: B_content(192809) },
      { key: "birthday_boy", url: B_content(192810) },
      { key: "birthday_boy", url: B_content(192811) },
      { key: "graduation", url: B_content(192764) },
      { key: "graduation", url: B_content(192828) },
      { key: "graduation", url: B_content(192829) },
      { key: "graduation", url: B_content(192830) },
      { key: "graduation", url: B_content(192831) },
      { key: "baby", url: B_content(192765) },
      { key: "baby", url: B_content(192804) },
      { key: "baby", url: B_content(192805) },
      { key: "baby", url: B_content(192806) },
      { key: "baby", url: B_content(192807) },
      { key: "aqeeqah", url: B_content(192766) },
      { key: "aqeeqah", url: B_content(192800) },
      { key: "aqeeqah", url: B_content(192801) },
      { key: "aqeeqah", url: B_content(192802) },
      { key: "aqeeqah", url: B_content(192803) },
      { key: "iftar", url: B_content(192767) },
      { key: "iftar", url: B_content(192832) },
      { key: "iftar", url: B_content(192833) },
      { key: "iftar", url: B_content(192834) },
      { key: "iftar", url: B_content(192835) },
      { key: "memorial", url: B_content(192768) },
      { key: "memorial", url: B_content(192836) },
      { key: "memorial", url: B_content(192837) },
      { key: "memorial", url: B_content(192838) },
      { key: "memorial", url: B_content(192839) },
      { key: "general", url: B_content(192769) },
      { key: "general", url: B_content(192824) },
      { key: "general", url: B_content(192825) },
      { key: "general", url: B_content(192826) },
      { key: "general", url: B_content(192827) }
    ];
    const CATEGORY_PROMPT_HINTS = {
      engagement: "elegant Arabic engagement invitation, soft watercolor florals and gold leaves, cream paper, romantic, no text",
      dinner: "elegant dinner invitation, sage olive branches, linen texture, sophisticated, minimal, no text",
      birthday_girl: "sweet girl birthday invitation, pink balloons and pastel confetti, dreamy, no text",
      birthday_boy: "playful boy birthday invitation, coral and orange balloons, festive confetti, no text",
      graduation: "elegant graduation invitation, gold laurel wreath on deep navy, congratulatory, no text",
      baby: "soft baby announcement invitation, pastel pink and blue, baby shoes and stars, dreamy, no text",
      aqeeqah: "elegant aqeeqah invitation, gold Islamic arch and arabesque on cream, traditional, no text",
      iftar: "Ramadan iftar invitation, gold crescent moon and lantern on deep purple, warm, festive, no text",
      memorial: "dignified memorial card background, soft grey watercolor, single white rose, subdued, no text",
      general: "festive party invitation background, coral and gold confetti and sparkles, warm, celebratory, no text"
    };
    const [title, setTitle] = React.useState("");
    const [titleFont, setTitleFont] = React.useState(lang === "ar" ? "amiri" : "fraunces");
    const [honoredNames, setHonoredNames] = React.useState("");
    const [arabicBody, setArabicBody] = React.useState("");
    const [startDt, setStartDt] = React.useState("");
    const [location, setLocation] = React.useState("");
    const [address, setAddress] = React.useState("");
    const [cityId, setCityId] = React.useState("");
    const [capacity, setCapacity] = React.useState("");
    const [cost, setCost] = React.useState("");
    const [deadline, setDeadline] = React.useState("");
    const [description, setDescription] = React.useState("");
    const [isPublic, setIsPublic] = React.useState(false);
    const [effect, setEffect] = React.useState("none");
    const [theme, setTheme] = React.useState("warm_sky");
    const DEFAULT_COVER_URL = B_content(192760);
    const DEFAULT_COVER_KEY = "birthday_girl";
    const [coverUrl, setCoverUrl] = React.useState(DEFAULT_COVER_URL);
    const [originalCoverUrl, setOriginalCoverUrl] = React.useState(DEFAULT_COVER_URL);
    const [coverKey, setCoverKey] = React.useState(DEFAULT_COVER_KEY);
    const [manuallyEdited, setManuallyEdited] = React.useState(false);
    const [textShapes, setTextShapes] = React.useState([]);
    const [showGenText, setShowGenText] = React.useState(false);
    const [gtTone, setGtTone] = React.useState("elegant");
    const [gtLoading, setGtLoading] = React.useState(false);
    const [gtError, setGtError] = React.useState(null);
    const SUBTITLE_BY_CATEGORY = {
      engagement: { en: "ENGAGEMENT", ar: "حفل خطوبة" },
      dinner: { en: "DINNER", ar: "دعوة عشاء" },
      birthday_girl: { en: "BIRTHDAY PARTY", ar: "حفلة ميلاد" },
      birthday_boy: { en: "BIRTHDAY PARTY", ar: "حفلة ميلاد" },
      graduation: { en: "GRADUATION", ar: "حفل تخرج" },
      baby: { en: "NEW BABY", ar: "مولود جديد" },
      aqeeqah: { en: "AQEEQAH", ar: "عقيقة" },
      iftar: { en: "IFTAR", ar: "إفطار" },
      memorial: { en: "IN MEMORY", ar: "تأبين" },
      general: { en: "INVITATION", ar: "دعوة" }
    };
    const [coverAttId, setCoverAttId] = React.useState(null);
    const [coverB64, setCoverB64] = React.useState(null);
    const [addons, setAddons] = React.useState([]);
    const [addonValues, setAddonValues] = React.useState({});
    const [activeBottomPanel, setActiveBottomPanel] = React.useState(null);
    const [showSuccess, setShowSuccess] = React.useState(false);
    const [showBurst, setShowBurst] = React.useState(false);
    const [aiLoading, setAiLoading] = React.useState(null);
    const [aiError, setAiError] = React.useState(null);
    const [copyOpts, setCopyOpts] = React.useState(null);
    const [aiRemaining, setAiRemaining] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    const [showImagePicker, setShowImagePicker] = React.useState(false);
    const [imgCategory, setImgCategory] = React.useState("all");
    const [showGenerate, setShowGenerate] = React.useState(false);
    const [aiPrompt, setAiPrompt] = React.useState("");
    const [aiResult, setAiResult] = React.useState(null);
    const fileInputRef = React.useRef(null);
    const refFileRef = React.useRef(null);
    const uploadInPickerRef = React.useRef(null);
    React.useEffect(() => {
      if (!globalState.user) {
        api2.get("me").then((res) => {
          if (res && res.ok && res.user) setGlobalState({ ...globalState, user: res.user });
          else window.location.hash = "#/signin";
        }).catch(() => {
          window.location.hash = "#/signin";
        });
      }
    }, []);
    const [pinturaReady, setPinturaReady] = React.useState(!!window._pintura);
    React.useEffect(() => {
      if (window._pintura) {
        setPinturaReady(true);
        return;
      }
      if (!document.querySelector("link[data-pintura-css]")) {
        const l = document.createElement("link");
        l.rel = "stylesheet";
        l.href = "https://esm.sh/@pqina/pintura@8/pintura.css";
        l.dataset.pinturaCss = "1";
        document.head.appendChild(l);
      }
      import("https://esm.sh/@pqina/pintura@8").then((m) => {
        window._pintura = m;
        setPinturaReady(true);
      }).catch((err) => {
        console.error("Pintura load failed", err);
      });
    }, []);
    const loadImage = (url) => new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = (err) => reject(err);
      im.src = url;
    });
    const sampleZoneBrightness = async (imageUrl) => {
      try {
        const img = await loadImage(imageUrl);
        const W = img.naturalWidth || 1024;
        const H = img.naturalHeight || 1366;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const sample = (yStart, yEnd) => {
          const x = Math.max(0, Math.floor(W * 0.1));
          const w = Math.max(1, Math.floor(W * 0.8));
          const y = Math.max(0, Math.floor(H * yStart));
          const h = Math.max(1, Math.floor(H * (yEnd - yStart)));
          const data = ctx.getImageData(x, y, w, h).data;
          let sum = 0;
          for (let i = 0; i < data.length; i += 4) {
            sum += 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          }
          const px = data.length / 4;
          return px > 0 ? sum / px / 255 : 0.7;
        };
        return {
          top: Number(sample(0.06, 0.4).toFixed(3)),
          middle: Number(sample(0.44, 0.66).toFixed(3)),
          bottom: Number(sample(0.7, 0.94).toFixed(3))
        };
      } catch (e) {
        return null;
      }
    };
    const fetchAsDataUrl = async (url) => {
      if (!url) return url;
      if (url.startsWith("data:")) return url;
      if (typeof window !== "undefined") {
        window._stickerCache = window._stickerCache || {};
        if (window._stickerCache[url]) return window._stickerCache[url];
      }
      try {
        const resp = await fetch(url, { credentials: "same-origin" });
        if (!resp.ok) return url;
        const blob = await resp.blob();
        const dataUrl = await new Promise((resolve, reject) => {
          const fr = new FileReader();
          fr.onload = () => resolve(fr.result);
          fr.onerror = reject;
          fr.readAsDataURL(blob);
        });
        if (typeof window !== "undefined") window._stickerCache[url] = dataUrl;
        return dataUrl;
      } catch (e) {
        return url;
      }
    };
    const computeAnnotations = (W, H, titleText, fontFamily, langCode, key) => {
      const trimmed = (titleText || "").trim();
      if (!trimmed) return [];
      let titlePx = Math.max(40, Math.min(96, Math.round(W * 0.075)));
      const off = document.createElement("canvas").getContext("2d");
      off.font = "700 " + titlePx + "px " + fontFamily;
      while (off.measureText(trimmed).width > W * 0.86 && titlePx > 28) {
        titlePx -= 4;
        off.font = "700 " + titlePx + "px " + fontFamily;
      }
      return [{
        id: "evt-title",
        x: Math.round(W * 0.05),
        y: Math.round(H * 0.12),
        width: Math.round(W * 0.9),
        height: Math.round(H * 0.1),
        text: trimmed,
        fontFamily,
        fontSize: titlePx,
        fontWeight: 700,
        textAlign: "center",
        color: [58 / 255, 38 / 255, 32 / 255]
      }];
    };
    const wrapTextLines = (ctx, text, maxWidth) => {
      if (!text) return [""];
      const paragraphs = String(text).split(/\r?\n/);
      const lines = [];
      for (const para of paragraphs) {
        const words = para.split(/\s+/).filter(Boolean);
        if (!words.length) {
          lines.push("");
          continue;
        }
        let cur = "";
        for (const w of words) {
          const test = cur ? cur + " " + w : w;
          if (ctx.measureText(test).width > maxWidth && cur) {
            lines.push(cur);
            cur = w;
          } else {
            cur = test;
          }
        }
        if (cur) lines.push(cur);
      }
      return lines;
    };
    const colorToCss = (c) => {
      if (!c) return "#3A2620";
      if (typeof c === "string") return c;
      if (Array.isArray(c)) {
        const max = c[0] <= 1 && c[1] <= 1 && c[2] <= 1 ? 255 : 1;
        return "rgb(" + Math.round(c[0] * max) + "," + Math.round(c[1] * max) + "," + Math.round(c[2] * max) + ")";
      }
      return "#3A2620";
    };
    const composeLandscapeOG = async (sourceUrl) => {
      if (!sourceUrl) return null;
      try {
        const img = await loadImage(sourceUrl);
        const W = 1200, H = 630;
        const canvas = document.createElement("canvas");
        canvas.width = W;
        canvas.height = H;
        const ctx = canvas.getContext("2d");
        const grad = ctx.createLinearGradient(0, 0, W, H);
        grad.addColorStop(0, "#FAE7D4");
        grad.addColorStop(0.5, "#FFD4C2");
        grad.addColorStop(1, "#FFE0CD");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
        const vg = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, W * 0.7);
        vg.addColorStop(0, "rgba(255,255,255,0)");
        vg.addColorStop(1, "rgba(74,22,13,0.10)");
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, W, H);
        const ar = (img.naturalWidth || 1024) / (img.naturalHeight || 1366);
        const targetH = H - 80;
        const targetW = targetH * ar;
        const dx = Math.round((W - targetW) / 2);
        const dy = 40;
        ctx.shadowColor = "rgba(74,22,13,0.32)";
        ctx.shadowBlur = 32;
        ctx.shadowOffsetY = 14;
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(dx, dy, targetW, targetH);
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
        ctx.drawImage(img, dx, dy, targetW, targetH);
        return canvas.toDataURL("image/jpeg", 0.86);
      } catch (e) {
        return null;
      }
    };
    const composeFromShapes = async (sourceUrl, shapes) => {
      const fontNames = /* @__PURE__ */ new Set();
      (shapes || []).forEach((s) => {
        if (s.fontFamily) fontNames.add((s.fontFamily.split(",")[0] || "").replace(/'/g, "").trim());
      });
      for (const fn of fontNames) {
        try {
          await document.fonts.load('700 96px "' + fn + '"');
        } catch (e) {
        }
      }
      const img = await loadImage(sourceUrl);
      const W = img.naturalWidth || 1024;
      const H = img.naturalHeight || 1366;
      const canvas = document.createElement("canvas");
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);
      for (const s of shapes || []) {
        const stickerSrc = s && (s.src || s.backgroundImage);
        if (!stickerSrc) continue;
        try {
          const stickerImg = await loadImage(stickerSrc);
          ctx.save();
          const cx = (s.x || 0) + (s.width || 200) / 2;
          const cy = (s.y || 0) + (s.height || 200) / 2;
          ctx.translate(cx, cy);
          if (s.rotate) ctx.rotate(s.rotate * Math.PI / 180);
          ctx.drawImage(stickerImg, -(s.width || 200) / 2, -(s.height || 200) / 2, s.width || 200, s.height || 200);
          ctx.restore();
        } catch (e) {
        }
      }
      for (const s of shapes || []) {
        if (!s || !s.text) continue;
        const fs = s.fontSize || 32;
        const fw = s.fontWeight || 600;
        const ff = s.fontFamily || "sans-serif";
        ctx.font = fw + " " + (s.italic ? "italic " : "") + fs + "px " + ff;
        ctx.fillStyle = colorToCss(s.color || s.fontColor);
        ctx.textAlign = s.textAlign || "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = s.id === "evt-title" ? "rgba(255,255,255,0.55)" : "transparent";
        ctx.shadowBlur = s.id === "evt-title" ? 18 : 0;
        const cx = (s.x || 0) + (s.width || W * 0.8) / 2;
        const cy = (s.y || 0) + (s.height || fs * 1.4) / 2;
        const maxW = (s.width || W * 0.86) - 12;
        const lines = wrapTextLines(ctx, s.text, maxW);
        const lineH = fs * 1.18;
        const startY = cy - (lines.length - 1) * lineH / 2;
        lines.forEach((ln, i) => ctx.fillText(ln, s.textAlign === "left" ? s.x + 6 : s.textAlign === "right" ? s.x + s.width - 6 : cx, startY + i * lineH));
      }
      ctx.shadowBlur = 0;
      return canvas.toDataURL("image/jpeg", 0.92);
    };
    const titleComposeRef = React.useRef(0);
    React.useEffect(() => {
      if (manuallyEdited) return;
      const trimmed = (title || "").trim();
      if (!trimmed) {
        setTextShapes([]);
        return;
      }
      const myToken = ++titleComposeRef.current;
      const t2 = setTimeout(async () => {
        try {
          const im = await loadImage(originalCoverUrl);
          if (myToken !== titleComposeRef.current) return;
          const shapes = computeAnnotations(im.naturalWidth || 1024, im.naturalHeight || 1366, trimmed, currentFont.family, lang, coverKey);
          setTextShapes(shapes);
        } catch (err) {
          console.error("shape compute failed", err);
        }
      }, 700);
      return () => clearTimeout(t2);
    }, [title, titleFont, lang, coverKey, originalCoverUrl, manuallyEdited]);
    React.useEffect(() => {
      let cancelled = false;
      (async () => {
        try {
          if (!originalCoverUrl) return;
          const composed = textShapes && textShapes.length ? await composeFromShapes(originalCoverUrl, textShapes) : originalCoverUrl;
          if (cancelled) return;
          setCoverUrl(composed);
          setCoverAttId(null);
          setCoverB64(composed.startsWith("data:") ? composed.split(",")[1] : null);
        } catch (err) {
          console.error("display compose failed", err);
        }
      })();
      return () => {
        cancelled = true;
      };
    }, [originalCoverUrl, textShapes]);
    const PINTURA_UTILS = ["annotate", "sticker", "crop", "filter", "finetune"];
    const PINTURA_DEFAULT_UTIL = "annotate";
    const PINTURA_STICKERS = function() {
      const o = typeof window !== "undefined" && window.location && window.location.origin ? window.location.origin : "";
      const u = (id) => B_content(id);
      return [
        ["Florals", [u(171966), u(171967), u(171965), u(171979), u(171978), u(171962), u(171963), u(171964)]],
        ["Balloons", [u(171959), u(171961), u(171960), u(171956), u(171958), u(171957)]],
        ["Celebrations", [u(171968), u(171969), u(171970), u(171972), u(171971), u(171973)]],
        ["Baby & soft", [u(171955), u(171953), u(171954)]],
        ["Islamic", [u(171950), u(171952), u(171951), u(171975), u(171974), u(171976)]],
        ["Doves & memorial", [u(171977)]]
      ];
    }();
    const openPinturaEditor = async (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      if (!originalCoverUrl) return;
      if (!window._pintura) {
        setError(lang === "ar" ? "محرر الصور قيد التحميل…" : "Image editor still loading…");
        return;
      }
      try {
        const { openDefaultEditor, getEditorDefaults } = window._pintura;
        const defaults = getEditorDefaults();
        const stickerGroups = await Promise.all(PINTURA_STICKERS.map(async (group) => {
          const label = group[0];
          const urls = group[1] || [];
          const dataUrls = await Promise.all(urls.map(fetchAsDataUrl));
          return [label, dataUrls];
        }));
        const annotations = await Promise.all((textShapes || []).map(async (s) => {
          if (!s) return s;
          let next = s;
          if (s.src) {
            const d = await fetchAsDataUrl(s.src);
            next = { ...next, src: d, backgroundImage: d, fillColor: null, isImage: true };
          } else if (s.backgroundImage) {
            const d = await fetchAsDataUrl(s.backgroundImage);
            next = { ...next, backgroundImage: d, src: d, fillColor: null, isImage: true };
          }
          return next;
        }));
        const PINTURA_FONT_FAMILIES = [
          // Latin display
          ["'Fraunces', Georgia, serif", "Fraunces"],
          ["'Playfair Display', Georgia, serif", "Playfair"],
          ["'DM Serif Display', Georgia, serif", "DM Serif"],
          ["'Bodoni Moda', Georgia, serif", "Bodoni"],
          ["'Cormorant Garamond', serif", "Cormorant"],
          ["'Marcellus', serif", "Marcellus"],
          ["'Libre Bodoni', serif", "Libre Bodoni"],
          ["'Cinzel', serif", "Cinzel"],
          ["'Abril Fatface', display", "Abril"],
          ["'Yeseva One', display", "Yeseva"],
          ["'Lobster', display", "Lobster"],
          ["'Pacifico', cursive", "Pacifico"],
          ["'Great Vibes', cursive", "Great Vibes"],
          ["'Italianno', cursive", "Italianno"],
          ["'Pinyon Script', cursive", "Pinyon"],
          ["'Sacramento', cursive", "Sacramento"],
          ["'Allura', cursive", "Allura"],
          ["'Tangerine', cursive", "Tangerine"],
          ["'Dancing Script', cursive", "Dancing"],
          ["'Parisienne', cursive", "Parisienne"],
          ["'Alex Brush', cursive", "Alex Brush"],
          ["'Inter', system-ui, sans-serif", "Inter"],
          // Arabic primary
          ["'Thmanyah Serif Display', serif", "ثمانية دسبلي"],
          ["'Thmanyah Sans', sans-serif", "ثمانية سانس"],
          // Arabic Naskh / classical
          ["'Amiri', 'Tajawal', serif", "أميري"],
          ["'Lateef', serif", "لطيف"],
          ["'Markazi Text', serif", "مركزي"],
          ["'Scheherazade New', serif", "شهرزاد"],
          ["'Noto Naskh Arabic', serif", "نوتو نسخ"],
          // Arabic Ruq'ah / calligraphic
          ["'Aref Ruqaa', serif", "عارف رقعة"],
          ["'Aref Ruqaa Ink', serif", "رقعة حبر"],
          // Arabic Kufic
          ["'Reem Kufi', serif", "ريم كوفي"],
          ["'Reem Kufi Fun', serif", "ريم لعوب"],
          ["'Reem Kufi Ink', serif", "ريم حبر"],
          ["'Qahiri', serif", "قاهري"],
          ["'Kufam', serif", "كوفام"],
          ["'Noto Kufi Arabic', serif", "نوتو كوفي"],
          // Arabic Nastaliq
          ["'Mirza', serif", "ميرزا"],
          ["'Gulzar', serif", "گلزار"],
          ["'Noto Nastaliq Urdu', serif", "نوتو نستعليق"],
          // Arabic modern sans
          ["'Cairo', sans-serif", "القاهرة"],
          ["'Tajawal', sans-serif", "تجوال"],
          ["'Almarai', sans-serif", "المراعي"],
          ["'IBM Plex Sans Arabic', sans-serif", "IBM بلكس"],
          ["'Mada', sans-serif", "مدى"],
          ["'Changa', sans-serif", "شنغا"],
          ["'Harmattan', serif", "هرمتان"],
          ["'Vazirmatn', sans-serif", "وزيرمتن"],
          ["'Readex Pro', sans-serif", "ريدكس"],
          // Arabic modern serif
          ["'El Messiri', serif", "المصيري"],
          // Arabic display
          ["'Jomhuria', display", "جمهورية"],
          ["'Rakkas', display", "رقّاص"],
          ["'Lalezar', cursive", "لاله‌زار"],
          ["'Lemonada', cursive", "ليمونادا"],
          ["'Marhey', cursive", "مرحى"]
        ];
        const PINTURA_FONT_LOOKUP = {};
        PINTURA_FONT_FAMILIES.forEach(([stack]) => {
          const m = stack.match(/'([^']+)'/);
          if (m) PINTURA_FONT_LOOKUP[m[1].toLowerCase()] = stack;
        });
        const normalizeFontFamily = (raw) => {
          if (!raw || typeof raw !== "string") return raw;
          const m = raw.match(/'([^']+)'/);
          if (m) {
            const canonical = PINTURA_FONT_LOOKUP[m[1].toLowerCase()];
            if (canonical) return canonical;
          }
          return raw;
        };
        const normalizedAnnotations = (annotations || []).map((s) => s && s.fontFamily ? { ...s, fontFamily: normalizeFontFamily(s.fontFamily) } : s);
        const editor = openDefaultEditor({
          ...defaults,
          src: originalCoverUrl,
          imageAnnotation: normalizedAnnotations,
          imageCropAspectRatio: 3 / 4,
          utils: PINTURA_UTILS,
          util: PINTURA_DEFAULT_UTIL,
          stickers: stickerGroups,
          stickerEnableSelectImage: false,
          shapeControls: {
            fontFamilyOptions: PINTURA_FONT_FAMILIES,
            fontSizeOptions: [12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72, 84, 96, 110, 128, 150, 180, 220]
          }
        });
        editor.on("process", ({ imageState, dest }) => {
          const newShapes = imageState && Array.isArray(imageState.annotation) ? imageState.annotation : textShapes;
          setTextShapes(newShapes);
          setManuallyEdited(true);
        });
        editor.on("loaderror", (err) => {
          console.error("Pintura load error", err);
          setError("Failed to load image into editor.");
        });
      } catch (err) {
        console.error(err);
        setError("Editor failed: " + (err.message || err));
      }
    };
    const openGenText = (e) => {
      if (e && e.stopPropagation) e.stopPropagation();
      setGtError(null);
      setShowGenText(true);
    };
    const runGenText = async () => {
      setGtError(null);
      setGtLoading(true);
      try {
        const im = await loadImage(originalCoverUrl);
        const W = im.naturalWidth || 1024;
        const H = im.naturalHeight || 1366;
        const dateDisplay = startDt ? function() {
          try {
            const d = new Date(startDt);
            if (isNaN(d.getTime())) return "";
            return d.toLocaleString(lang === "ar" ? "ar" : "en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
          } catch (e) {
            return "";
          }
        }() : "";
        const zoneBrightness = await sampleZoneBrightness(originalCoverUrl);
        const res = await api2.post("ai/compose-text-layout", {
          title: title || "",
          date: startDt || "",
          date_display: dateDisplay,
          location: location || "",
          body: arabicBody || "",
          tone: gtTone,
          font_family: currentFont.family,
          cover_key: coverKey,
          lang,
          image_w: W,
          image_h: H,
          zone_brightness: zoneBrightness
        });
        if (res && res.ok && Array.isArray(res.shapes)) {
          setTextShapes(res.shapes);
          setManuallyEdited(true);
          if (typeof res.remaining === "number") setAiRemaining(res.remaining);
          setShowGenText(false);
        } else {
          setGtError(res && res.error || "AI failed to compose text");
        }
      } catch (err) {
        setGtError(err.message || "network error");
      }
      setGtLoading(false);
    };
    React.useEffect(() => {
      if (!manuallyEdited) return;
      if (!textShapes || !textShapes.length) return;
      const trimmed = (title || "").trim();
      if (!trimmed) return;
      const cur = textShapes.find((s) => s.id === "evt-title");
      if (cur && cur.text !== trimmed) {
        setTextShapes(textShapes.map((s) => s.id === "evt-title" ? { ...s, text: trimmed } : s));
      }
    }, [title, manuallyEdited]);
    if (!globalState.user) return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell", style: { padding: 40, textAlign: "center", color: "#5A3A31" } }, t(lang, "common.loading"));
    const fmtHijri = (s) => {
      if (!s) return "";
      const d = new Date(s);
      if (isNaN(d.getTime())) return "";
      try {
        return new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" }).format(d);
      } catch (e) {
        return "";
      }
    };
    const THEME_BG = {
      warm_sky: "linear-gradient(135deg, #F25D3D 0%, #F5B84A 100%)",
      night: "linear-gradient(135deg, #7B3F6B 0%, #2A140E 100%)",
      desert: "linear-gradient(135deg, #F5B84A 0%, #FF7F5E 50%, #D9452A 100%)",
      karak: "linear-gradient(135deg, #E89BA8 0%, #F25D3D 55%, #7B3F6B 100%)",
      classic: "linear-gradient(135deg, #FAE7D4 0%, #FFD4C2 50%, #FFA58A 100%)",
      coastal: "linear-gradient(135deg, #A9C9E0 0%, #8EC8B8 100%)",
      mountain: "linear-gradient(135deg, #8EC8B8 0%, #9AA26A 100%)"
    };
    const THEME_PAGE_TINT = {
      warm_sky: "linear-gradient(180deg, rgba(245,184,74,0.40) 0%, rgba(255,200,150,0.30) 40%, rgba(250,231,212,0.22) 100%)",
      night: "linear-gradient(180deg, rgba(123,63,107,0.55) 0%, rgba(60,30,50,0.35) 50%, rgba(42,20,14,0.45) 100%)",
      desert: "linear-gradient(180deg, rgba(245,184,74,0.42) 0%, rgba(255,127,94,0.32) 50%, rgba(217,69,42,0.22) 100%)",
      karak: "linear-gradient(180deg, rgba(232,155,168,0.50) 0%, rgba(242,93,61,0.25) 50%, rgba(123,63,107,0.28) 100%)",
      classic: "linear-gradient(180deg, rgba(255,212,194,0.55) 0%, rgba(255,231,212,0.35) 50%, rgba(255,229,212,0.22) 100%)",
      coastal: "linear-gradient(180deg, rgba(169,201,224,0.50) 0%, rgba(142,200,184,0.32) 50%, rgba(220,235,240,0.20) 100%)",
      mountain: "linear-gradient(180deg, rgba(142,200,184,0.50) 0%, rgba(154,162,106,0.32) 50%, rgba(220,225,200,0.22) 100%)"
    };
    const themes = [
      { key: "warm_sky", label: lang === "ar" ? "سماء دافئة" : "Warm sky" },
      { key: "night", label: lang === "ar" ? "ليل" : "Night" },
      { key: "desert", label: lang === "ar" ? "صحراء" : "Desert" },
      { key: "karak", label: lang === "ar" ? "كرك" : "Karak" },
      { key: "classic", label: lang === "ar" ? "كلاسيكي" : "Classic" },
      { key: "coastal", label: lang === "ar" ? "ساحلي" : "Coastal" },
      { key: "mountain", label: lang === "ar" ? "جبلي" : "Mountain" }
    ];
    const EffectPreview = ({ kind, small }) => {
      if (!kind || kind === "none") return null;
      const n = small ? 8 : 36;
      let palette;
      if (kind === "confetti") palette = ["#F25D3D", "#F5B84A", "#E89BA8", "#7B3F6B", "#8EC8B8"];
      else if (kind === "sparkles") palette = ["#F5B84A", "#FFD988"];
      else if (kind === "bokeh") palette = ["#FFFFFF", "#FFE7C2"];
      else if (kind === "hearts") palette = ["#E83E83", "#FFB7D4"];
      else return null;
      return /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 4 } }, Array.from({ length: n }).map((_, i) => {
        const col = palette[i % palette.length];
        const left = (i * 37 + 11) % 96;
        const top = (i * 53 + 7) % 92;
        const delay = i * 0.17 % 2.4;
        const dur = 2.4 + i * 0.31 % 2.2;
        const size = kind === "bokeh" ? 14 + i % 4 * 8 : kind === "hearts" ? 12 + i % 3 * 6 : kind === "confetti" ? 8 + i % 3 * 5 : 8 + i % 4 * 4;
        const blur = kind === "bokeh" ? 4 : 0;
        const baseRot = kind === "confetti" ? i * 47 % 360 : 0;
        return /* @__PURE__ */ React.createElement(
          motion.div,
          {
            key: i,
            initial: { opacity: 0, scale: 0.4 },
            animate: { opacity: [0, 0.9, 0], scale: [0.4, 1.15, 0.4], y: kind === "hearts" ? [0, -32, 0] : kind === "confetti" ? [0, 24, 0] : [0, -18, 0], rotate: kind === "confetti" ? [baseRot, baseRot + 120, baseRot + 240] : 0 },
            transition: { duration: dur, repeat: Infinity, delay, ease: "easeInOut" },
            style: { position: "absolute", left: left + "%", top: top + "%", width: size, height: size }
          },
          kind === "sparkles" && /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 24 24", width: "100%", height: "100%" }, /* @__PURE__ */ React.createElement("path", { d: "M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z", fill: col })),
          kind === "bokeh" && /* @__PURE__ */ React.createElement("div", { style: { width: "100%", height: "100%", borderRadius: "50%", background: col, opacity: 0.6, filter: "blur(" + blur + "px)" } }),
          kind === "hearts" && /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 24 24", width: "100%", height: "100%" }, /* @__PURE__ */ React.createElement("path", { d: "M12 21 C12 21 4 14 4 8 C4 5 6 3 9 3 C10.5 3 12 4 12 5.5 C12 4 13.5 3 15 3 C18 3 20 5 20 8 C20 14 12 21 12 21 Z", fill: col })),
          kind === "confetti" && /* @__PURE__ */ React.createElement("div", { style: { width: "100%", height: "50%", background: col, borderRadius: 2, boxShadow: "0 1px 3px rgba(0,0,0,0.15)" } })
        );
      }));
    };
    const visibleFonts = TITLE_FONTS.filter((f) => f.script === (lang === "ar" ? "ar" : "en"));
    React.useEffect(() => {
      const cur = TITLE_FONTS.find((f) => f.key === titleFont);
      if (!cur || cur.script !== (lang === "ar" ? "ar" : "en")) setTitleFont(visibleFonts[0].key);
    }, [lang]);
    const currentFont = TITLE_FONTS.find((f) => f.key === titleFont) || visibleFonts[0];
    const [showFontPicker, setShowFontPicker] = React.useState(false);
    const [albumEnabled, setAlbumEnabled] = React.useState(false);
    const IconAlbum = () => /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.5", cy: "8.5", r: "1.5" }), /* @__PURE__ */ React.createElement("polyline", { points: "21 15 16 10 5 21" }));
    const allAddons = [
      { key: "link", label: t(lang, "create.addon.link"), icon: IconLink, placeholder: "https://…" },
      { key: "playlist", label: t(lang, "create.addon.playlist"), icon: IconMusic, placeholder: lang === "ar" ? "رابط قائمة Spotify / Apple Music" : "Spotify / Apple Music link" },
      { key: "dress_code", label: t(lang, "create.addon.dress_code"), icon: IconTshirt, placeholder: lang === "ar" ? "أبيض • رسمي • بحري…" : "All white • Beach chic • Glam…" },
      { key: "address", label: t(lang, "create.addon.address"), icon: IconMap, placeholder: lang === "ar" ? "العنوان الكامل، الدور، الوحدة…" : "Street address, floor, unit…" },
      { key: "album", label: lang === "ar" ? "ألبوم مشترك للضيوف" : "Shared guest album", icon: IconAlbum, placeholder: "", toggleOnly: true, hint: lang === "ar" ? "سيستطيع الضيوف رفع الصور إلى ألبوم الفعالية" : "Guests can upload photos to the event album" }
    ];
    const toggleAddon = (key) => {
      if (addons.includes(key)) {
        setAddons(addons.filter((a) => a !== key));
        const v = { ...addonValues };
        delete v[key];
        setAddonValues(v);
        if (key === "address") setAddress("");
        if (key === "album") setAlbumEnabled(false);
      } else {
        setAddons([...addons, key]);
        if (key === "album") setAlbumEnabled(true);
      }
    };
    const handleAICopy = async () => {
      setAiError(null);
      setAiLoading("copy");
      try {
        const res = await api2.post("ai/invitation-copy", { template: "general", names: honoredNames ? honoredNames.split(/\s+و\s+|,/).map((s) => s.trim()).filter(Boolean) : [], tone: "formal", when: startDt, venue: location });
        if (res && res.ok) {
          setCopyOpts(res.options || []);
          if (typeof res.remaining === "number") setAiRemaining(res.remaining);
        } else setAiError(res && res.error || "AI request failed");
      } catch (e) {
        setAiError(e.message || "network error");
      }
      setAiLoading(null);
    };
    const buildDefaultPrompt = (cat) => {
      const titleHint = title ? title : honoredNames || "celebration";
      const catHint = cat && CATEGORY_PROMPT_HINTS[cat] ? CATEGORY_PROMPT_HINTS[cat] : "beautiful invitation cover, soft warm tones, no text";
      return catHint + (titleHint && titleHint !== "celebration" ? ". Theme inspired by: " + titleHint : "");
    };
    const openGenerate = (cat) => {
      setAiResult(null);
      setAiError(null);
      setAiPrompt(buildDefaultPrompt(cat || imgCategory !== "all" ? imgCategory : null));
      setShowGenerate(true);
    };
    const runGenerate = async () => {
      if (!aiPrompt.trim()) return;
      setAiError(null);
      setAiLoading("image");
      setAiResult(null);
      try {
        const res = await api2.post("ai/generate-cover", { prompt: aiPrompt.slice(0, 1100), size: "1024x1536", quality: "medium" });
        if (res && res.ok) {
          setAiResult({ url: res.url || "data:image/png;base64," + res.b64, attachment_id: res.attachment_id, b64: res.b64 });
          if (typeof res.remaining === "number") setAiRemaining(res.remaining);
        } else setAiError(res && res.error || "image generation failed");
      } catch (e) {
        setAiError(e.message || "network error");
      }
      setAiLoading(null);
    };
    const acceptAiResult = () => {
      if (!aiResult) return;
      setCoverUrl(aiResult.url);
      setOriginalCoverUrl(aiResult.url);
      setCoverKey(imgCategory && imgCategory !== "all" ? imgCategory : "general");
      setManuallyEdited(false);
      setCoverAttId(aiResult.attachment_id || null);
      setCoverB64(aiResult.b64 || null);
      setAiResult(null);
      setShowGenerate(false);
      setShowImagePicker(false);
    };
    const handleReferenceUpload = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        setAiError("Image too large (max 4MB).");
        return;
      }
      const r = new FileReader();
      r.onload = async () => {
        const b64 = (r.result || "").split(",")[1];
        if (!b64) return;
        setAiError(null);
        setAiLoading("analyze");
        try {
          const res = await api2.post("ai/analyze-reference", { image_b64: b64 });
          if (res && res.ok && res.analysis) {
            const a = res.analysis;
            if (a.arabic_text) setArabicBody(a.arabic_text);
            if (Array.isArray(a.suggested_names) && a.suggested_names.length) setHonoredNames(a.suggested_names.join(" و "));
            if (typeof res.remaining === "number") setAiRemaining(res.remaining);
          } else setAiError(res && res.error || "analysis failed");
        } catch (err) {
          setAiError(err.message || "network error");
        }
        setAiLoading(null);
      };
      r.readAsDataURL(file);
    };
    const handleFilePick = () => {
      if (fileInputRef.current) fileInputRef.current.click();
    };
    const handleFileChange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        setError("Image too large (max 4MB).");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setCoverUrl(reader.result);
        setOriginalCoverUrl(reader.result);
        setCoverKey("general");
        setManuallyEdited(false);
        setCoverAttId(null);
        setCoverB64((reader.result || "").split(",")[1]);
        setShowImagePicker(false);
      };
      reader.readAsDataURL(file);
    };
    const handleUploadInPicker = () => {
      if (uploadInPickerRef.current) uploadInPickerRef.current.click();
    };
    const handleUploadInPickerChange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      if (file.size > 4 * 1024 * 1024) {
        setError("Image too large (max 4MB).");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        setCoverUrl(reader.result);
        setOriginalCoverUrl(reader.result);
        setCoverKey("general");
        setManuallyEdited(false);
        setCoverAttId(null);
        setCoverB64((reader.result || "").split(",")[1]);
        setShowImagePicker(false);
      };
      reader.readAsDataURL(file);
    };
    const submit = async () => {
      setError(null);
      if (!title.trim() && !honoredNames.trim()) {
        setError("Give your gathering a name.");
        return;
      }
      setLoading(true);
      try {
        let html = description ? "<p>" + description.replace(/\n/g, "<br/>") + "</p>" : "";
        if (arabicBody) html = '<p dir="rtl">' + arabicBody.replace(/\n/g, "<br/>") + "</p>" + html;
        if (addonValues.registry) html += '<p><strong>Registry:</strong> <a href="' + addonValues.registry + '" target="_blank">' + addonValues.registry + "</a></p>";
        if (addonValues.food) html += "<p><strong>Menu:</strong> " + addonValues.food + "</p>";
        if (addonValues.parking) html += "<p><strong>Parking:</strong> " + addonValues.parking + "</p>";
        if (addonValues.accommodations) html += "<p><strong>Stay:</strong> " + addonValues.accommodations + "</p>";
        const payload = {
          name: title || honoredNames || "Untitled",
          arabic_body: arabicBody,
          honored_names: honoredNames,
          locale: lang === "ar" ? "ar" : "en",
          title_font: titleFont,
          start_datetime: startDt,
          rsvp_deadline: deadline,
          location_name: location,
          location_address: addons.includes("address") ? addonValues.address || address : address,
          city_id: cityId || null,
          capacity,
          cost_per_person: cost,
          description: html,
          is_public: isPublic,
          theme,
          effect,
          album_enabled: albumEnabled,
          dress_code: addonValues.dress_code || "",
          playlist_url: addonValues.playlist || "",
          link_url: addonValues.link || ""
        };
        if (coverB64) payload.cover_image = coverB64;
        else if (coverAttId) payload.cover_attachment_id = coverAttId;
        else if (coverUrl) payload.cover_url = coverUrl;
        if (originalCoverUrl) {
          if (originalCoverUrl.startsWith("data:")) payload.original_cover_b64 = originalCoverUrl.split(",")[1];
          else payload.original_cover_url = originalCoverUrl;
        }
        const res = await api2.post("events", payload);
        if (res && res.ok) {
          setShowBurst(true);
          setShowSuccess(true);
          setTimeout(() => {
            window.location.hash = "#/event/" + res.event_id;
          }, 1200);
        } else setError(res && res.error || "Failed to create");
      } catch (err) {
        setError(err && err.message || "Network error");
      }
      setLoading(false);
    };
    const effects = [
      { key: "none", label: lang === "ar" ? "بدون" : "None" },
      { key: "confetti", label: lang === "ar" ? "كونفيتي" : "Confetti" },
      { key: "sparkles", label: lang === "ar" ? "لمعان" : "Sparkle" },
      { key: "bokeh", label: lang === "ar" ? "بوكيه" : "Bokeh" },
      { key: "hearts", label: lang === "ar" ? "قلوب" : "Hearts" }
    ];
    const filteredCovers = imgCategory === "all" ? COVER_LIBRARY : COVER_LIBRARY.filter((c) => c.key === imgCategory);
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative", minHeight: "100dvh", backgroundImage: THEME_PAGE_TINT[theme] || void 0, backgroundRepeat: "no-repeat", backgroundSize: "100% 100%", backgroundAttachment: "fixed" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement(Particles, { count: 10 }), /* @__PURE__ */ React.createElement("input", { type: "file", ref: fileInputRef, accept: "image/*", style: { display: "none" }, onChange: handleFileChange }), /* @__PURE__ */ React.createElement("input", { type: "file", ref: refFileRef, accept: "image/*", style: { display: "none" }, onChange: handleReferenceUpload }), /* @__PURE__ */ React.createElement("input", { type: "file", ref: uploadInPickerRef, accept: "image/*", style: { display: "none" }, onChange: handleUploadInPickerChange }), /* @__PURE__ */ React.createElement(AnimatePresence, null, showSuccess && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, style: { position: "fixed", inset: 0, background: "rgba(255,251,247,0.94)", backdropFilter: "blur(14px)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 20 } }, /* @__PURE__ */ React.createElement(Confetti, { count: 60 }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative" } }, /* @__PURE__ */ React.createElement(Burst, { show: showBurst, count: 24 }), /* @__PURE__ */ React.createElement(SuccessCheck, { show: true })), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2 }, className: "byalah-display-bold byalah-grad-text", style: { fontSize: 32 } }, t(lang, "common.published")), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.35 }, style: { color: "#5A3A31", fontSize: 14 }, dir: dirAttr }, t(lang, "common.invitation_ready")))), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 3, padding: "20px 20px 240px" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0 }, transition: springGentle, style: { display: "flex", justifyContent: "flex-start", alignItems: "center", marginBottom: 18 } }, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, className: "byalah-btn byalah-btn-ghost", style: { width: 46, height: 46, borderRadius: 23, padding: 0 }, onClick: () => history.back() }, /* @__PURE__ */ React.createElement(IconX, null))), /* @__PURE__ */ React.createElement(AnimatePresence, null, (error || aiError) && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -10, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: -10 }, className: "byalah-error" }, error || aiError)), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.05, ...springGentle }, style: { marginBottom: 14 } }, /* @__PURE__ */ React.createElement(
      motion.input,
      {
        value: title,
        onChange: (e) => setTitle(e.target.value),
        placeholder: t(lang, "create.untitled"),
        autoFocus: true,
        whileFocus: { scale: 1.02 },
        transition: springSnap,
        dir: dirAttr,
        style: { width: "100%", background: "transparent", border: "none", outline: "none", textAlign: "center", color: "var(--ink-900)", fontSize: 38, fontWeight: 700, fontFamily: currentFont.family, letterSpacing: "-0.02em", lineHeight: 1.15 }
      }
    )), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement(motion.button, { type: "button", whileTap: { scale: 0.94 }, whileHover: { y: -1 }, onClick: () => setShowFontPicker(true), style: { display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px 7px 16px", borderRadius: 999, background: "rgba(255,255,255,0.85)", border: "1px solid var(--ink-100)", color: "var(--ink-900)", cursor: "pointer", boxShadow: "var(--sh-sm)", fontFamily: "inherit" }, dir: currentFont.script === "ar" ? "rtl" : "ltr", "aria-label": lang === "ar" ? "غيّر خط العنوان" : "Change title font" }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: currentFont.family, fontSize: 22, fontWeight: 700, lineHeight: 1 } }, currentFont.script === "ar" ? "أب" : "Aa"), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, color: "var(--ink-500)", fontFamily: "inherit", fontWeight: 600 } }, lang === "ar" ? "تغيير الخط" : "Change font"), /* @__PURE__ */ React.createElement("svg", { width: "13", height: "13", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", style: { color: "var(--ink-500)" } }, /* @__PURE__ */ React.createElement("polyline", { points: "6 9 12 15 18 9" })))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: springGentle, style: { width: "100%", aspectRatio: "3/4", borderRadius: 24, position: "relative", overflow: "hidden", boxShadow: "0 28px 60px rgba(74,22,13,0.22), 0 10px 22px rgba(74,22,13,0.12)", border: "1px solid rgba(0,0,0,0.06)", cursor: "pointer", marginBottom: 18, background: coverUrl ? "#FFFFFF" : THEME_BG[theme] || "linear-gradient(135deg, var(--peach-100) 0%, var(--coral-100) 100%)" }, onClick: () => {
      if (!coverUrl) setShowImagePicker(true);
    } }, coverUrl ? /* @__PURE__ */ React.createElement("img", { src: coverUrl, alt: "", style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }) : /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,0.55)" } }, /* @__PURE__ */ React.createElement("svg", { width: "72", height: "72", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.5", cy: "8.5", r: "1.5" }), /* @__PURE__ */ React.createElement("polyline", { points: "21 15 16 10 5 21" }))), /* @__PURE__ */ React.createElement(EffectPreview, { kind: effect }), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: openGenText, dir: "ltr", style: { position: "absolute", top: 12, right: 12, height: 36, padding: "0 12px", borderRadius: 18, border: "none", background: "rgba(42,20,14,0.78)", color: "#FFFFFF", fontSize: 12, fontWeight: 700, cursor: "pointer", backdropFilter: "blur(8px)", boxShadow: "0 4px 14px rgba(0,0,0,0.28)", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 2 L13 9 L20 10 L13 11 L12 18 L11 11 L4 10 L11 9 Z" })), lang === "ar" ? "ولّد نص" : "Generate text"), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", bottom: 14, right: 14, display: "flex", gap: 8 }, dir: "ltr" }, coverUrl ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: (e) => {
      e.stopPropagation();
      setShowImagePicker(true);
    }, style: { height: 40, padding: "0 14px", borderRadius: 20, border: "none", background: "rgba(255,255,255,0.92)", color: "var(--ink-900)", fontSize: 13, fontWeight: 700, cursor: "pointer", backdropFilter: "blur(8px)", boxShadow: "0 4px 14px rgba(0,0,0,0.18)", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), /* @__PURE__ */ React.createElement("polyline", { points: "17 8 12 3 7 8" }), /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "3", x2: "12", y2: "15" })), lang === "ar" ? "استبدل" : "Change"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: openPinturaEditor, disabled: !pinturaReady, style: { height: 40, padding: "0 16px", borderRadius: 20, border: "none", background: pinturaReady ? "var(--coral-500)" : "var(--ink-300)", color: "#FFFFFF", fontSize: 13, fontWeight: 700, cursor: pinturaReady ? "pointer" : "wait", backdropFilter: "blur(8px)", boxShadow: "0 4px 14px rgba(74,22,13,0.32)", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("svg", { width: "14", height: "14", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("path", { d: "M12 20h9" }), /* @__PURE__ */ React.createElement("path", { d: "M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" })), pinturaReady ? lang === "ar" ? "تعديل" : "Edit" : lang === "ar" ? "…" : "Loading…")) : /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.92 }, onClick: (e) => {
      e.stopPropagation();
      setShowImagePicker(true);
    }, style: { height: 44, padding: "0 18px", borderRadius: 22, border: "none", background: "var(--ink-900)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 18px rgba(0,0,0,0.28)", display: "flex", alignItems: "center", gap: 8, fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("line", { x1: "12", y1: "5", x2: "12", y2: "19" }), /* @__PURE__ */ React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" })), lang === "ar" ? "أضف صورة" : "Add image"))), aiRemaining !== null && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-500)", marginBottom: 14, textAlign: "center" } }, t(lang, "create.ai_remaining", { n: aiRemaining })), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.2, ...springGentle }, style: { marginBottom: 22, padding: 4 } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconClock, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.when")), /* @__PURE__ */ React.createElement("input", { type: "datetime-local", value: startDt, onChange: (e) => setStartDt(e.target.value), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit" }, dir: "auto" })), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconMap, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.where")), /* @__PURE__ */ React.createElement("input", { value: location, onChange: (e) => setLocation(e.target.value), placeholder: t(lang, "create.add_a_place"), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit", maxWidth: 160 }, dir: "auto" })), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconCompass, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.city")), /* @__PURE__ */ React.createElement("select", { value: cityId, onChange: (e) => setCityId(e.target.value), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit" } }, /* @__PURE__ */ React.createElement("option", { value: "", style: { background: "#FFFFFF", color: "var(--ink-900)" } }, "—"), (globalState.cities || []).map((c) => /* @__PURE__ */ React.createElement("option", { key: c.id, value: c.id, style: { background: "#FFFFFF", color: "var(--ink-900)" } }, c.emoji, " ", lang === "ar" ? c.name_ar || c.name : c.name)))), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconUsers, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.capacity")), /* @__PURE__ */ React.createElement("input", { type: "number", value: capacity, onChange: (e) => setCapacity(e.target.value), placeholder: t(lang, "create.unlimited"), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit", width: 90 }, dir: "auto" })), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconCash, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.cost")), /* @__PURE__ */ React.createElement("input", { value: cost, onChange: (e) => setCost(e.target.value), placeholder: t(lang, "create.free"), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit", width: 110 }, dir: "auto" })), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-icon" }, /* @__PURE__ */ React.createElement(IconHourglass, null)), /* @__PURE__ */ React.createElement("div", { className: "byalah-field-row-label" }, t(lang, "create.rsvp_deadline")), /* @__PURE__ */ React.createElement("input", { type: "datetime-local", value: deadline, onChange: (e) => setDeadline(e.target.value), style: { background: "transparent", border: "none", color: "var(--ink-900)", fontSize: 14, fontWeight: 600, outline: "none", textAlign: "end", fontFamily: "inherit" } }))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.3 }, style: { marginBottom: 22 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 10 } }, t(lang, "create.add_more")), /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.05, className: "byalah-chip-row" }, allAddons.map((a) => {
      const Ico = a.icon;
      const on = addons.includes(a.key);
      return /* @__PURE__ */ React.createElement(StaggerItem, { key: a.key, className: "byalah-chip" + (on ? " active" : ""), onClick: () => toggleAddon(a.key) }, /* @__PURE__ */ React.createElement(Ico, null), on ? " " + a.label : " + " + a.label);
    })), /* @__PURE__ */ React.createElement(AnimatePresence, null, allAddons.filter((a) => addons.includes(a.key)).map((a) => {
      const Ico = a.icon;
      if (a.toggleOnly) {
        return /* @__PURE__ */ React.createElement(motion.div, { key: a.key, initial: { opacity: 0, height: 0, marginTop: 0 }, animate: { opacity: 1, height: "auto", marginTop: 10 }, exit: { opacity: 0, height: 0, marginTop: 0 }, style: { background: "#FFFFFF", borderRadius: 16, padding: "14px 16px", border: "1px solid var(--ink-100)", display: "flex", alignItems: "center", gap: 12, boxShadow: "var(--sh-sm)" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 38, height: 38, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-700)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Ico, null)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, color: "var(--ink-900)" } }, a.label), a.hint && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-500)", marginTop: 2 } }, a.hint)));
      }
      return /* @__PURE__ */ React.createElement(motion.div, { key: a.key, initial: { opacity: 0, height: 0, marginTop: 0 }, animate: { opacity: 1, height: "auto", marginTop: 10 }, exit: { opacity: 0, height: 0, marginTop: 0 }, style: { background: "#FFFFFF", borderRadius: 16, padding: "12px 14px", border: "1px solid var(--ink-100)", display: "flex", alignItems: "center", gap: 12, boxShadow: "var(--sh-sm)" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 38, height: 38, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-700)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(Ico, null)), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1 } }, a.label), /* @__PURE__ */ React.createElement("input", { dir: dirAttr, value: addonValues[a.key] || "", onChange: (e) => setAddonValues({ ...addonValues, [a.key]: e.target.value }), placeholder: a.placeholder, style: { width: "100%", border: "none", outline: "none", background: "transparent", fontSize: 14, color: "var(--ink-900)", fontFamily: "inherit", padding: "4px 0 0", textAlign: textAlignDir } })));
    }))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, style: { marginBottom: 24 } }, /* @__PURE__ */ React.createElement("label", { className: "byalah-label" }, t(lang, "create.notes_en")), /* @__PURE__ */ React.createElement("textarea", { className: "byalah-input", style: { height: 90, padding: 14, fontFamily: "inherit", lineHeight: 1.5, resize: "none" }, value: description, onChange: (e) => setDescription(e.target.value), placeholder: lang === "ar" ? "أي ملاحظات إضافية…" : "Any extra notes…" })), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.97 }, whileHover: { scale: 1.01 }, transition: springSnap, onClick: submit, disabled: loading, style: { width: "100%", padding: "18px", borderRadius: 22, border: "none", background: loading ? "var(--ink-300)" : "var(--coral-500)", color: "#FFFFFF", fontSize: 17, fontWeight: 700, cursor: loading ? "wait" : "pointer", boxShadow: "var(--sh-pop)", fontFamily: "inherit", letterSpacing: "0.02em", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 16 } }, loading ? lang === "ar" ? "جارٍ الإنشاء…" : "Creating…" : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.4", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ React.createElement("polyline", { points: "20 6 9 17 4 12" })), lang === "ar" ? "إنشاء الدعوة" : "Create event")), /* @__PURE__ */ React.createElement(AnimatePresence, null, activeBottomPanel === "theme" && /* @__PURE__ */ React.createElement(motion.div, { key: "theme", className: "byalah-glass", initial: { opacity: 0, y: 30, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 30, scale: 0.95 }, transition: springGentle, style: { padding: 18, marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 } }, t(lang, "create.theme_label")), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 } }, themes.map((th) => /* @__PURE__ */ React.createElement(motion.div, { key: th.key, onClick: () => setTheme(th.key), whileTap: { scale: 0.9 }, whileHover: { y: -3 }, style: { cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: "100%", aspectRatio: "1", borderRadius: 14, backgroundImage: THEME_BG[th.key], outline: theme === th.key ? "3px solid var(--ink-900)" : "none", outlineOffset: theme === th.key ? "-3px" : "0", boxShadow: theme === th.key ? "var(--sh-pop)" : "var(--sh-sm)", transition: "all 0.25s" } }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 600, color: theme === th.key ? "var(--ink-900)" : "#5A3A31", textAlign: "center", marginTop: 6 } }, th.label))))), activeBottomPanel === "effects" && /* @__PURE__ */ React.createElement(motion.div, { key: "effects", className: "byalah-glass", initial: { opacity: 0, y: 30, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 30, scale: 0.95 }, transition: springGentle, style: { padding: 18, marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 } }, t(lang, "create.effect_label")), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 } }, effects.map((e) => /* @__PURE__ */ React.createElement(motion.div, { key: e.key, onClick: () => setEffect(e.key), whileTap: { scale: 0.88 }, whileHover: { y: -3 }, style: { cursor: "pointer", background: effect === e.key ? "var(--coral-50)" : "#FFFFFF", borderRadius: 14, padding: "12px 4px", textAlign: "center", border: effect === e.key ? "1.5px solid var(--coral-500)" : "1.5px solid var(--ink-100)" } }, /* @__PURE__ */ React.createElement("div", { style: { height: 36, marginBottom: 4, position: "relative", overflow: "hidden", borderRadius: 8, background: "linear-gradient(135deg, var(--peach-100), var(--coral-100))" } }, /* @__PURE__ */ React.createElement(EffectPreview, { kind: e.key, small: true })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 600, color: "var(--ink-900)" } }, e.label))))), activeBottomPanel === "settings" && /* @__PURE__ */ React.createElement(motion.div, { key: "settings", className: "byalah-glass", initial: { opacity: 0, y: 30, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 30, scale: 0.95 }, transition: springGentle, style: { padding: 18, marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 14 } }, t(lang, "create.settings_label")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 4px", borderBottom: "1px solid var(--ink-100)" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600 } }, t(lang, "create.make_public")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "#8A6A5F" } }, t(lang, "create.make_public_sub"))), /* @__PURE__ */ React.createElement(motion.div, { whileTap: { scale: 0.9 }, onClick: () => setIsPublic(!isPublic), style: { width: 46, height: 26, borderRadius: 999, background: isPublic ? "var(--coral-500)" : "var(--ink-100)", padding: 3, cursor: "pointer", display: "flex", alignItems: "center" } }, /* @__PURE__ */ React.createElement(motion.div, { animate: { x: isPublic ? 20 : 0 }, transition: springSnap, style: { width: 20, height: 20, borderRadius: 10, background: "#FFF" } }))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 4px" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600 } }, t(lang, "create.guest_approval")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "#8A6A5F" } }, t(lang, "create.guest_approval_sub"))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "#8A6A5F" } }, t(lang, "create.coming_soon"))))))), /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-create-bar", initial: { y: 140, opacity: 0 }, animate: { y: 0, opacity: 1 }, transition: { type: "spring", stiffness: 240, damping: 26, delay: 0.3 } }, /* @__PURE__ */ React.createElement(LayoutGroup, { id: "create-bar" }, [{ k: "theme", I: IconPalette, l: t(lang, "create.bar.theme") }, { k: "effects", I: IconSparkle, l: t(lang, "create.bar.effects") }, { k: "settings", I: IconGear, l: t(lang, "create.bar.settings") }].map((b) => {
      const B = b.I;
      const active = activeBottomPanel === b.k;
      return /* @__PURE__ */ React.createElement(motion.button, { key: b.k, className: "byalah-create-bar-btn" + (active ? " active" : ""), whileTap: { scale: 0.92 }, onClick: () => setActiveBottomPanel(active ? null : b.k), style: { position: "relative", background: "transparent" } }, active && /* @__PURE__ */ React.createElement(motion.div, { layoutId: "create-bar-pill", style: { position: "absolute", inset: 0, borderRadius: 16, background: "var(--coral-50)" }, transition: springGentle }), /* @__PURE__ */ React.createElement("span", { style: { position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 } }, /* @__PURE__ */ React.createElement(B, null), " ", b.l));
    }))), /* @__PURE__ */ React.createElement(AnimatePresence, null, copyOpts && copyOpts.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setCopyOpts(null), style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.5)", backdropFilter: "blur(8px)", zIndex: 200 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 40 }, transition: { type: "spring", stiffness: 320, damping: 28 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 440, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: "20px 20px 28px", maxHeight: "85dvh", overflowY: "auto", zIndex: 201 }, dir: "rtl" }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "0 auto 18px" } }), /* @__PURE__ */ React.createElement("h3", { style: { margin: "0 0 14px", fontSize: 18, fontWeight: 700, color: "var(--ink-900)", textAlign: "center", fontFamily: "'Tajawal', sans-serif" } }, t(lang, "create.choose_option")), copyOpts.map((o, i) => /* @__PURE__ */ React.createElement(motion.div, { key: i, whileTap: { scale: 0.98 }, onClick: () => {
      setArabicBody(o.body || "");
      setCopyOpts(null);
    }, style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: 16, padding: 16, marginBottom: 10, cursor: "pointer", boxShadow: "var(--sh-sm)" } }, o.title && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--coral-700)", marginBottom: 6 } }, o.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, lineHeight: 1.7, color: "var(--ink-900)", whiteSpace: "pre-wrap", fontFamily: "'Tajawal', sans-serif" } }, o.body || "")))))), /* @__PURE__ */ React.createElement(AnimatePresence, null, showImagePicker && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => {
      setShowImagePicker(false);
      setShowGenerate(false);
    }, style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.55)", backdropFilter: "blur(8px)", zIndex: 220 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", stiffness: 280, damping: 30 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 480, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, height: "88dvh", display: "flex", flexDirection: "column", zIndex: 221 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "12px auto 8px" } }), /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 18px 0", display: "flex", justifyContent: "space-between", alignItems: "center" } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: "var(--ink-900)" }, dir: dirAttr }, lang === "ar" ? "اختر غلاف" : "Choose a cover"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => setShowImagePicker(false), style: { width: 36, height: 36, borderRadius: 18, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 16 } }, "×")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, overflowX: "auto", padding: "14px 18px 8px", scrollbarWidth: "none", flexShrink: 0 } }, [{ key: "all", label: { en: "All", ar: "الكل" } }, ...COVER_CATEGORIES].map((c) => {
      const active = imgCategory === c.key;
      return /* @__PURE__ */ React.createElement(motion.button, { key: c.key, whileTap: { scale: 0.94 }, onClick: () => setImgCategory(c.key), style: { flex: "0 0 auto", padding: "8px 14px", borderRadius: 999, border: active ? "1.5px solid var(--coral-500)" : "1px solid var(--ink-100)", background: active ? "var(--coral-50)" : "#FFFFFF", color: active ? "var(--coral-700)" : "var(--ink-700)", fontSize: 13, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "inherit" } }, c.label[lang] || c.label.en);
    })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "8px 18px 12px" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 } }, filteredCovers.map((c, ci) => {
      const selected = coverUrl === c.url;
      return /* @__PURE__ */ React.createElement(motion.div, { key: c.key + "-" + ci, whileTap: { scale: 0.97 }, onClick: () => {
        setCoverUrl(c.url);
        setOriginalCoverUrl(c.url);
        setCoverKey(c.key);
        setManuallyEdited(false);
        setCoverAttId(null);
        setCoverB64(null);
        setShowImagePicker(false);
      }, style: { position: "relative", aspectRatio: "3/4", borderRadius: 16, overflow: "hidden", cursor: "pointer", border: selected ? "3px solid var(--coral-500)" : "1px solid var(--ink-100)", boxShadow: "var(--sh-sm)" } }, /* @__PURE__ */ React.createElement("img", { src: c.url, alt: ((COVER_CATEGORIES.find((cat) => cat.key === c.key) || {}).label || {}).en || c.key, style: { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 0, right: 0, bottom: 0, padding: "24px 10px 10px", background: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 100%)", color: "#FFF", fontSize: 12, fontWeight: 700 } }, (COVER_CATEGORIES.find((cat) => cat.key === c.key) || {}).label && ((COVER_CATEGORIES.find((cat) => cat.key === c.key) || {}).label[lang] || (COVER_CATEGORIES.find((cat) => cat.key === c.key) || {}).label.en)));
    }))), /* @__PURE__ */ React.createElement("div", { style: { padding: "12px 18px 22px", display: "flex", gap: 10, borderTop: "1px solid var(--ink-100)", background: "var(--cream-50)", flexShrink: 0 } }, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: handleUploadInPicker, style: { flex: 1, padding: "14px", borderRadius: 14, border: "1.5px solid var(--ink-300)", background: "#FFFFFF", color: "var(--ink-900)", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" } }, lang === "ar" ? "رفع صورة" : "Upload image"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: () => openGenerate(imgCategory !== "all" ? imgCategory : null), style: { flex: 1, padding: "14px", borderRadius: 14, border: "none", background: "var(--coral-500)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "var(--sh-pop)" } }, lang === "ar" ? "ولّد بالذكاء" : "Generate"))))), /* @__PURE__ */ React.createElement(AnimatePresence, null, showGenText && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => {
      if (!gtLoading) setShowGenText(false);
    }, style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.65)", backdropFilter: "blur(10px)", zIndex: 250 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", stiffness: 280, damping: 30 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 480, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: "92dvh", overflowY: "auto", zIndex: 251, padding: "12px 18px 24px" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "0 auto 14px" } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: "var(--ink-900)" }, dir: dirAttr }, lang === "ar" ? "ولّد نص الدعوة" : "Generate invitation text"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => {
      if (!gtLoading) setShowGenText(false);
    }, style: { width: 36, height: 36, borderRadius: 18, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 16 } }, "×")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-500)", marginBottom: 14 }, dir: dirAttr }, lang === "ar" ? "سنستخدم تفاصيل الدعوة التالية. عدّلها هنا أو في النموذج وستُحفظ في الاثنين." : "We will use the details below. Edit here or in the main form — both are linked."), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "العنوان" : "Title"), /* @__PURE__ */ React.createElement("input", { className: "byalah-input", dir: dirAttr, value: title, onChange: (e) => setTitle(e.target.value), placeholder: lang === "ar" ? "عيد ميلاد ريم" : "Hamad's Birthday", style: { marginBottom: 10, textAlign: textAlignDir } }), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "التاريخ والوقت" : "Date & time"), /* @__PURE__ */ React.createElement("input", { type: "datetime-local", className: "byalah-input", value: startDt, onChange: (e) => setStartDt(e.target.value), style: { marginBottom: 10, width: "100%", minHeight: 48, padding: "12px 14px", textAlign: "left", fontSize: 15, color: "var(--ink-900)", appearance: "none", WebkitAppearance: "none", background: "#FFFFFF", boxSizing: "border-box" } }), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "المكان" : "Location"), /* @__PURE__ */ React.createElement("input", { className: "byalah-input", dir: dirAttr, value: location, onChange: (e) => setLocation(e.target.value), placeholder: lang === "ar" ? "في منزلنا" : "At our home", style: { marginBottom: 10, textAlign: textAlignDir } }), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "الأسلوب" : "Tone"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 } }, [
      { k: "elegant", en: "Elegant", ar: "أنيق" },
      { k: "warm", en: "Warm", ar: "دافئ" },
      { k: "poetic", en: "Poetic", ar: "شاعري" },
      { k: "minimal", en: "Minimal", ar: "مبسّط" },
      { k: "formal", en: "Formal", ar: "رسمي" }
    ].map((tn) => {
      const active = gtTone === tn.k;
      return /* @__PURE__ */ React.createElement(motion.button, { key: tn.k, type: "button", whileTap: { scale: 0.94 }, onClick: () => setGtTone(tn.k), style: { padding: "8px 14px", borderRadius: 999, border: active ? "1.5px solid var(--coral-500)" : "1px solid var(--ink-100)", background: active ? "var(--coral-50)" : "#FFFFFF", color: active ? "var(--coral-700)" : "var(--ink-700)", fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" } }, tn[lang === "ar" ? "ar" : "en"]);
    })), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "صف الدعوة بكلماتك (اختياري)" : "Describe your invitation (optional)"), /* @__PURE__ */ React.createElement("textarea", { className: "byalah-input", dir: dirAttr, value: arabicBody, onChange: (e) => setArabicBody(e.target.value), rows: 4, style: { height: "auto", minHeight: 96, padding: 12, lineHeight: 1.55, fontFamily: "inherit", textAlign: textAlignDir }, placeholder: lang === "ar" ? "مثال: عيد ميلاد ابنتي ريم الخامس، لمّة عائلية حميمية في منزلنا، الأجواء وردية مرحة، نتمنى الحضور بدون هدايا." : "e.g., My daughter Reem's 5th birthday, an intimate family gathering at our home, soft pink vibes, please come with smiles, no gifts needed." }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-500)", marginTop: 4, marginBottom: 6 }, dir: dirAttr }, lang === "ar" ? "سيكتب الذكاء الاصطناعي نص الدعوة المناسب بناءً على وصفك." : "Tell the AI the vibe and details — it will write the invitation copy that fits your photo."), gtError && /* @__PURE__ */ React.createElement("div", { className: "byalah-error", style: { marginTop: 12 } }, gtError), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: runGenText, disabled: gtLoading || !title.trim(), style: { marginTop: 16, width: "100%", padding: "14px", borderRadius: 14, border: "none", background: "var(--coral-500)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: gtLoading ? "wait" : "pointer", fontFamily: "inherit", boxShadow: "var(--sh-pop)", opacity: gtLoading || !title.trim() ? 0.65 : 1 } }, gtLoading ? lang === "ar" ? "جارٍ التوليد…" : "Composing…" : lang === "ar" ? "✨ ولّد على الصورة" : "✨ Compose on cover"), aiRemaining !== null && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--ink-500)", marginTop: 10, textAlign: "center" } }, t(lang, "create.ai_remaining", { n: aiRemaining }))))), /* @__PURE__ */ React.createElement(AnimatePresence, null, showGenerate && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => {
      if (aiLoading !== "image") setShowGenerate(false);
    }, style: { position: "fixed", inset: 0, background: "rgba(42,20,14,0.65)", backdropFilter: "blur(10px)", zIndex: 240 } }), /* @__PURE__ */ React.createElement(motion.div, { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: "spring", stiffness: 280, damping: 30 }, style: { position: "fixed", bottom: 0, left: 0, right: 0, maxWidth: 480, margin: "0 auto", background: "var(--cream-50)", borderTopLeftRadius: 28, borderTopRightRadius: 28, maxHeight: "92dvh", overflowY: "auto", zIndex: 241, padding: "12px 18px 22px" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 44, height: 5, borderRadius: 3, background: "var(--ink-300)", margin: "0 auto 14px" } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("h3", { style: { margin: 0, fontSize: 18, fontWeight: 700, color: "var(--ink-900)" }, dir: dirAttr }, lang === "ar" ? "ولّد غلاف بالذكاء" : "Generate cover with AI"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, onClick: () => {
      if (aiLoading !== "image") setShowGenerate(false);
    }, style: { width: 36, height: 36, borderRadius: 18, background: "var(--ink-100)", border: "none", cursor: "pointer", fontSize: 16 } }, "×")), /* @__PURE__ */ React.createElement("label", { className: "byalah-label", dir: dirAttr }, lang === "ar" ? "الوصف" : "Prompt"), /* @__PURE__ */ React.createElement("textarea", { className: "byalah-input", value: aiPrompt, onChange: (e) => setAiPrompt(e.target.value), rows: 5, style: { height: "auto", minHeight: 130, padding: 14, lineHeight: 1.55, fontFamily: "inherit", fontSize: 14 }, placeholder: lang === "ar" ? "صف ما تريد رؤيته في الغلاف…" : "Describe what you want on the cover…" }), aiResult && /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, style: { marginTop: 14, borderRadius: 16, overflow: "hidden", boxShadow: "var(--sh-md)" } }, /* @__PURE__ */ React.createElement("img", { src: aiResult.url, alt: "", style: { width: "100%", display: "block" } })), aiLoading === "image" && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, padding: "24px", textAlign: "center", color: "var(--ink-500)", fontSize: 13 } }, " ", lang === "ar" ? "جارٍ التوليد… (قد يستغرق دقيقة)" : "Generating… (this can take ~1 min)"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 10, marginTop: 16 } }, aiResult ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: runGenerate, disabled: aiLoading === "image", style: { flex: 1, padding: "14px", borderRadius: 14, border: "1.5px solid var(--ink-300)", background: "#FFFFFF", color: "var(--ink-900)", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" } }, lang === "ar" ? "ولّد مرة ثانية" : "Regenerate"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: acceptAiResult, style: { flex: 1, padding: "14px", borderRadius: 14, border: "none", background: "var(--coral-500)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", boxShadow: "var(--sh-pop)" } }, lang === "ar" ? "استخدم" : "Use this")) : /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.96 }, onClick: runGenerate, disabled: aiLoading === "image" || !aiPrompt.trim(), style: { flex: 1, padding: "14px", borderRadius: 14, border: "none", background: "var(--coral-500)", color: "#FFFFFF", fontSize: 14, fontWeight: 700, cursor: aiLoading === "image" ? "wait" : "pointer", fontFamily: "inherit", boxShadow: "var(--sh-pop)", opacity: aiLoading === "image" || !aiPrompt.trim() ? 0.6 : 1 } }, aiLoading === "image" ? "..." : lang === "ar" ? "ولّد" : "Generate"))))), /* @__PURE__ */ React.createElement(BottomSheet, { open: showFontPicker, onClose: () => setShowFontPicker(false), title: lang === "ar" ? "اختر خط العنوان" : "Choose title font" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", maxHeight: "62vh", overflowY: "auto", padding: "4px 4px 12px" } }, visibleFonts.map((f) => {
      const active = titleFont === f.key;
      return /* @__PURE__ */ React.createElement(
        motion.button,
        {
          key: f.key,
          type: "button",
          whileTap: { scale: 0.985 },
          onClick: () => {
            setTitleFont(f.key);
            setShowFontPicker(false);
          },
          style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", background: active ? "var(--coral-100)" : "transparent", border: "none", borderRadius: 14, cursor: "pointer", textAlign: f.script === "ar" ? "right" : "left", fontSize: 24, fontFamily: f.family, color: active ? "var(--coral-700)" : "var(--ink-900)", fontWeight: active ? 700 : 500, marginBottom: 2 },
          dir: f.script === "ar" ? "rtl" : "ltr"
        },
        /* @__PURE__ */ React.createElement("span", { style: { fontFamily: f.family, lineHeight: 1.3 } }, f.label),
        active && /* @__PURE__ */ React.createElement("span", { style: { color: "var(--coral-500)", fontSize: 20, fontFamily: "inherit" } }, "✓")
      );
    }))));
  }
  return Component;
}();
PAGES.Profile = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState, api: api2 }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [events, setEvents] = React.useState(null);
    const [loadingEvents, setLoadingEvents] = React.useState(true);
    React.useEffect(() => {
      if (!globalState.user) {
        api2.get("me").then((res) => {
          if (res && res.ok && res.user) {
            setGlobalState({ ...globalState, user: res.user });
          } else {
            window.location.hash = "#/signin";
          }
        }).catch(() => {
          window.location.hash = "#/signin";
        });
      }
    }, []);
    React.useEffect(() => {
      if (!globalState.user) return;
      setLoadingEvents(true);
      api2.get("my-events").then((res) => {
        if (res && res.ok) setEvents(res.events || []);
        else setEvents([]);
      }).catch(() => setEvents([])).then(() => setLoadingEvents(false));
    }, [globalState.user && globalState.user.id]);
    const handleLogout = async () => {
      try {
        await api2.post("auth/logout", {});
      } catch (e) {
      }
      setGlobalState({ ...globalState, user: null });
      window.location.hash = "#/";
    };
    const user = globalState.user;
    if (!user) return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell", style: { padding: 40, textAlign: "center", color: "#5A3A31" } }, t(lang, "common.loading"));
    const initials = (user.name || "??").split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
    const myPid = user.partner_id;
    const myHosted = (events || []).filter((e) => e.is_host);
    const myInvites = (events || []).filter((e) => !e.is_host);
    const fmtDate = (s) => {
      if (!s) return "";
      const d = new Date(s.replace(" ", "T"));
      if (isNaN(d.getTime())) return "";
      try {
        return d.toLocaleString(lang === "ar" ? "ar" : "en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
      } catch (e) {
        return "";
      }
    };
    const renderCard = (e) => /* @__PURE__ */ React.createElement(motion.div, { key: e.id, whileTap: { scale: 0.98 }, onClick: () => {
      window.location.hash = "#/event/" + e.id;
    }, style: { background: "#FFFFFF", borderRadius: 18, overflow: "hidden", boxShadow: "var(--sh-md)", cursor: "pointer", display: "flex", alignItems: "stretch", gap: 0, marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 96, height: 110, background: "var(--peach-100)", flexShrink: 0, position: "relative" } }, (e.cover_url || e.cover_clean_url) && /* @__PURE__ */ React.createElement("img", { src: e.cover_url || e.cover_clean_url, alt: "", style: { width: "100%", height: "100%", objectFit: "cover" }, loading: "lazy", onError: (ev) => {
      ev.target.style.display = "none";
    } })), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, padding: "12px 14px", display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--coral-700)", textTransform: "uppercase", letterSpacing: 1.2, marginBottom: 4 } }, e.is_host ? lang === "ar" ? "تستضيف" : "Hosting" : e.my_rsvp === "going" ? lang === "ar" ? "ستحضر" : "Going" : e.my_rsvp === "maybe" ? lang === "ar" ? "ربما" : "Maybe" : lang === "ar" ? "مدعو" : "Invited"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 16, fontWeight: 700, color: "var(--ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "var(--f-display)" } }, e.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "var(--ink-500)", marginTop: 4, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, [fmtDate(e.start), e.location].filter(Boolean).join(" · "))));
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement(Particles, { count: 14 }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 2, padding: "22px 20px 220px" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { ...springGentle, delay: 0.1 }, style: { display: "flex", flexDirection: "column", alignItems: "center", marginTop: 24 } }, /* @__PURE__ */ React.createElement(motion.div, { animate: { rotate: 360 }, transition: { duration: 20, repeat: Infinity, ease: "linear" }, style: { width: 110, height: 110, borderRadius: "50%", background: "conic-gradient(from 0deg,#F25D3D,#F5B84A,#E89BA8,#7B3F6B,#F25D3D)", padding: 3, marginBottom: 16, boxShadow: "var(--sh-pop)" } }, /* @__PURE__ */ React.createElement(motion.div, { animate: { rotate: -360 }, transition: { duration: 20, repeat: Infinity, ease: "linear" }, style: { width: "100%", height: "100%", borderRadius: "50%", background: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 34, fontWeight: 800, color: "var(--ink-900)", fontFamily: "var(--f-display)", letterSpacing: "-0.02em" } }, initials)), /* @__PURE__ */ React.createElement(motion.h1, { className: "byalah-display-bold byalah-grad-text", initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.3 }, style: { fontSize: 26, margin: 0 } }, user.name), /* @__PURE__ */ React.createElement(motion.p, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.4 }, style: { color: "#8A6A5F", fontSize: 13, margin: "4px 0 0" } }, user.email)), loadingEvents ? /* @__PURE__ */ React.createElement("div", { style: { marginTop: 30, textAlign: "center", color: "var(--ink-500)", fontSize: 13 } }, t(lang, "common.loading")) : myHosted.length === 0 && myInvites.length === 0 ? /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-glass", initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.5, ...springGentle }, style: { marginTop: 28, padding: 24, textAlign: "center" } }, /* @__PURE__ */ React.createElement(motion.div, { animate: { rotate: [0, -10, 10, 0], scale: [1, 1.12, 1] }, transition: { duration: 2.8, repeat: Infinity, ease: "easeInOut" }, style: { fontSize: 32, marginBottom: 10 } }, "🎉"), /* @__PURE__ */ React.createElement("div", { className: "byalah-grad-text-static", style: { fontSize: 18, fontWeight: 700, fontFamily: "var(--f-display)" } }, t(lang, "profile.party_started")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, color: "#5A3A31", marginTop: 6, lineHeight: 1.5 } }, t(lang, "profile.party_sub"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, myHosted.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 28 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 12 } }, lang === "ar" ? "دعواتي" : "My events"), myHosted.map(renderCard)), myInvites.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 22 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "#5A3A31", textTransform: "uppercase", letterSpacing: 1.4, marginBottom: 12 } }, lang === "ar" ? "مدعو إليها" : "I'm invited to"), myInvites.map(renderCard))), /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { delay: 0.6, ...springGentle }, style: { marginTop: 26, display: "flex", flexDirection: "column", gap: 12 } }, /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: () => nav("/settings") }, /* @__PURE__ */ React.createElement(IconGear, null), " ", t(lang, "settings.title")), /* @__PURE__ */ React.createElement(Button, { variant: "danger", onClick: handleLogout }, t(lang, "settings.signout")))), /* @__PURE__ */ React.createElement(TabBar, { active: "profile" }));
  }
  return Component;
}();
PAGES.Calendar = /* @__PURE__ */ function() {
  function Component({ data, globalState, setGlobalState }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [view, setView] = React.useState("list");
    React.useEffect(() => {
      if (!globalState.user) {
        window.location.hash = "#/signin";
      }
    }, [globalState.user]);
    if (!globalState.user) return null;
    const events = data && data.events || [];
    const groups = {};
    events.forEach((ev) => {
      const k = (ev.start || "TBD").slice(0, 10);
      if (!groups[k]) groups[k] = [];
      groups[k].push(ev);
    });
    const sortedKeys = Object.keys(groups).sort();
    const today = /* @__PURE__ */ new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthName = today.toLocaleString("en-US", { month: "long" });
    const eventDaysSet = new Set(events.filter((e) => e.start && e.start.startsWith(year + "-" + String(month + 1).padStart(2, "0"))).map((e) => parseInt(e.start.slice(8, 10), 10)));
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    const fmtTime = (s) => {
      if (!s) return "";
      const d = new Date(s.replace(" ", "T"));
      if (isNaN(d.getTime())) return "";
      return d.getHours() + ":" + d.getMinutes().toString().padStart(2, "0");
    };
    const fmtDay = (k) => {
      if (!k || k === "TBD") return "Date TBD";
      const d = new Date(k);
      if (isNaN(d.getTime())) return k;
      return d.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    };
    return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell", style: { position: "relative" } }, /* @__PURE__ */ React.createElement(Particles, { count: 10 }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 2, padding: "24px 20px 220px" } }, /* @__PURE__ */ React.createElement("div", { className: "byalah-fade-down", style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 } }, /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold byalah-grad-text", style: { fontSize: 36, margin: 0 } }, monthName), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 4, background: "var(--cream-200)", borderRadius: 999, padding: 4 } }, /* @__PURE__ */ React.createElement(LayoutGroup, { id: "cal-view" }, /* @__PURE__ */ React.createElement(motion.button, { onClick: () => setView("grid"), whileTap: { scale: 0.9 }, style: { position: "relative", width: 42, height: 32, border: "none", borderRadius: 999, background: "transparent", color: view === "grid" ? "var(--ink-900)" : "var(--ink-700)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" } }, view === "grid" && /* @__PURE__ */ React.createElement(motion.div, { layoutId: "cal-view-pill", style: { position: "absolute", inset: 0, borderRadius: 999, background: "#FFFFFF", boxShadow: "var(--sh-sm)" }, transition: springGentle }), /* @__PURE__ */ React.createElement("span", { style: { position: "relative", zIndex: 1, display: "flex" } }, /* @__PURE__ */ React.createElement(IconGrid, null))), /* @__PURE__ */ React.createElement(motion.button, { onClick: () => setView("list"), whileTap: { scale: 0.9 }, style: { position: "relative", width: 42, height: 32, border: "none", borderRadius: 999, background: "transparent", color: view === "list" ? "var(--ink-900)" : "var(--ink-700)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" } }, view === "list" && /* @__PURE__ */ React.createElement(motion.div, { layoutId: "cal-view-pill", style: { position: "absolute", inset: 0, borderRadius: 999, background: "#FFFFFF", boxShadow: "var(--sh-sm)" }, transition: springGentle }), /* @__PURE__ */ React.createElement("span", { style: { position: "relative", zIndex: 1, display: "flex" } }, /* @__PURE__ */ React.createElement(IconList, null)))))), view === "grid" && /* @__PURE__ */ React.createElement("div", { className: "byalah-fade-in", style: { marginBottom: 22 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", fontSize: 12, fontWeight: 600, color: "#8A6A5F", textAlign: "center", textTransform: "uppercase", marginBottom: 8, letterSpacing: 1.4 } }, ["S", "M", "T", "W", "T", "F", "S"].map((d, i) => /* @__PURE__ */ React.createElement("div", { key: i }, d))), /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 } }, cells.map((d, i) => {
      const isToday = d === today.getDate();
      const hasEvent = d && eventDaysSet.has(d);
      return /* @__PURE__ */ React.createElement("div", { key: i, style: { aspectRatio: "1", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: 15, color: isToday ? "#FFF" : d ? "var(--ink-900)" : "transparent", fontWeight: isToday ? 700 : 500, background: isToday ? "var(--coral-500)" : "transparent", borderRadius: "50%", boxShadow: isToday ? "var(--sh-pop)" : "none" } }, d || "", hasEvent && !isToday && /* @__PURE__ */ React.createElement("div", { style: { width: 5, height: 5, borderRadius: "50%", background: "var(--coral-500)", marginTop: 2 } }));
    }))), events.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "byalah-glass byalah-fade-in", style: { textAlign: "center", padding: 30, marginTop: 20 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 42, marginBottom: 8 } }, "🎉"), /* @__PURE__ */ React.createElement("div", { className: "byalah-grad-text-static", style: { fontSize: 22, fontWeight: 700, fontFamily: "var(--f-display)", marginBottom: 4, letterSpacing: "-0.01em" } }, lang === "ar" ? "جدولك مفتوح" : "Your calendar is open"), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: "0 0 18px" } }, "Let's make some memories."), /* @__PURE__ */ React.createElement(Button, { onClick: () => nav("/create") }, /* @__PURE__ */ React.createElement(IconSparkle, null), " Throw a byalah")), sortedKeys.map((k, gi) => /* @__PURE__ */ React.createElement("div", { key: k, className: "byalah-fade-in byalah-s-" + Math.min(gi + 1, 6), style: { marginBottom: 22 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--coral-700)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1.4, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(IconSparkle, { className: "byalah-sparkle" }), " ", fmtDay(k)), groups[k].map((ev, idx) => /* @__PURE__ */ React.createElement("div", { key: ev.id, className: "byalah-row-card byalah-fade-in byalah-s-" + Math.min(idx + 1, 6), onClick: () => nav("/event/" + ev.id) }, /* @__PURE__ */ React.createElement("div", { className: "byalah-row-cover" }, /* @__PURE__ */ React.createElement(CoverImage, { eventId: ev.id, theme: ev.theme, height: 68, radius: 14 })), /* @__PURE__ */ React.createElement("div", { className: "byalah-row-body" }, /* @__PURE__ */ React.createElement("div", { className: "byalah-row-title" }, ev.name), /* @__PURE__ */ React.createElement("div", { className: "byalah-row-meta" }, /* @__PURE__ */ React.createElement(IconClock, null), " ", fmtTime(ev.start), " · ", ev.city_emoji, " ", ev.city || ev.location), ev.is_mine && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "var(--coral-700)", fontWeight: 700, marginTop: 4 } }, "🎉 ", lang === "ar" ? "تستضيف" : "Hosting"))))))), /* @__PURE__ */ React.createElement(TabBar, { active: "calendar" }));
  }
  return Component;
}();
PAGES.Explore = /* @__PURE__ */ function() {
  function Component({ data, globalState, setGlobalState }) {
    const [lang] = useLang(globalState, setGlobalState);
    const [sel, setSel] = React.useState("all");
    const [showSearch, setShowSearch] = React.useState(false);
    const grouped = data && data.grouped || {};
    const cityOrder = data && data.city_order || [];
    const allEventsFlat = cityOrder.reduce((acc, c) => acc.concat(grouped[c].events.map((e) => ({ ...e, city: grouped[c].city.name, city_emoji: grouped[c].city.emoji }))), []);
    const fmt = (s) => {
      if (!s) return "TBD";
      const d = new Date(s.replace(" ", "T"));
      if (isNaN(d.getTime())) return s;
      return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) + " · " + d.getHours() + ":" + d.getMinutes().toString().padStart(2, "0");
    };
    const visibleCities = sel === "all" ? cityOrder : cityOrder.filter((c) => c === sel);
    return /* @__PURE__ */ React.createElement(motion.div, { className: "byalah-shell", style: { position: "relative" }, initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.3 } }, /* @__PURE__ */ React.createElement(Particles, { count: 14 }), /* @__PURE__ */ React.createElement("div", { style: { position: "relative", zIndex: 2, padding: "24px 20px 220px" } }, /* @__PURE__ */ React.createElement(motion.div, { initial: { opacity: 0, y: -12 }, animate: { opacity: 1, y: 0 }, transition: springGentle, style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 } }, /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold byalah-grad-text", style: { fontSize: 36, margin: 0 } }, "Explore"), /* @__PURE__ */ React.createElement(motion.button, { whileTap: { scale: 0.9 }, whileHover: { y: -2 }, onClick: () => setShowSearch(true), style: { width: 44, height: 44, borderRadius: 22, background: "#FFFFFF", border: "1px solid var(--ink-100)", boxShadow: "var(--sh-sm)", display: "flex", alignItems: "center", justifyContent: "center", color: "#5A3A31", cursor: "pointer", padding: 0 } }, /* @__PURE__ */ React.createElement(IconSearch, null))), /* @__PURE__ */ React.createElement(motion.p, { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: 0.15 }, style: { color: "#5A3A31", fontSize: 15, margin: "6px 0 20px" } }, "Public parties you can crash. Every city, every vibe."), /* @__PURE__ */ React.createElement(LayoutGroup, { id: "explore-chips" }, /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.2, className: "byalah-chip-row" }, /* @__PURE__ */ React.createElement(StaggerItem, { className: "byalah-chip" + (sel === "all" ? " active" : ""), onClick: () => setSel("all"), style: { position: "relative" } }, sel === "all" && /* @__PURE__ */ React.createElement(motion.div, { layoutId: "explore-chip-bg", style: { position: "absolute", inset: 0, borderRadius: 999, background: "var(--ink-900)", border: "1px solid var(--ink-900)" }, transition: springGentle }), /* @__PURE__ */ React.createElement("span", { style: { position: "relative", zIndex: 1, display: "flex", alignItems: "center", gap: 6 } }, /* @__PURE__ */ React.createElement(IconSparkle, null), " All")), cityOrder.map((c) => /* @__PURE__ */ React.createElement(StaggerItem, { key: c, className: "byalah-chip" + (sel === c ? " active" : ""), onClick: () => setSel(c), style: { position: "relative" } }, sel === c && /* @__PURE__ */ React.createElement(motion.div, { layoutId: "explore-chip-bg", style: { position: "absolute", inset: 0, borderRadius: 999, background: "var(--ink-900)", border: "1px solid var(--ink-900)" }, transition: springGentle }), /* @__PURE__ */ React.createElement("span", { style: { position: "relative", zIndex: 1 } }, grouped[c].city.emoji, " ", c))))), /* @__PURE__ */ React.createElement(AnimatePresence, { mode: "wait" }, /* @__PURE__ */ React.createElement(motion.div, { key: sel, initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -8 }, transition: { duration: 0.3 } }, visibleCities.length === 0 && /* @__PURE__ */ React.createElement("div", { className: "byalah-card", style: { textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 38, marginBottom: 6 } }, "✨"), /* @__PURE__ */ React.createElement("p", { style: { color: "#5A3A31", fontSize: 14, margin: 0 } }, "No public parties in this city yet.")), visibleCities.map((cityName) => {
      const group = grouped[cityName];
      return /* @__PURE__ */ React.createElement(motion.div, { key: cityName, initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: springGentle, style: { marginBottom: 28 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 10, marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 24 } }, group.city.emoji), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "byalah-grad-text-static", style: { fontSize: 20, fontWeight: 800, fontFamily: "'Playfair Display', serif" } }, group.city.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "#8A6A5F", fontFamily: "'Tajawal', sans-serif" }, dir: "rtl" }, group.city.name_ar)), /* @__PURE__ */ React.createElement("div", { style: { marginInlineStart: "auto", fontSize: 12, color: "#8A6A5F" } }, group.events.length, " ", lang === "ar" ? "دعوة" : "parties")), /* @__PURE__ */ React.createElement(StaggerList, { delay: 0.05, style: { display: "flex", gap: 14, overflowX: "auto", margin: "0 -20px", padding: "0 20px 10px", scrollbarWidth: "none" } }, group.events.map((ev) => /* @__PURE__ */ React.createElement(StaggerItem, { key: ev.id, style: { flex: "0 0 260px", cursor: "pointer" }, onClick: () => nav("/event/" + ev.id) }, /* @__PURE__ */ React.createElement(motion.div, { whileHover: { y: -6 }, transition: springGentle }, /* @__PURE__ */ React.createElement(CoverImage, { eventId: ev.id, theme: ev.theme, height: 220, radius: 22 }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", gap: 6 } }, /* @__PURE__ */ React.createElement("div", { style: { background: "rgba(10,1,24,0.7)", backdropFilter: "blur(10px)", color: "#FFF", fontSize: 11, fontWeight: 800, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.15)" } }, fmt(ev.start)), ev.capacity > 0 && /* @__PURE__ */ React.createElement("div", { style: { background: "rgba(42,20,14,0.55)", backdropFilter: "blur(10px)", color: "#FFFFFF", fontSize: 11, fontWeight: 700, padding: "6px 12px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.2)" } }, ev.capacity, " spots")), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "byalah-display-bold", style: { fontSize: 20, color: "#FFF", lineHeight: 1.1, textShadow: "0 3px 18px rgba(0,0,0,0.7)", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" } }, ev.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, color: "rgba(255,255,255,0.95)", marginTop: 5, display: "flex", alignItems: "center", gap: 5, fontWeight: 600 } }, /* @__PURE__ */ React.createElement(IconMap, null), " ", ev.location))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "#5A3A31", marginTop: 10 } }, lang === "ar" ? "يستضيفها" : "hosted by", " ", /* @__PURE__ */ React.createElement("span", { style: { color: "var(--coral-700)", fontWeight: 700 } }, ev.host_name)))))));
    })))), /* @__PURE__ */ React.createElement(TabBar, { active: "explore" }), /* @__PURE__ */ React.createElement(SearchSheet, { open: showSearch, onClose: () => setShowSearch(false), events: allEventsFlat }));
  }
  return Component;
}();
PAGES.Settings = /* @__PURE__ */ function() {
  function Component({ globalState, setGlobalState, api: api2 }) {
    const [lang, setLang] = useLang(globalState, setGlobalState);
    React.useEffect(() => {
      if (!globalState.user) window.location.hash = "#/signin";
    }, [globalState.user]);
    const logout = async () => {
      try {
        await api2.post("auth/logout", {});
      } catch (e) {
      }
      setGlobalState({ ...globalState, user: null });
      window.location.hash = "#/";
    };
    if (!globalState.user) return null;
    const rows = [
      { icon: "⚙", label: t(lang, "settings.account"), sub: globalState.user.email },
      { icon: "🔔", label: t(lang, "settings.notifications"), sub: t(lang, "settings.notifications_sub") },
      { icon: "🗓", label: t(lang, "settings.calendar_sync"), sub: t(lang, "settings.calendar_sync_sub") },
      { icon: "◎", label: t(lang, "settings.accessibility"), sub: t(lang, "settings.accessibility_sub") },
      { icon: "☕", label: t(lang, "settings.app_icon"), sub: t(lang, "settings.app_icon_sub") }
    ];
    const helpRows = [
      { icon: "?", label: t(lang, "settings.help") },
      { icon: "✉", label: t(lang, "settings.feedback") },
      { icon: "i", label: t(lang, "settings.about") }
    ];
    return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell" }, /* @__PURE__ */ React.createElement("div", { style: { padding: "22px 20px 120px" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14, marginBottom: 24 } }, /* @__PURE__ */ React.createElement("button", { className: "byalah-btn byalah-btn-ghost", style: { width: 40, height: 40, borderRadius: 20, padding: 0, fontSize: 22, flex: "none" }, onClick: () => history.back() }, "‹"), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display-bold", style: { fontSize: 28, fontWeight: 700, margin: 0, color: "var(--ink-900)", letterSpacing: "-0.02em" } }, t(lang, "settings.title"))), /* @__PURE__ */ React.createElement("div", { style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: "var(--r-lg)", padding: 16, marginBottom: 16, boxShadow: "var(--sh-sm)", display: "flex", alignItems: "center", gap: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, "🌐"), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 600, color: "var(--ink-900)" } }, t(lang, "settings.language")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-500)" } }, t(lang, "settings.language_sub"))), /* @__PURE__ */ React.createElement(LangToggle, { lang, onChange: setLang })), /* @__PURE__ */ React.createElement("div", { style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: "var(--r-lg)", overflow: "hidden", marginBottom: 16, boxShadow: "var(--sh-sm)" } }, rows.map((r, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, borderBottom: i < rows.length - 1 ? "1px solid var(--ink-100)" : "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, r.icon), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 600, color: "var(--ink-900)" } }, r.label), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-500)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, r.sub)), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-300)", fontSize: 18 } }, lang === "ar" ? "‹" : "›")))), /* @__PURE__ */ React.createElement("div", { style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: "var(--r-lg)", overflow: "hidden", marginBottom: 16, boxShadow: "var(--sh-sm)" } }, helpRows.map((r, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, borderBottom: i < helpRows.length - 1 ? "1px solid var(--ink-100)" : "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, r.icon), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, fontSize: 15, fontWeight: 600, color: "var(--ink-900)" } }, r.label), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-300)", fontSize: 18 } }, lang === "ar" ? "‹" : "›")))), /* @__PURE__ */ React.createElement("div", { style: { background: "rgba(212,63,63,0.05)", border: "1px solid rgba(212,63,63,0.25)", borderRadius: "var(--r-lg)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { onClick: logout, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "rgba(212,63,63,0.12)", color: "var(--danger)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, "↪"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, fontWeight: 700, color: "var(--danger)" } }, t(lang, "settings.signout")))), /* @__PURE__ */ React.createElement("p", { style: { fontSize: 12, color: "var(--ink-300)", textAlign: "center", marginTop: 32 } }, t(lang, "settings.tagline"))), /* @__PURE__ */ React.createElement(TabBar, { active: "profile" }));
  }
  return Component;
}();
PAGES.EventSettings = /* @__PURE__ */ function() {
  function Component({ data, routeParams, globalState, api: api2 }) {
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    React.useEffect(() => {
      if (!globalState.user) {
        window.location.hash = "#/signin";
      }
    }, [globalState.user]);
    if (!data || !data.found) {
      return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell" }, /* @__PURE__ */ React.createElement("div", { style: { padding: 24, textAlign: "center", marginTop: 80 } }, /* @__PURE__ */ React.createElement("p", { style: { color: "var(--ink-500)" } }, "Gathering not found.")));
    }
    if (!data.is_host) {
      return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell" }, /* @__PURE__ */ React.createElement("div", { style: { padding: 24, textAlign: "center", marginTop: 80 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 36, marginBottom: 8 } }, "🔒"), /* @__PURE__ */ React.createElement("p", { style: { color: "var(--ink-900)", fontWeight: 700, margin: "0 0 4px" } }, "Only the host can manage this gathering"), /* @__PURE__ */ React.createElement(Button, { variant: "secondary", onClick: () => history.back() }, "Go back")));
    }
    const clone = async () => {
      setError(null);
      setLoading(true);
      try {
        const res = await api2.post("events/" + routeParams.id + "/clone", {});
        if (res.ok) {
          window.location.hash = "#/event/" + res.event_id;
        } else setError(res.error || "Failed to clone");
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };
    const del = async () => {
      if (!window.confirm("Permanently delete this gathering? Guests will lose access.")) return;
      setError(null);
      setLoading(true);
      try {
        const res = await api2.post("events/" + routeParams.id + "/delete", {});
        if (res.ok) {
          window.location.hash = "#/home";
        } else setError(res.error || "Failed to delete");
      } catch (e) {
        setError(e.message);
      }
      setLoading(false);
    };
    const rows = [
      { icon: "♔", label: "Manage hosts", sub: "Add co-hosts, transfer ownership" },
      { icon: "◉", label: "RSVP options", sub: "Going / Maybe / Can’t go" },
      { icon: "?", label: "Questionnaire", sub: "Ask guests a question", badge: "Off" },
      { icon: "⊕", label: "Audience", sub: data.is_public ? "Public gathering" : "Private", badge: data.is_public ? "Public" : "Private" },
      { icon: "◐", label: "Display & privacy", sub: "Who can see guest list" },
      { icon: "□", label: "Photo album", sub: "Capture memories together" },
      { icon: "⏰", label: "Auto-reminders", sub: "24h and 1h before", badge: "On" }
    ];
    const hostTools = [
      { icon: "⧉", label: "Clone gathering", onClick: clone, sub: "Make a copy to reschedule" },
      { icon: "▩", label: "Make flyer", sub: "Shareable image (coming soon)" }
    ];
    return /* @__PURE__ */ React.createElement("div", { className: "byalah-shell" }, /* @__PURE__ */ React.createElement("div", { style: { padding: "22px 20px 120px" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 14, marginBottom: 18 } }, /* @__PURE__ */ React.createElement("button", { className: "byalah-btn byalah-btn-ghost", style: { width: 40, height: 40, borderRadius: 20, padding: 0, fontSize: 22, flex: "none" }, onClick: () => nav("/event/" + routeParams.id) }, "‹"), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1.4 } }, "Manage"), /* @__PURE__ */ React.createElement("h1", { className: "byalah-display", style: { fontSize: 22, fontWeight: 700, margin: 0, color: "var(--ink-900)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", letterSpacing: "-0.01em" } }, data.name))), error && /* @__PURE__ */ React.createElement("div", { className: "byalah-error" }, error), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1.4, margin: "0 4px 8px" } }, "General"), /* @__PURE__ */ React.createElement("div", { style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: "var(--r-lg)", overflow: "hidden", marginBottom: 16, boxShadow: "var(--sh-sm)" } }, rows.map((r, i) => /* @__PURE__ */ React.createElement("div", { key: i, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, borderBottom: i < rows.length - 1 ? "1px solid var(--ink-100)" : "none", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, r.icon), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--ink-900)" } }, r.label), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-500)" } }, r.sub)), r.badge && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, padding: "4px 10px", borderRadius: 999, fontWeight: 700, background: r.badge === "On" || r.badge === "Public" ? "var(--coral-100)" : "var(--cream-200)", color: r.badge === "On" || r.badge === "Public" ? "var(--coral-700)" : "var(--ink-700)" } }, r.badge), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-300)", fontSize: 18 } }, "›")))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--ink-500)", textTransform: "uppercase", letterSpacing: 1.4, margin: "0 4px 8px" } }, "Host tools"), /* @__PURE__ */ React.createElement("div", { style: { background: "#FFFFFF", border: "1px solid var(--ink-100)", borderRadius: "var(--r-lg)", overflow: "hidden", marginBottom: 16, boxShadow: "var(--sh-sm)" } }, hostTools.map((r, i) => /* @__PURE__ */ React.createElement("div", { key: i, onClick: r.onClick, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, borderBottom: i < hostTools.length - 1 ? "1px solid var(--ink-100)" : "none", cursor: r.onClick ? "pointer" : "default" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "var(--coral-50)", color: "var(--coral-600)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, r.icon), /* @__PURE__ */ React.createElement("div", { style: { flex: 1 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 600, color: "var(--ink-900)" } }, r.label), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, color: "var(--ink-500)" } }, r.sub)), /* @__PURE__ */ React.createElement("div", { style: { color: "var(--ink-300)", fontSize: 18 } }, "›")))), /* @__PURE__ */ React.createElement("div", { style: { background: "rgba(212,63,63,0.05)", border: "1px solid rgba(212,63,63,0.25)", borderRadius: "var(--r-lg)", overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { onClick: del, style: { display: "flex", alignItems: "center", gap: 14, padding: 16, cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 36, height: 36, borderRadius: 12, background: "rgba(212,63,63,0.12)", color: "var(--danger)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 } }, "🗑"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, fontWeight: 700, color: "var(--danger)" } }, loading ? "Deleting…" : "Delete gathering")))));
  }
  return Component;
}();
const ROUTES = [
  { name: "Splash", path: "/", component: PAGES.Splash, title: "byalah — gather over tea" },
  { name: "SignUp", path: "/signup", component: PAGES.SignUp, title: "Join byalah" },
  { name: "ForgotPassword", path: "/forgot", component: PAGES.ForgotPassword, title: "Reset password · byalah" },
  { name: "SignIn", path: "/signin", component: PAGES.SignIn, title: "Sign in · byalah" },
  { name: "OtpVerify", path: "/otp", component: PAGES.OtpVerify, title: "Verify · byalah" },
  { name: "Messages", path: "/messages", component: PAGES.Messages, title: "Messages" },
  { name: "Home", path: "/home", component: PAGES.Home, title: "Home · byalah" },
  { name: "EventSettings", path: "/event/:id/settings", component: PAGES.EventSettings, title: "Manage · byalah", getData: (p) => computeEventSettingsData(parseInt(p.id, 10)) },
  { name: "EventDetail", path: "/event/:id", component: PAGES.EventDetail, title: "Gathering · byalah", getData: (p) => computeEventDetailData(parseInt(p.id, 10)) },
  { name: "CreateEvent", path: "/create", component: PAGES.CreateEvent, title: "Create · byalah" },
  { name: "Profile", path: "/profile", component: PAGES.Profile, title: "Profile · byalah" },
  { name: "Calendar", path: "/calendar", component: PAGES.Calendar, title: "Calendar · byalah", getData: () => computeCalendarData() },
  { name: "Explore", path: "/explore", component: PAGES.Explore, title: "Explore · byalah", getData: () => computeExploreData() },
  { name: "Settings", path: "/settings", component: PAGES.Settings, title: "Settings · byalah" }
];
function getHashPath() {
  let h = window.location.hash || "";
  if (h[0] === "#") h = h.slice(1);
  h = h.split("?")[0];
  if (!h) h = "/";
  return h;
}
function matchRoute(path) {
  for (const route of ROUTES) {
    const params = matchPath(route.path, path);
    if (params) return { route, params };
  }
  return { route: null, params: {} };
}
function makeInitialGlobalState(initialData2) {
  return {
    user: initialData2 && initialData2.user || null,
    cities: initialData2 && initialData2.cities || [],
    feed: initialData2 && initialData2.feed || [],
    myEvents: initialData2 && initialData2.my_events || [],
    discoballLottieUrl: initialData2 && initialData2.discoball_lottie_url || null,
    discoballImageUrl: initialData2 && initialData2.discoball_image_url || null,
    logoSvgUrl: initialData2 && initialData2.logo_svg_url || null,
    lang: typeof window !== "undefined" && window.localStorage && window.localStorage.getItem("byalah_lang") || "ar"
  };
}
const initialData = buildInitialData();
function App() {
  const [path, setPath] = React.useState(getHashPath());
  const [globalState, setGlobalState] = React.useState(() => makeInitialGlobalState(initialData));
  React.useEffect(() => {
    const onHash = () => setPath(getHashPath());
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.hash = "#/";
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);
  const { route, params } = matchRoute(path);
  React.useEffect(() => {
    if (route && route.title) document.title = route.title;
  }, [route && route.name]);
  if (!route) {
    React.useEffect(() => {
      window.location.hash = "#/";
    }, []);
    return null;
  }
  const Page = route.component;
  const data = route.getData ? route.getData(params) : {};
  return /* @__PURE__ */ React.createElement(AnimatePresence, { mode: "wait" }, /* @__PURE__ */ React.createElement(
    Page,
    {
      key: route.name + ":" + (params.id || ""),
      data,
      routeParams: params,
      globalState,
      setGlobalState,
      initialData,
      api,
      storage
    }
  ));
}
ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, null));
