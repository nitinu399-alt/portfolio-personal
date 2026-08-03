===========================================================
  NITIN UPADHYAY — PORTFOLIO WEBSITE
  Simple Guide (Hinglish)
===========================================================

Bhai, tera website ready hai. Neeche sab kuch simple bhasha
me samjhaya gaya hai — koi coding knowledge ki zarurat nahi.


1) WEBSITE KAISE DEKHE (LOCAL PREVIEW)
---------------------------------------
Bas "index.html" file ko double-click karo, aur wo tere
browser (Chrome/Edge/Safari) me khul jayegi.

Best experience ke liye Chrome ya Edge use karo, aur internet
ON rakho (fonts aur animation library internet se load hoti
hai).


2) WEBSITE KO INTERNET PE LIVE KAISE KARE (FREE)
---------------------------------------
Sabse aasan tarika — Netlify Drop:

  1. Browser me jao: https://app.netlify.com/drop
  2. Is poore "site" folder ko waha drag-and-drop kar do
  3. 10 second me tera website live ho jayega, ek free link
     milega (jaise: https://random-name.netlify.app)
  4. Chahe to Netlify pe free account bana ke apna custom
     naam (jaise nitinupadhyay.netlify.app) bhi rakh sakta hai

Doosra option — GitHub Pages (thoda technical hai, agar
seekhna chahta hai to YouTube pe "GitHub Pages deploy static
website" search kar lena).


3) CONTENT EDIT KAISE KARE
---------------------------------------
Sabse important file: index.html

Isko Notepad, ya better — "VS Code" (free software) me kholo
aur text edit karo. Kuch important jagah:

  - Naam / DOB / Birthplace / Location  → "HERO" section me
    (search karo: <div class="hero-content">)

  - About wala paragraph                → search karo:
    "The Story So Far"

  - Education wala section              → search karo:
    "Bachelor of Science — IT" — tera actual Mumbai University
    B.Sc IT record (CGPI 7.55) already daal diya hai, saath me
    ek chhota "growth chart" bhi hai jo semester-wise SGPI
    dikhata hai (5.50 se 9.40 tak ki climb)

  - Skills wala section (naya add kiya)  → search karo:
    "Foundations" — tere BSc IT ke subjects se skill tags
    banaye hai (Android, Cyber Security, Data Analytics, GIS
    vagera). Jaise-jaise naye skills seekhte jao, bas
    <span class="skill-tag">...</span> wali line copy-paste
    karke naya tag add kar sakte ho

  - Email                                → "nitinu399@gmail.com"
    jaha bhi dikhe, wo teri email hai. Agar change karni ho,
    to Ctrl+F se "nitinu399@gmail.com" search karke sab jagah
    replace kar dena (4 jagah aata hai: hero button nahi,
    contact panel, contact CTA section)


4) FRAMES / HERO ANIMATION
---------------------------------------
assets/frames/ folder me 96 chhoti images hai (f000.webp se
f095.webp tak). Yehi scroll karte waqt hero section me
animate hoti hai. Inhe mat delete/rename karna, warna
animation break ho jayega.


5) FOLDER STRUCTURE
---------------------------------------
site/
 ├─ index.html          → main page
 ├─ css/style.css       → sara design/colors/spacing
 ├─ js/main.js          → sara animation/logic
 ├─ assets/frames/      → hero ki 96 animation frames
 ├─ assets/favicon.svg  → tab icon (chhota N·U logo)
 └─ README.txt          → yeh file


6) KYA HAI ISME (FEATURES)
---------------------------------------
  ✓ Scroll-scrubbed hero animation (Apple product-page style)
  ✓ Scroll karte hi baari-baari: Naam → DOB → Birthplace →
    Location reveal
  ✓ Chapter-style tabs: About / Education / Skills / Contact —
    button dabate hi smooth animated switch
  ✓ Education me real Mumbai University B.Sc IT data + semester
    growth chart (SGPI 5.50 → 9.40)
  ✓ Skills me BSc IT coursework se derived honest skill tags
    (koi fake "expert" claims nahi)
  ✓ Custom gold cursor (desktop pe), magnetic buttons
  ✓ Smooth inertia scroll (Lenis)
  ✓ Copy-email button
  ✓ Fully responsive — mobile, tablet, desktop
  ✓ Reduced-motion support (accessibility)


Koi bhi doubt ho to jo bhi tumne yeh banwaya hai wahi AI se
dobara pooch sakte ho — sirf batana kaunsa section change
karna hai.

Good luck bhai — website solid bani hai. 🖤
