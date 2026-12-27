# Where the headphones man lives on phones

Three spots were tried below `xl`, where there's no nav rail. The footer won (`src/components/footer.tsx`). `man-spots.tsx` has all three and their switcher.

- **nav**: stands on the current word in the sticky nav and hops to the next one. The nav links need `max-xl:pt-7.5 max-xl:pb-2` instead of `max-xl:py-3`, and `<html>` needs `scroll-pt-19`.
- **name**: drops in beside "Kartik!" once the name stops scrambling. Goes right after the name in `header.tsx`.
- **footer**: sits on the footer's top line.

Both `nav` and `name` need these back in `@theme` in `globals.css`:

```css
--animate-skip: skip 450ms ease-in-out;
--animate-land: land 450ms ease-in;

@keyframes skip {
  50% { transform: translateY(-6px); }
}
@keyframes land {
  from { opacity: 0; transform: translateY(-24px); }
  30% { opacity: 1; }
}
```
