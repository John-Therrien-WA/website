# Visual work: don't fly blind

For any change that affects layout, styling, or imagery: build the site,
render the changed page, and look at the rendered result before declaring
the change done. Markup that parses is not the same as a layout that
works, and a CSS rule that compiles is not the same as a sticky element
that actually sticks. If you can't render the site (Jekyll fails, no
headless browser available, image viewer blocked), stop and report which
step is blocked rather than shipping markup-only changes.

When verifying visual changes, screenshot for layout but extract the
actual DOM text (`page.evaluate(() => document.body.innerText)` or
similar) to verify content. Visually paraphrasing a screenshot can
fabricate text: Claude has previously transcribed "It's Chaos, Drop
me Off" as "It's Chaos Drop No One."

Same trap for position claims (sticky, anchored, frozen): a screenshot
can look right while the element is shifted behind a header or other
overlay. Extract `getBoundingClientRect()` at each scroll position you
assert and verify the number: three iterations of "photo glued to
top" shipped before this caught an 88px offset. Three checks: layout
from PNG, content from DOM, position from rects.
