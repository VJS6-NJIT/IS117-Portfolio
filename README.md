# IS117 Portfolio

Vincent Steiner — IS117-005, NJIT.

## Build A/B

- [Project-focused layout A](layout-a.html) — selected
- [Résumé-focused layout B](layout-b.html)
- [Build A/B and Improve record](build-ab.html#improve)
- [Original plan](PLAN.md)
- [Public résumé draft](resume.html)

## Setup

Run `python -m http.server 8000` (or `py -m http.server 8000` on Windows) from the repository root and open http://localhost:8000. GitHub Pages is planned to publish from main, root folder.

## Build status — December 8, 2026

Both layouts are built using static HTML, CSS and JavaScript instead of the originally proposed React setup to simplify deployment and isolate layout differences. All six local checks passed on each layout, as confirmed by me. I chose A because it highlights recent progress and current projects. Published-site checks passed on December 8. Konrad Sikorski provided review feedback on December 8 in [Issue #3](https://github.com/VJS6-NJIT/IS117-Portfolio/issues/3). A fix is proposed in [Issue #4](https://github.com/VJS6-NJIT/IS117-Portfolio/issues/4); independent reviewer retry and post-change published checks are still pending.

## Projects and profiles

- [COMMON THREAD](https://github.com/VJS6-NJIT/IS117-Brand-Studio)
- [Nippon Collective](https://github.com/VJS6-NJIT/IS117-Nippon-Collective) — ongoing educational storefront; repository currently identifies solo work
- [Portfolio repository](https://github.com/VJS6-NJIT/IS117-Portfolio)
- [GitHub](https://github.com/VJS6-NJIT)
- [LinkedIn](https://www.linkedin.com/in/vincent-steiner-0814a3233/)

## Improve — December 9, 2026

Run `node tests/verify-improve.mjs` to verify required page content and links in both layouts. This source-level check does not prove external websites are reachable, mobile appearance, or a classmate retry. The Improve work adds direct storefront links and corrects stale checkout claims. The checkout flows are demos and do not process payments. The full career reflection remains in Canvas, not this public repository.

AI drafted the initial code and helped organize documentation. I supplied and approved the content, selected the layout and verified both versions locally.
