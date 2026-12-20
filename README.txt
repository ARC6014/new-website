ARC #6014 WEBSITE
=================

Plain HTML / CSS / JS. No build step, nothing loaded from other servers.
Upload the contents of this folder to any web host (GitHub Pages, Netlify,
the school server). index.html is the home page.

PAGES
  index.html  team.html  robots.html  awards.html  projects.html
  sponsors.html  join.html  contact.html

FILES YOU WILL EDIT
  js/links.js   Every external link, one per line. Paste an address between
                the quotes. A link left as "" keeps its button on the page,
                but the button does not go anywhere yet.
  *.html        All text lives directly in the page files.

HOW THE STYLES ARE ORGANISED
  css/site.css        The few rules every page shares, 1:1 from the design.
  css/<page>.css      Each page's styles, 1:1 from the design.
  css/refine.css      Everything added on top of the design, in numbered
                      sections: fonts, the footer-at-the-bottom page frame,
                      the bigger Our Mission and Awards, the Team roster, the
                      Robots gallery, the Sponsors rows, the wider Projects
                      sections, hover feedback on links, the glide-up on first
                      scroll.
  css/responsive.css  Phone and tablet layout. Desktop is untouched by it.

SCRIPTS
  js/site.js          Links, the two slideshows on Projects, and the glide-up
                      of each block the first time a page is scrolled.

THE GLIDE-UP ON FIRST SCROLL (all pages)
  Nothing is ever hidden. Blocks that are below the window when a page opens
  sit a little low and glide up into place the first time they are reached.
  The distance is the 28px in the ".rv" rule in css/refine.css (and SHIFT in
  js/site.js; keep the two the same).

THE ROBOTS PAGE (robots.html)
  Newest robot across the full width, the two before it side by side, then
  the earlier eight. Each robot is one <article class="robot"> block with its
  photo, year, game and (where known) name.
  - Robot names come from FIRST's records: 2025 Snaptrapper, 2024 carobot,
    2020 Peta j., 2019 Kanka, 2018 Mr. Pink, 2016 Mr. Robort. FIRST lists no
    name for 2026, 2023, 2022, 2021 and 2017. To add one, put
        <p class="robot-name">Name</p>
    after that robot's <p class="robot-game"> line.
  - Photos are images/robots/<year>.jpg, cropped close on the robot. To
    replace one, save the new photo under the same name: 2:1 for the newest
    robot, 16:10 for the next two, 4:3 for the rest.
  - The photos for 2016 to 2021 are still the design's stand-ins and show
    robots from later seasons. Replace them when you have the real ones.

LINKS STILL TO ADD (js/links.js)
  dragonscoutWebsite   Projects > DragonScout > "Website"
  arcboticsFirefox     Projects > Arcbotics > "Firefox"
  arcade               Projects > Sources > ARCade > "Check It Out"
  supplementary        Join Us > "Open the Supplementary"

TEXT TO CHECK
  sponsors.html  The sponsor descriptions were written from public sources
                 (the companies' own sites where available). Please read
                 them once; Master Mutfak in particular was matched by name
                 and logo to mkmastermutfak.com.
  index.html     The hero slogan is still the design's placeholder.
  awards.html    The line "Photos are placeholders ..." is still there, as in
                 the design.

OTHER
  fonts/              Poppins (SIL Open Font License, see fonts/OFL.txt).
  images/             Design images.  images/photos/ = the team's own photos.
  images/robots/      The robot gallery photos.
  images/sponsors/    Sponsor logos.
  Slideshows (projects.html): add or remove photos in the
  data-slides="a.jpg|b.jpg" attribute. The Anatolian Maker Movement one
  shows the design's eight photos, then the team's group photo.
