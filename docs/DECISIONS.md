
## Green theme (Pakistan flag green)
- The "steel" colour scale (class names `steel-*`) now holds flag-green shades; base green is #01411C (dark) with light green-tinted neutrals. Class names were kept so no page code changed.
- Colours are stored as R G B channels in `app/globals.css` and read by Tailwind with `<alpha-value>`, so opacity classes like `bg-steel-900/80` work. Before this, those classes and `steel-50/200/400/500/700` were not defined and silently did nothing.
- Gold (brass) accents, red main button and the WhatsApp green button were left unchanged.
- To try another green, change the `--steel-*` values at the top of `app/globals.css`.
