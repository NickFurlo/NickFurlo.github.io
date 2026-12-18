---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: home page (index.html)

Scope: the single-page personal site. Mode: Persuade (visitor emails Nick about a job). Audience: IT/infra hiring managers and rescue/nonprofit contacts equally; UX research secondary.

## Direction contract

THESIS: The site reads like the operations status page an IT team trusts: current roles are services "in service" with live numbers, and thirteen years of work become one career timeline you take in at a glance. It refuses the dark-dev-portfolio hero plus stat-row plus equal-card grid.

OWN-WORLD: Graphite ground (#0e1013) with slightly lifted panels (#15181c), hairline borders (#272c33), and text #e8eaed with muted #9ba3ad. Green (#3fb96b) means only "operational/current". Track colors for the timeline and roles: infrastructure blue #5aa2f5, rescue amber #e9a23b, research violet #b294f2. Figtree for UI and copy, JetBrains Mono only for figures, dates and data. Bordered list panels (status rows, changelog rows), never floating cards.

STORY: The visitor sees who Nick is and his two current roles as equals in one viewport, sees the numbers behind each, scans the full career on the timeline, and drills into experience, projects, publications and capabilities. Every path ends at "Email Nick".

FIRST VIEWPORT: Sticky header (photo thumb + name left; section links + solid "Email Nick" button right). Below it, the name at ~4.4rem with a one-line role sub and the Email/Résumé buttons on the left; the kitten photo at ~11.5rem on the right. Then the green banner "2 roles in service" opening a bordered panel with the Systems Engineer (Rocket) and TNR Program Director (Detroit Alley Cats) rows, each "Operational" with mono KPIs and an "All responsibilities" disclosure.

FORM: Grounded candidate (service status page), chosen from the safer-register hand, seed:7b2723c09031eed0. Signature interaction: the career timeline's bars grow in once, staggered, when the chart enters view (reduced motion: static). Motion grammar: one orchestrated chart reveal; everything else is instant state change (disclosure chevrons, hover color).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Constraints
- Static HTML/CSS on GitHub Pages; content must be in the HTML, not rendered by script.
- All current content stays. Volunteer Senior Broadcast Engineer now ends Sep 2024 (owner, Dec 2026).
- No invented claims; no handwriting/novelty faces.
