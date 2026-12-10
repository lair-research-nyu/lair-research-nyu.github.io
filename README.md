# LAIR @ NYU

Source for the website of the **Lab for Autonomous and Intelligent Robotics (LAIR)** at New York University, served at <https://lair-research-nyu.github.io/>.

## The lab

LAIR is a university research lab that develops robotics algorithms, machine-learning models, and control systems, motivated by in-the-wild applications. The lab began with multi-robot systems and motion planning, and its work has since been applied to marine biology, archaeology, autonomous driving, security systems, and oceanography.

Most current projects use learned policies (imitation learning and vision-language-action models) trained on data the lab collects itself and tested on real hardware:

- **Embodied at Sea**: imitation learning for multi-task underwater manipulation, tested on an ROV in a pool, at Manoel Island Marina, and on the WWII wreck *Coralita X127* in Malta. [Paper](https://arxiv.org/abs/2610.38199) · [Project page](https://lair-research-nyu.github.io/Embodied-at-Sea/) · [Video](https://youtu.be/ExM9tkt8CEE)
- Bimanual manipulation with vision-language-action models
- Real-to-sim-to-real data generation for multi-robot policies
- Autonomous surface vehicles for shark tracking, with the CSULB Shark Lab
- Underwater robot control for shipwreck mapping, with the University of Malta

The lab has moved with its director: University of Waterloo, Cal Poly San Luis Obispo, Princeton University, Harvey Mudd College, and, since January 2026, NYU. Across those homes it has produced about 120 publications and 100 alumni.

## Professor Christopher Clark

LAIR is directed by [Christopher Clark](https://engineering.nyu.edu/faculty/christopher-clark), Director of Experiential Learning and Industry Professor of Mechanical and Aerospace Engineering at the NYU Tandon School of Engineering.

Before joining NYU he worked at Apple for eight years, leading research teams in robotics and autonomous systems. He spent seventeen years as a professor at several institutions, including Harvey Mudd College, where he served as Associate Dean of Research and Experiential Learning. He is a Fulbright Scholar, and in 2011–2012 held the William R. Kenan, Jr. Visiting Professorship for Distinguished Teaching at Princeton University. In 2004 he was an early hire at Kiva Systems (now Amazon Robotics), whose multi-robot systems changed warehouse management.

He holds a Ph.D. in Aeronautics & Astronautics from Stanford University, an M.A.Sc. in Mechanical Engineering from the University of Toronto, and a B.A.Sc. in Engineering Physics from Queen's University.

Contact: <c.clark@nyu.edu>

## CREO

LAIR is part of the [NYU Center for Robotics and Embodied Intelligence (CREO)](https://engineering.nyu.edu/research/centers/nyu-center-robotics-and-embodied-intelligence-creo), which works on research, education, and innovation at the intersection of AI and robotics.

More than 70 NYU faculty, Ph.D. students, and postdoctoral researchers share about 10,000 square feet of robotics research space, including the Center's 6,800-square-foot flagship facility on the ground floor of 370 Jay Street in Downtown Brooklyn. That is where LAIR works, and it includes a pool for underwater testing.

## This repository

The site is plain static HTML with no build step. GitHub Pages serves the `main` branch.

| Path | What it is |
| --- | --- |
| `index.html` | Home: intro, featured project, news, contact |
| `research.html` | All research projects and field sites |
| `people.html` | Director, current members, alumni |
| `person.html` | One member's profile, chosen by `?id=` and filled from `assets/people.js` |
| `publications.html` | Full publication list with filter and search |
| `assets/site.css`, `assets/site.js` | Styles and scripts shared by every page |
| `assets/` | Images and short video clips |
| `legacy/index.html` | The previous site, kept as a single self-contained page at `/legacy/` |

To preview locally:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000/>.

### Common edits

- **Add a member**: add an `<li>` to the `members` list in `people.html`, with its card linking to `person.html?id=<id>`, and add an entry with the same `id` to `assets/people.js`.
- **Edit a profile**: in `assets/people.js`, set `program` (e.g. `M.S. Robotics`), `website` and `linkedin` (full URLs) and `bio` (a few sentences on their research; a blank line starts a new paragraph). Empty fields are left off the page.
- **Add a publication**: add an `<li data-type="...">` to its year in `publications.html`, newest first, holding `<span class="t">Title</span> <span class="a">Authors</span> <span class="v">Venue, date. [links]</span>`. `data-type` is one of `preprint`, `journal`, `conference`, `book`, `thesis`.
- **Add a project**: copy one of the `<li>` blocks in the `index` list in `research.html`.
- **Add a news item**: add an `<li>` at the top of the `entries` list in `index.html`.

The header and footer are repeated in each page, so a change to the navigation has to be made in all four.

Before publishing photos or videos, check that the people in them are happy to appear, and that the work shown is public.
