#!/usr/bin/env python3
# Generates byalah/src/01_data.js — an embedded snapshot of the byalah Odoo data,
# with all /web/... asset URLs rewritten to local ./assets/ paths.
import json, os

OUT = os.path.join(os.path.dirname(__file__), '..', 'src', '01_data.js')

partners = {
    18130: "mohammed",
    80726: "byalah friend",
    80727: "Layla Al-Rashid",
    80728: "Omar Al-Saud",
    80729: "Noura Al-Qahtani",
    80730: "Faisal Al-Harbi",
    80731: "Sara M.",
    80732: "Khalid A.",
    80733: "Reem T.",
    80734: "Yousef H.",
    80735: "Dana K.",
    80736: "Tariq S.",
    80737: "Hessa N.",
    80738: "Bader F.",
    80739: "Lina Al-Qahtani",
}

# partner_id -> attachment content id (downloaded to assets/avatars/<id>.png)
avatar_map = {80727:192872,80728:192874,80729:192876,80730:192878,80731:192880,
              80732:192882,80733:192884,80734:192886,80735:192888,80736:192890,
              80737:192892,80738:192894}
# partners whose avatar came from /web/image/res.partner/<id>/image_256
partner_img = {80726, 80739, 18130}

cities = [
    {"id":1,"name":"Riyadh","name_ar":"الرياض","emoji":"🕌","sequence":10},
    {"id":2,"name":"Jeddah","name_ar":"جدة","emoji":"🌊","sequence":20},
    {"id":3,"name":"Dammam","name_ar":"الدمام","emoji":"⛵","sequence":30},
    {"id":4,"name":"AlUla","name_ar":"العلا","emoji":"🏜️","sequence":40},
    {"id":5,"name":"Makkah","name_ar":"مكة","emoji":"🕋","sequence":50},
    {"id":6,"name":"Madinah","name_ar":"المدينة","emoji":"🌙","sequence":60},
    {"id":7,"name":"Abha","name_ar":"أبها","emoji":"⛰️","sequence":70},
    {"id":8,"name":"Dubai","name_ar":"دبي","emoji":"🏙️","sequence":80},
    {"id":9,"name":"Kuwait City","name_ar":"مدينة الكويت","emoji":"🏖️","sequence":90},
]
city_by_id = {c["id"]: c for c in cities}

cover_id    = {10:192964,4:192956,8:192960,2:192954,7:192959,3:192955,11:192963,5:192957,6:192958,9:192961,1:192761}
cover_clean = {10:192964,4:192760,8:192766,2:192761,7:192765,3:192762,11:192769,5:192763,6:192764,9:192767,1:None}

# event_id: (name, host_pid, start, location, city_id, description_html, theme, capacity, cost, dress_code)
events_raw = [
    (10,"Lina's Graduation Party",80739,"2026-06-09 17:00:00","Grand Mosque Hall",7,
     "<p>With great pride and joy, we invite you to celebrate Lina's graduation. The evening begins with a short ceremony at 7pm, followed by dinner, music and toasts. Family, friends and mentors all welcome — come share in her milestone.</p><p><b>Dress:</b> Cocktail attire.</p>",
     "night",120,"Free","Cocktail attire"),
    (4,"Maya's 5th Birthday 🎈",80729,"2026-06-11 17:00:00","Garden Villa, Al Shati",3,
     "<p>Five whole years of giggles, glitter and grace. Bring your little ones for cake, face-painting and a magician at 6pm sharp.</p>",
     "classic",60,"Free","Colorful & fun"),
    (8,"Aqeeqah of Abdullah",80730,"2026-06-13 18:00:00","Family Home, Al Aziziyah",5,
     "<p>By the grace of Allah, we welcome our son Abdullah. Join us for a traditional aqeeqah meal — lamb, rice, and Arabic coffee.</p>",
     "classic",80,"Free","Modest elegant"),
    (2,"Layla & Sami's Engagement",80727,"2026-06-14 20:00:00","Al Faisaliah Ballroom",1,
     "<p>With joyful hearts, we invite you to share in the celebration of our engagement. The evening begins with mingling and refreshments, followed by dinner and music until midnight.</p><p><b>Parking:</b> Valet available at the main entrance.</p><p><b>Gifts:</b> Your presence is the greatest gift — but a card with kind wishes is always welcome.</p>",
     "warm_sky",200,"Free","Formal — elegant attire"),
    (7,"Baby Shower for Reem",80727,"2026-06-16 18:00:00","Private Hall, Al Hamra",2,
     "<p>An afternoon of sweets, games and stories — and yes, gender will be revealed at 5pm sharp. Wear something soft and pastel!</p>",
     "classic",35,"Free","Soft pastels"),
    (3,"Sunset Dinner Gathering",80728,"2026-06-19 20:00:00","Rooftop, Corniche",2,
     "<p>An intimate sunset dinner overlooking the Red Sea. Set menu inspired by coastal Hijazi cuisine.</p><p>RSVP a week in advance so we can confirm the kitchen.</p>",
     "coastal",40,"Free","Smart casual"),
    (11,"Friends Reunion Night",80727,"2026-06-23 21:00:00","The Avenues, Lounge",9,
     "<p>Long overdue. Doors at 9, karak at 9:15, stories until late. Everyone welcome — bring whoever you miss.</p>",
     "karak",30,"Free","Casual chic"),
    (5,"Zayd Turns 7 🚀",80730,"2026-06-25 17:00:00","Sky Zone, Riyadh Park",1,
     "<p>Suit up, astronaut — we're launching at 5pm. Trampolines, space-themed games, and a rocket cake await.</p>",
     "desert",50,"Free","Play clothes"),
    (6,"Graduation Celebration 🎓",80728,"2026-06-30 19:00:00","Address Downtown",8,
     "<p>Four years, countless coffees, and one degree later — come help us celebrate. Cocktail attire; canapés and a short speech at 8pm.</p>",
     "night",120,"Free","Cocktail attire"),
    (9,"Ramadan Iftar Gathering",80729,"2026-07-05 18:00:00","Anwar Al Madinah",6,
     "<p>A warm community iftar — dates and karak first, then a full table at maghrib. Stay for taraweeh nearby if you wish.</p>",
     "desert",150,"Free","Traditional"),
    (1,"byalah Welcome",18130,None,None,None,None,"warm_sky",0,"",None),
]

def cover_url(eid):
    cid = cover_id.get(eid)
    return ("assets/covers/%d.jpg" % cid) if cid else None
def clean_url(eid):
    cid = cover_clean.get(eid)
    return ("assets/covers/%d.jpg" % cid) if cid else None

events = []
for (eid,name,host,start,loc,city_id,desc,theme,cap,cost,dress) in events_raw:
    c = city_by_id.get(city_id) if city_id else None
    events.append({
        "id":eid,"name":name,"host_id":host,"host_name":partners.get(host,""),
        "cohost_ids":[],"start":start,"rsvp_deadline":None,
        "location":loc or "","address":"","city_id":city_id,
        "city":(c["name"] if c else ""),"city_emoji":(c["emoji"] if c else ""),
        "description":desc or "","theme":theme or "warm_sky","effect":"none",
        "is_public":True,"state":"published","capacity":cap or 0,
        "cost_per_person":cost or "","dress_code":dress or "",
        "playlist_url":"","link_url":"",
        "cover_url":cover_url(eid),"cover_clean_url":clean_url(eid) or cover_url(eid),
        "share_url":"",
    })

# RSVPs: (id, event_id, partner_id, state) grouped by responded_at
rsvp_dates = {
    "2026-06-02 06:16:18":[(50,8,80726,"no")],
    "2026-05-30 20:53:14":[(46,11,80732,"maybe"),(40,10,80731,"going"),(35,9,80738,"going"),
        (31,8,80737,"maybe"),(25,7,80736,"going"),(20,6,80735,"no"),(16,5,80734,"going"),
        (10,4,80733,"maybe"),(5,3,80732,"going"),(1,2,80731,"going")],
    "2026-05-29 20:53:14":[(47,11,80733,"going"),(41,10,80732,"maybe"),(36,9,80731,"going"),
        (32,8,80738,"going"),(26,7,80737,"maybe"),(21,6,80736,"going"),(17,5,80735,"no"),
        (11,4,80734,"going"),(6,3,80733,"maybe"),(2,2,80732,"going")],
    "2026-05-28 20:53:14":[(48,11,80734,"no"),(42,10,80733,"going"),(37,9,80732,"maybe"),
        (33,8,80731,"going"),(27,7,80738,"going"),(22,6,80737,"maybe"),(18,5,80736,"going"),
        (12,4,80735,"no"),(7,3,80734,"going"),(3,2,80733,"maybe")],
    "2026-05-27 20:53:14":[(49,11,80735,"going"),(43,10,80734,"no"),(38,9,80733,"going"),
        (34,8,80732,"maybe"),(28,7,80731,"going"),(23,6,80738,"going"),(19,5,80737,"maybe"),
        (13,4,80736,"going"),(8,3,80735,"no"),(4,2,80734,"going")],
    "2026-05-26 20:53:14":[(44,10,80735,"going"),(39,9,80734,"no"),(29,7,80732,"maybe"),
        (24,6,80731,"going"),(14,4,80737,"maybe"),(9,3,80736,"going")],
    "2026-05-25 20:53:14":[(45,10,80736,"maybe"),(30,7,80733,"going"),(15,4,80738,"going")],
}
rsvps = []
for when, rows in rsvp_dates.items():
    for (rid,eid,pid,state) in rows:
        rsvps.append({"id":rid,"event_id":eid,"partner_id":pid,"state":state,"responded_at":when})

comments = [
    {"id":10,"event_id":10,"partner_id":80735,"body":"Mabrook ya Lina! So proud of you 🎓","when":"2026-05-31 21:27:13"},
    {"id":11,"event_id":10,"partner_id":80732,"body":"ألف مبروك! إن شاء الله بالتوفيق دائماً","when":"2026-05-31 21:27:13"},
    {"id":12,"event_id":10,"partner_id":80733,"body":"Can't wait to celebrate with you!","when":"2026-05-31 21:27:13"},
    {"id":13,"event_id":10,"partner_id":80731,"body":"تستاهلين كل خير 💛","when":"2026-05-31 21:27:13"},
    {"id":5,"event_id":4,"partner_id":80734,"body":"Bringing the kids — they're already asking about the cake.","when":"2026-05-31 20:53:14"},
    {"id":6,"event_id":6,"partner_id":80736,"body":"Proud of you! 🎓","when":"2026-05-31 20:53:14"},
    {"id":1,"event_id":2,"partner_id":80731,"body":"Can't wait! Congratulations to you both 🤍","when":"2026-05-31 20:53:14"},
    {"id":8,"event_id":9,"partner_id":80737,"body":"إن شاء الله نشوفكم","when":"2026-05-31 20:53:14"},
    {"id":9,"event_id":11,"partner_id":80738,"body":"FINALLY 😭 see you all","when":"2026-05-31 20:53:14"},
    {"id":7,"event_id":9,"partner_id":80734,"body":"Jazakum Allah khair for organizing 🤲","when":"2026-05-31 20:53:14"},
    {"id":2,"event_id":2,"partner_id":80733,"body":"So happy for you! See you there.","when":"2026-05-31 20:53:14"},
    {"id":3,"event_id":2,"partner_id":80735,"body":"ألف مبروك ❤️","when":"2026-05-31 20:53:14"},
    {"id":4,"event_id":4,"partner_id":80732,"body":"Maya is going to love this! We'll be there 🎈","when":"2026-05-31 20:53:14"},
]

db = {
    "partners": partners,
    "avatar_map": avatar_map,
    "partner_img": sorted(partner_img),
    "cities": cities,
    "events": events,
    "rsvps": rsvps,
    "comments": comments,
    # the demo identity you are signed in as after OTP (an existing host, so Home/Profile are rich)
    "demo_user": {"id": 80727, "partner_id": 80727, "name": "Layla Al-Rashid", "email": "layla@byalah.demo"},
    "logo_url": "assets/logo.svg",
}

js = "// AUTO-GENERATED by .byalah-src/gen_data.py — embedded snapshot of byalah Odoo data.\n"
js += "// All /web/content & /web/image URLs rewritten to local ./assets/ paths.\n"
js += "const BYALAH_DB = " + json.dumps(db, ensure_ascii=False, indent=2) + ";\n"

os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, "w").write(js)
print("wrote", OUT, len(js), "bytes;", len(events), "events,", len(rsvps), "rsvps,", len(comments), "comments")
