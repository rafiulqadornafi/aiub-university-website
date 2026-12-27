# Design Note - AIUB University Website

Student: Rafiul Qador Nafi, ID 26-64541-1

## Brand Identity
The site presents AIUB as modern, trustworthy and student-focused. The monogram logo, navy header, gold highlights and serif headings create an academic identity while teal actions feel fresh and digital. Tagline: "Where Leaders Are Created". Mission: quality education, research and innovation for a changing world.

## Palette and Typography
Primary navy #0B2545 for authority, secondary teal #0F766E for links/buttons, accent gold #F2B134 for badges/highlights with navy text, surface #F8FAFC for alternate sections, body #334155 for readable paragraphs. Merriweather is used for headings and Inter for body text at 16px+ with 1.6 line height.

## Wireframe
```
+------------------------------------------------+
| Logo        Home Academics Admissions Contact  |
+------------------------------------------------+
| HERO: University name, tagline, Apply / Explore |
+------------------------------------------------+
| Stats: Years | Students | Programs | Success   |
+------------------------------------------------+
| Featured Programs (3 cards)                    |
+------------------------------------------------+
| Campus Gallery (6 illustrated cards)           |
+------------------------------------------------+
| Latest Notices                                 |
+------------------------------------------------+
| Footer: mission | links | contact | social     |
+------------------------------------------------+
```
Inner pages reuse the same navbar, section heading, cards and footer. Academics adds search/filter, Admissions adds steps/table/accordion, Notices adds category tabs, Contact adds validated form and lazy map.

## Accessibility and Responsive Design
Mobile-first grids collapse to one column, navigation becomes a hamburger menu, tables scroll inside containers, focus states are visible, landmarks and labels are semantic, alt text is provided, and reduced-motion preferences are respected.
