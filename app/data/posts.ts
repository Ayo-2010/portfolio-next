export interface Post {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readingTime: string
  /** Plain-text description of the cover diagram, used where the cover carries meaning. */
  coverAlt: string
  body: string
  featured?: boolean
}

export const posts: Post[] = [
  {
    slug: 'design-systems-second-redesign',
    title: 'Design systems that survive the second redesign',
    excerpt:
      'The first redesign is a style refresh. The second is an audit of every decision you never wrote down.',
    category: 'Engineering',
    date: '2026-11-18',
    readingTime: '8 min read',
    featured: true,
    coverAlt:
      'Diagram of three token layers: primitive values such as blue-500 feeding semantic tokens such as --color-accent, which in turn feed components like Button, Card and Input.',
    body: `Most design systems are judged on how they look in the first release. That is the easy test. The harder test arrives eighteen months later, when the brand changes, a new product team joins, and someone asks why the spacing scale has four values between 12px and 20px.

A system that survives that conversation is not the one with the most components. It is the one where the decisions behind the components are still legible.

## The second redesign is an audit

The first redesign replaces visuals. The second redesign asks questions:

- Which components are actually used, and by whom?
- Which tokens are aliases of aliases?
- Why does this card have a \`shadow\` prop when every card looks the same?
- Who is allowed to add a new spacing value?

If those questions have no written answer, the redesign becomes archaeology. The team rebuilds the system by inference, and the same ambiguity returns in the next cycle.

## Name tokens by role, not by value

The fastest way to make a token set rot is to name it after what it currently looks like.

\`\`\`
--blue-500: #635bff;
--space-16: 16px;
\`\`\`

Those names are facts about the present. The moment the brand shifts or the scale changes, every name becomes a lie — or worse, a permanent exception.

Role-based names describe intent:

\`\`\`
--color-accent: #635bff;
--color-text-muted: #737373;
--space-inline-md: 1rem;
--radius-control: 999px;
\`\`\`

Now the value can change without a migration. A component asks for "muted text", not for "grey 500". When dark mode arrives, only the token values change; the component contract stays intact.

The practical rule: if a token name contains a number that describes its own value, it is probably a primitive, not a decision. Keep a primitive layer if you need one, but do not let product code consume it directly.

## Build the component API for the second consumer

The first consumer of a component is usually the page it was designed for. The second consumer is the one that exposes whether the API is honest.

A button with eleven boolean props is not flexible. It is a component that has absorbed every argument its authors did not want to have. The second consumer will add a twelfth, then a \`variant="special"\` escape hatch, and the system quietly becomes a collection of one-offs with a shared import path.

A calmer API tends to have three parts:

1. A small number of semantic variants — primary, secondary, quiet.
2. Slots for content that genuinely varies.
3. Composition for everything else.

If a new requirement cannot be expressed without a new boolean, that is a design conversation, not a prop.

## Separate primitives from patterns

Primitives are stable: a stack, a grid, a surface, a type style. Patterns are contextual: a pricing card, a project tile, a settings row. Mixing them in one folder hides an important difference in lifespan.

Patterns should be allowed to die. A pricing card that only one page uses should live near that page, not in the global component library. Primitives should be boring and rarely change. When a pattern is adopted by a second product, it earns promotion.

This distinction also limits the blast radius of a redesign. Changing a primitive is a system-wide decision; changing a pattern is a local one.

## Document the decision, not the props

Auto-generated prop tables document the shape of the code. They do not explain when to use a component, when not to, or what problem it solved.

The documentation that survives a redesign answers four questions:

- What is this for?
- When should I not use it?
- What does it depend on?
- What replaced the thing it superseded?

Short is fine. A paragraph and two examples beat a generated API dump nobody reads. If the answer to "when should I not use it?" is "never", the component is probably too generic to be useful.

## Plan the deprecation before you need it

Every system eventually needs to remove something. Teams that plan for it treat removal as a normal maintenance task. Teams that do not end up with three generations of the same card, all technically supported.

A deprecation path needs three things: a replacement, a codemod or a clear manual instruction, and a date. Without a date, deprecation is a suggestion. With a date but no replacement, it is a threat.

## A short checklist

Before calling a design system finished, I want to be able to answer these without opening Figma:

- Can a new page be built without inventing a colour, a spacing value or a font size?
- Does every token name describe intent rather than appearance?
- Does every component have a documented boundary?
- Is there a clear rule for adding, promoting and removing components?
- Can dark mode be enabled by swapping values only?

If any answer is no, the system will survive the first launch and struggle with the second. The point of the work is not the first release. It is the third team that inherits it and can still move quickly.`
  },
  {
    slug: 'focus-states-are-not-decoration',
    title: 'Focus states are not decoration',
    excerpt:
      'Removing the outline is the smallest accessibility bug you can ship, and one of the most expensive to keep.',
    category: 'Accessibility',
    date: '2026-10-27',
    readingTime: '6 min read',
    featured: true,
    coverAlt:
      'Diagram of a Save changes button surrounded by a visible focus ring, with a Tab keycap and a row of button states highlighting focus.',
    body: `Somewhere in almost every stylesheet there is a line like this:

\`\`\`
*:focus { outline: none; }
\`\`\`

It is usually added because the default ring looked wrong against a custom background. It is almost always the beginning of a keyboard accessibility problem.

## The outline is not the bug

The default focus ring is not beautiful. It is, however, a visible, high-contrast indication that the keyboard has moved. Removing it removes the only feedback a keyboard user has.

The bug is not the ring. The bug is that the design did not include a focus state, so the browser's fallback became the design.

A focus state is part of the component, in the same way hover and disabled are. If a button has three states, it has four.

## Use :focus-visible, not :focus

Mouse users do not need a ring on every click. Keyboard users need one on every Tab. \`:focus-visible\` gives you that distinction, and modern browser support is good enough to rely on.

\`\`\`
.button:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
}
\`\`\`

Keep a \`:focus\` fallback only if you are supporting a browser that does not understand \`:focus-visible\`. In practice, that fallback should show the ring rather than hide it.

There is a second trap: never set \`outline: none\` and then rely on a \`box-shadow\` that is clipped by \`overflow: hidden\`. The ring exists in the CSS but not on the screen.

## Contrast is part of the state

A focus ring that is technically present but visually lost is not a focus state. The indicator needs enough contrast against both the component and the page behind it.

This matters most in dark interfaces. A 1px dark blue ring on a near-black surface is invisible. Either use a light ring with a dark offset, or place a solid offset ring around the element so it separates from its background:

\`\`\`
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
  box-shadow: 0 0 0 4px var(--color-bg);
}
\`\`\`

Now the ring reads on both light and dark surfaces without inventing a second visual language.

## Custom widgets need real focus

A div with a click handler is not a button. If it must behave like one, it needs a role, a tab stop and keyboard handlers for Enter and Space. Better: use the button.

For composite widgets — tabs, menus, listboxes — the pattern is usually one tab stop for the group and arrow keys within it. That is roving tabindex or \`aria-activedescendant\`, not thirty tab stops in a row.

The test is simple: unplug the mouse, open the page, and try to complete the primary task. If you get stuck, the widget is not finished.

## Focus must not be obscured

WCAG 2.2 added a requirement that the focused component is not entirely hidden by other content. Sticky headers, cookie banners and chat widgets are the usual offenders.

Two fixes work in practice:

- Add \`scroll-margin-top\` to focusable elements so anchor scrolling leaves room for the sticky header.
- Keep fixed overlays out of the path of keyboard focus, or make them dismissible before they can cover a target.

This is a layout problem, not an ARIA problem. No amount of \`aria-label\` will move a banner that sits on top of the element.

## Skip links are still worth it

A skip link is one line of markup and a small amount of CSS. It saves keyboard users from tabbing through the entire navigation on every page.

\`\`\`
<a class="skip-link" href="#main">Skip to content</a>
\`\`\`

Make sure it becomes visible on focus, points at a real \`id\`, and that the target is focusable — \`<main id="main" tabindex="-1">\` if necessary.

## Test with the keyboard you ship

Accessibility checklists are useful, but they are not a substitute for using the product without a mouse. Ten minutes of Tab, Shift+Tab, Enter, Escape and arrow keys will find more than an automated scan.

A small working checklist:

- Every interactive element is reachable by Tab.
- Every focused element is visibly focused.
- Focus order follows the visual order.
- Escape closes overlays and returns focus to the trigger.
- The skip link works on every page.
- Focus rings remain visible in both themes and at 200% zoom.

Focus states are not decoration. They are the difference between an interface that can be used and one that can only be looked at.`
  },
  {
    slug: 'mechatronics-and-frontend-state',
    title: 'What Mechatronics taught me about frontend state',
    excerpt:
      'A control loop and a component tree fail in surprisingly similar ways. Both punish copied state and hidden feedback.',
    category: 'Craft',
    date: '2026-09-30',
    readingTime: '5 min read',
    coverAlt:
      'Diagram of a closed feedback loop connecting Input, State, View and Feedback around a single owner badge.',
    body: `I am a Mechatronics Engineering student at FUTMinna studying how software meets hardware. The way the course asks you to think about systems has changed how I write frontend code.

The useful overlap is not hardware. It is feedback.

## Every interface is a control loop

A control system has a sensor, a controller, an actuator and a measured result. A frontend has a data source, a component tree, an interaction and a rendered result. In both cases, the system is only stable when the feedback is honest.

The failure modes rhyme:

- The sensor reports a stale value, so the controller acts on the past.
- The controller keeps a private copy of the measurement, and the copy drifts.
- The actuator moves, but nothing observes the result.
- The system oscillates because it reacts to its own output.

Most "state bugs" I have fixed are one of those four.

## One source of truth is not a slogan

In a lab, you do not keep two copies of a sensor reading and hope they agree. On the frontend, it is common to copy server data into local state "just for editing", then forget to reconcile after a failed save.

The pattern that survives is boring: derive what can be derived, store what must be stored, and make the boundary explicit. A form has draft state because the user is editing it. A list has server state because someone else owns it. A total is derived because it is arithmetic.

When the same fact lives in two places, one of them is already wrong; you just have not noticed yet.

## Hysteresis is a UI feature

In control systems, hysteresis prevents a system from flipping endlessly around a threshold. In interfaces, the same idea shows up as debounce, as a minimum display time for loading states, and as not closing a menu the instant the pointer leaves it by one pixel.

A button that submits on every keystroke, a tooltip that flickers as the cursor moves, a filter that re-renders on each character — those are systems without hysteresis. The fix is rarely "make it faster". It is "decide when the state is allowed to change".

## Failure modes deserve design time

A lab report asks what happens when a sensor fails. A frontend review should ask the same:

- What does this screen look like when the request fails?
- What does it look like when the list is empty?
- What happens if the user double-submits?
- What if the content is three times longer than the mockup?
- What if the network is slow but not dead?

These are not edge cases. They are the normal operating conditions of a real product. A component that only handles the happy path is a prototype with a deployment pipeline.

## Feedback must be observable

A motor that moves without a sensor is open-loop. It might work, or it might be pushing against a wall while drawing current. An interface that submits without showing the result is the same: the user cannot tell whether the action worked.

Optimistic UI is a legitimate technique, but it needs a visible reconciliation path. If the request fails, the interface has to say so and restore the previous state. Silent rollback is indistinguishable from a bug.

## What I take from the course

I am early in the programme, so the honest summary is this: it has made me more suspicious of hidden state and less impressed by complexity.

The habits I carry into frontend work:

- Name the inputs before writing the component.
- Keep one owner for each fact.
- Design the failure state before the success animation.
- Make the result visible.
- Prefer a stable system over a clever one.

None of that requires a soldering iron. It requires the same question a control loop asks: what is actually happening, and how would I know?`
  },
  {
    slug: 'nuxt-on-a-3g-connection',
    title: 'Shipping a Nuxt site on a 3G connection',
    excerpt:
      'Performance work is not a build step at the end. It is a set of decisions about what you refuse to send.',
    category: 'Performance',
    date: '2026-08-12',
    readingTime: '7 min read',
    coverAlt:
      'Diagram of a payload budget bar split into HTML, CSS, Fonts, JavaScript and deferred Images, with notes on two font families, lazy-loaded images and per-route JavaScript.',
    body: `Most of my users are on phones, and many of those phones are not on fast, reliable connections. A portfolio or a business site that takes eight seconds to become usable is not premium, regardless of how it looks in a screenshot.

This is the practical process I use on Nuxt projects to keep them honest on a throttled connection.

## Start with a budget, not a score

A Lighthouse score is a diagnosis, not a target. The target is a budget:

- JavaScript shipped before interaction: under 150KB compressed for a content site.
- Largest Contentful Paint: under 2.5s on a mid-range Android over fast 3G.
- Cumulative Layout Shift: under 0.1.
- Fonts: two families maximum, with \`display: swap\`.

Write the budget down. Without one, every new dependency is "small" and the total is nobody's problem.

## Fonts are the quiet tax

Web fonts are often the largest thing on a text-heavy page. A single variable font can be 100KB or more, and a second family doubles it.

What works for me:

- One text family, one mono family, and nothing else.
- Preconnect to the font host, and self-host the files when the project allows it.
- Subset to the characters actually used, especially for display type.
- Use \`font-display: swap\` and match the fallback metrics closely so the swap does not shift the layout.

If a typeface cannot justify its weight, it does not ship. Personality is worth something; it is not worth a second of blank text on every visit.

## Images are the other half

Every project image should have:

- A fixed aspect ratio on its container.
- Responsive sources, not one 2400px file.
- \`loading="lazy"\` below the fold, and eager only for the real LCP image.
- Width and height attributes so the browser can reserve space.

For screenshots specifically, a 1440px capture is not a delivery format. Serve a compressed, correctly sized version, and let the layout do the cropping.

## JavaScript should be earned per route

Nuxt makes it easy to ship a lot of JavaScript. It also gives you the tools to avoid it:

- Keep heavy interactive widgets behind \`<ClientOnly>\` or a lazy component boundary.
- Use route-level code splitting so the work index does not download the case-study layout.
- Avoid animation libraries on pages that only need a fade. CSS transitions are free.
- Check what a page actually imports before adding a dependency.

A page that renders content should not need the JavaScript for a dashboard it does not contain.

## Hydration is part of the cost

Server-rendered HTML gets content on screen quickly. Hydration makes it interactive. Both matter, but they are not the same deadline.

For content-led pages, I want the text readable before hydration finishes. That means:

- No critical content behind a \`v-if\` that depends on client state.
- No layout that reflows when the client takes over.
- No theme flash: apply the stored theme in an inline head script before first paint.

For interactive islands, hydrate deliberately and late. A contact form does not need to be interactive while the hero is still painting.

## Measure under the conditions you claim

I test with Chrome DevTools throttled to "Fast 3G" and 4x CPU slowdown, on a cold cache. Then I repeat on a real phone if one is available.

A desktop Lighthouse run on a fast connection is a vanity metric. The question is what a person on a bus sees.

The numbers I care about, in order:

1. Can I read the headline before the page is interactive?
2. Does anything jump while the fonts and images arrive?
3. How long until the primary action works?
4. What is the total transferred bytes for a first visit?

## Cache what does not change

Static assets should be immutable and cached. HTML should be revalidated. API responses that are expensive to produce should be cached at the edge, with a short stale window.

On Nuxt, that usually means:

- Long \`cache-control\` for hashed assets.
- A sensible \`max-age\` and \`stale-while-revalidate\` for public JSON endpoints.
- Server routes that degrade gracefully when a third-party API is slow or rate-limited.

A page should not break because GitHub is having a bad minute. Fetch, cache, and fall back.

## A short checklist

- Budget written and enforced.
- Two font families maximum, preconnected and swapped.
- Fixed dimensions on every image and embed.
- No page ships the JavaScript of another page.
- Theme applied before first paint.
- Third-party data cached with a fallback.
- Tested on throttled mobile, cold cache.

None of this is exotic. It is mostly restraint. The fastest site is the one that decided what not to send.`
  },
  {
    slug: 'reading-a-design-handoff',
    title: 'Reading a design handoff like an engineer',
    excerpt:
      'A handoff is not a picture of a screen. It is a set of claims about behaviour, and some of them are missing.',
    category: 'Process',
    date: '2026-07-21',
    readingTime: '6 min read',
    coverAlt:
      'Diagram of a design mockup showing one default state, with three missing states — Loading, Empty and Error — listed beside it.',
    body: `A Figma file usually shows the ideal state of a screen at one width with perfect content. The build has to handle the other states, the other widths and the content nobody wrote.

Reading a handoff well is less about pixel inspection and more about finding the questions the design did not answer.

## Read the flow before the frames

Start with the order of screens, not the detail of the first one. What is the user trying to finish? Where can they leave? Where do they come back to?

A frame in isolation can look correct and still be wrong in sequence. The classic example is a multi-step form where every step has a "continue" button but no visible way back, or a success screen with no route to the thing it just created.

I write the flow as a list of states before writing any markup:

1. Entry point
2. Empty state
3. Loading state
4. Populated state
5. Validation or error state
6. Success state

If the design only covers step four, the other five are mine to design, and they need agreement before implementation.

## Hunt for the missing states

The most expensive rework comes from states that were never drawn. The usual suspects:

- **Empty** — first use, no data, no results after filtering.
- **Loading** — what holds the layout while data arrives?
- **Error** — request failed, permission denied, validation rejected.
- **Long content** — a name with 60 characters, a description with three paragraphs.
- **Partial data** — optional fields that are sometimes absent.
- **Permission variants** — a read-only user, an expired session.

I ask about these in writing. A short message listing the states and proposing defaults is usually enough. It is much cheaper than shipping a screen that collapses the first time a real record appears.

## Interrogate the type and spacing system

A design that uses fourteen font sizes and eleven spacing values is not a system yet. Before building, I check:

- Is there a type scale, or one-off sizes?
- Are spacing values on a consistent rhythm?
- Do similar components share padding, radius and border treatment?
- Are colours tokens or literals?

If the answers are unclear, I propose a reduced scale and confirm it. Implementing an inconsistent system faithfully produces an inconsistent product; reducing it is part of the engineering work, not disobedience.

## Build the data before the pixels

For anything with real content, I define the data shape first: a project, a listing, a programme, a user. Then I build one component against representative data, including the awkward records.

This catches problems early:

- A field that is sometimes empty and breaks the layout.
- A list that needs pagination the design did not anticipate.
- A label that is translated or longer than expected.
- A sort order that the interface never exposes.

Once the shape is stable, the visual work is mostly mapping.

## Ask questions in a form that can be answered

"Does this look right?" invites a yes. "Should the filter persist when the user navigates back?" invites a decision.

Good handoff questions are specific, bounded and include a recommendation:

- "When the list is empty after filtering, should we show the reset action or the full catalogue?"
- "The card title can run to three lines. Do we clamp at two and expose the full title on the detail page, or let the card grow?"
- "Should the mobile menu lock background scroll?"

Engineers who ask these questions early are not slowing the project down. They are preventing a second round of design after the build.

## Keep an implementation note

After the questions are answered, I keep a short record in the repository: decisions made, deviations from the design, and the reason. It does not need to be formal.

This is the document the next developer reads when they wonder why the card clamps at two lines or why the mobile filter is a sheet instead of a sidebar. Without it, they will assume the build is wrong and "fix" it.

## What good collaboration looks like

The best handoffs I have worked with had three qualities:

1. The designer knew which states were unresolved and said so.
2. The engineer proposed behaviour instead of waiting for a pixel.
3. Both agreed on what "done" meant before the build started.

A handoff is not the end of design. It is the point where the design meets the content, the constraints and the browser — and where most of the real decisions get made.`
  },
  {
    slug: 'robotics-from-software-to-hardware',
    title: 'From software to hardware: what robotics teaches about interfaces',
    excerpt:
      'A robot moves because feedback is honest. The same is true of a frontend interface.',
    category: 'Robotics',
    date: '2026-12-01',
    readingTime: '7 min read',
    coverAlt:
      'Diagram of a robot arm showing sensor input, controller logic, and actuator output forming a closed feedback loop.',
    body: `I am a Mechatronics Engineering student at FUTMinna studying how software meets hardware. Robotics is where software meets physics, and the gap between the two is smaller than it looks.

A robot moves because of feedback. A sensor measures the world, a controller decides what to do, and an actuator moves. If the sensor lies, the robot drives into a wall. If the controller keeps a stale copy of the measurement, it corrects the past instead of the present. If nothing observes the result, the system is open-loop — it might be working, or it might be humming against an obstacle while drawing current.

Frontend interfaces fail in the same ways.

## The interface is a control loop

In a control system, you have:

- **Sensor**: measures the current state.
- **Controller**: compares the measured state to the desired state.
- **Actuator**: acts on the difference.
- **Feedback**: the result of the action, measured again.

In a frontend:

- **Sensor**: the user's click, the API response, the form input.
- **Controller**: the component logic, the state update.
- **Actuator**: the DOM re-render, the navigation, the toast.
- **Feedback**: the visual change the user sees.

The failure modes rhyme exactly:

- The sensor reports a stale value, so the controller acts on the past.
- The controller keeps a private copy of the measurement, and the copy drifts.
- The actuator moves, but nothing observes the result.
- The system oscillates because it reacts to its own output.

Most UI bugs I have fixed are one of those four.

## One source of truth

In a lab, you do not keep two copies of a sensor reading and hope they agree. You name the instrument, you record the reading, and you treat the instrument as the owner of that fact.

On the frontend, it is common to copy server data into local state "just for editing", then forget to reconcile after a failed save. Now you have two versions of the truth, and one of them is already wrong.

Derive what can be derived. Store what must be stored. Make the boundary explicit. A form has draft state because the user is editing it. A list has server state because someone else owns it. A total is derived because it is arithmetic.

## Hysteresis is a UI feature

In control systems, hysteresis prevents a system from flipping endlessly around a threshold. A thermostat does not turn the heater on at 19.9°C and off at 20.0°C; it waits until the temperature crosses a band.

Interfaces need the same idea:

- Debounce a search input so it does not re-render on every keystroke.
- Show a loading state for a minimum time so it does not flicker.
- Do not close a menu the instant the pointer leaves it by one pixel.

A button that submits on every keystroke is a system without hysteresis. The fix is rarely "make it faster". It is "decide when the state is allowed to change".

## Failure modes deserve design time

A lab report asks what happens when a sensor fails. A frontend review should ask the same:

- What does this screen look like when the request fails?
- What does it look like when the list is empty?
- What happens if the user double-submits?
- What if the content is three times longer than the mockup?
- What if the network is slow but not dead?

These are not edge cases. They are the normal operating conditions of a real product.

## Feedback must be observable

A motor that moves without a sensor is open-loop. It might work, or it might be pushing against a wall while drawing current. An interface that submits without showing the result is the same: the user cannot tell whether the action worked.

Optimistic UI is legitimate, but it needs a visible reconciliation path. If the request fails, the interface has to say so and restore the previous state. Silent rollback is indistinguishable from a bug.

## What I take from the course

I am early in the programme, so the honest summary is this: it has made me more suspicious of hidden state and less impressed by complexity.

The habits I carry into frontend work:

- Name the inputs before writing the component.
- Keep one owner for each fact.
- Design the failure state before the success animation.
- Make the result visible.
- Prefer a stable system over a clever one.

None of that requires a soldering iron. It requires the same question a control loop asks: what is actually happening, and how would I know?`
  },
  {
    slug: 'iot-connected-devices-and-the-web',
    title: 'IoT and the physical web: connecting devices without the complexity',
    excerpt:
      'Connected devices do not need an app for everything. A web interface can be the simplest control surface.',
    category: 'IoT',
    date: '2026-11-15',
    readingTime: '6 min read',
    coverAlt:
      'Diagram of sensors and devices connecting to a web dashboard over a local network.',
    body: `Connected devices do not need an app for everything. A thermostat, a sensor array, or a relay board can be controlled through a web interface, and often that is the simplest, most reliable option.

The temptation in IoT is to build a custom mobile app for every device. It is also the most expensive mistake. An app requires an app store, a build pipeline, version management, and users who remember to update it. A web interface requires a browser, which every device already has.

## Start with the network, not the interface

Before thinking about buttons and screens, think about how the device talks. The usual choices:

- **Local network**: The device exposes an endpoint on the same Wi-Fi. Fast, private, works without internet.
- **Cloud bridge**: The device phones home, and the app talks to a server. Works remotely, but depends on a third party staying online.
- **Direct**: Bluetooth or similar, one phone to one device. Simple, but not scalable.

I prefer local-first where possible. A device on the local network should be controllable without leaving the house, without creating an account, and without an internet connection. Everything else is an optional layer on top.

## The web as the control surface

A web interface for an IoT device has clear advantages:

- Zero installation. The user opens a URL or scans a QR code.
- Works on any device with a browser — phone, laptop, tablet.
- No app store review, no updates to push, no version skew.
- Easy to embed in existing dashboards or home-automation systems.

The trade-off is that the interface must be honest about connectivity. If the device is offline, the page should say so, not show stale data behind a disabled button.

## State across the network

IoT introduces latency and unreliability that a local web app does not have. The command you send might not arrive. The state you read might be seconds old. The device might reboot mid-request.

Design for that:

- Show the last known state, and mark it as stale when the connection drops.
- Queue commands when offline, and replay them when the device returns.
- Confirm actions with a visible change, not an assumption.
- Never assume a toggle switch means the device has actually changed state until you hear back.

## Security is part of the interface

A device on the network is an attack surface. A web interface for it should:

- Require authentication for anything that changes state.
- Use HTTPS where possible, even locally (self-signed certificates are better than nothing).
- Not expose credentials in frontend code.
- Default to deny: if you are not sure a request is allowed, reject it.

The interface is not just how the user controls the device. It is also the boundary that keeps the device safe.

## Keep it boring

The best IoT interface is the one the user forgets is there. The lights turn on. The sensor reads. The door locks. The web page is just the remote control, and it should be as unremarkable as one.`
  },
  {
    slug: 'software-engineering-is-not-just-coding',
    title: 'Software engineering is not just writing code',
    excerpt:
      'The code is the easy part. The decisions around it—testing, naming, boundaries, and failure—are the engineering.',
    category: 'Engineering',
    date: '2026-10-05',
    readingTime: '8 min read',
    coverAlt:
      'Diagram of a codebase showing code, tests, documentation, and architecture as layers of a system.',
    body: `The code is the easy part. Anyone can write a function that works on their machine. The engineering is everything around it: the tests, the boundaries, the naming, the failure handling, and the decision about whether to write the code at all.

## Write less code

The best line of code is the one you do not write. Every line is a liability: it needs to be read, understood, tested, maintained, and eventually deleted. Before writing a feature, ask whether it can be solved with configuration, with an existing component, or by saying no.

When you do write code, write it for the person who will read it in six months. That person is probably you, and you will have forgotten why you wrote it.

## Name for intent, not for shape

\`function handleSubmit()\` tells me when it runs, not what it does. \`function registerUser()\` tells me what it does. Good names reduce the cognitive load of reading code.

The same applies to variables, components, and files. \`data\` is a bad name. \`userProfile\` is better. \`isLoading\` is better than \`status\`. If a name needs a comment to explain it, the name is wrong.

## Boundaries matter

Code without boundaries is a ball of mud. Separate:

- What fetches data from what displays it.
- What validates input from what saves it.
- What decides business rules from what renders UI.

A component that fetches data, formats dates, checks permissions, and renders a button is doing four jobs. Split it. Each piece can be tested in isolation, and each piece can change without breaking the others.

## Tests are not optional

A test suite is not a gate you pass before deployment. It is a specification that runs itself. Write tests for:

- The happy path.
- The empty state.
- The error state.
- The boundary condition.

If a test takes ten minutes to run, nobody will run it. Keep tests fast, focused, and isolated.

## Failure is a feature

Software fails. Networks drop, APIs change, users click buttons twice. The question is not whether it fails, but what happens when it does.

Design the failure state before the success animation:

- Show an error message that tells the user what to do next.
- Retry transient failures with backoff.
- Allow undo where possible.
- Never leave the user wondering whether their action worked.

## Engineering is a team sport

Code is read more often than it is written. Write code that is easy to review, easy to test, and easy to delete. Document decisions, not just APIs. When in doubt, choose the simpler option. Complexity is easy to add and painful to remove.`
  },
  {
    slug: 'agile-framework-that-ships',
    title: 'An agile framework that actually ships',
    excerpt:
      'Agile works when the ceremonies serve the software, not the other way around.',
    category: 'Process',
    date: '2026-09-14',
    readingTime: '7 min read',
    coverAlt:
      'Diagram of a sprint cycle showing planning, build, review, and retrospective as a continuous loop.',
    body: `Agile works when the ceremonies serve the software, not the other way around. A stand-up is not a status report to a manager. A sprint is not a container for as many tickets as possible. A retrospective is not a meeting where nothing changes.

## Start with the outcome

Every sprint should begin with a question: what will be true at the end of this week that is not true now? Not "how many story points can we complete?" but "what can we ship, demonstrate, and learn from?"

If the answer is nothing, the sprint is a ceremony without a purpose.

## Plan in small slices

A two-week sprint is a boundary, not a target. Break work into slices that can be finished in a day or two. A slice should be usable, testable, and reversible. If you cannot ship it, it is not a slice; it is a step toward one that might never arrive.

## The board is the truth

The task board should reflect reality, not optimism. A task in "in progress" means someone is actively working on it. A task in "done" means it is reviewed, tested, and merged. If the board does not match reality, it is decoration, not a tool.

## Stand-ups are for surfacing blockers

Three questions, answered quickly:

- What did I finish yesterday?
- What am I doing today?
- What is blocking me?

The stand-up is not for solving problems. It is for finding them. Solve them after the meeting, with the people who need to be in the room.

## Retrospectives must change something

A retrospective with no action items is a complaint session. Every retrospective should end with one or two concrete changes, owned by someone, revisited next time. If nothing changes, stop holding them.

## Ship small, ship often

A feature that sits in a branch for three weeks is a feature that cannot be found, cannot be tested by users, and cannot be rolled back if it is wrong. Ship small slices. Ship behind flags if necessary. But ship.

## Agile is not a framework you follow

It is a set of habits: small slices, frequent feedback, visible progress, and the willingness to change course. The ceremonies are optional. The habits are not.`
  },
  {
    slug: 'component-driven-development',
    title: 'Component-driven development without the over-engineering',
    excerpt:
      'Build small, compose often, and let the components earn their place in the library.',
    category: 'Craft',
    date: '2026-08-20',
    readingTime: '6 min read',
    coverAlt:
      'Diagram of UI components arranged from small atoms to larger organisms, showing how composition builds interfaces.',
    body: `Build small, compose often, and let the components earn their place in the library.

## Start with the page

Do not build a component library in advance. Build the page first. When you see the same pattern twice — a card, a button, a modal — extract it. When you see it three times, it belongs in the shared library.

A component that has never been used twice is a guess, not a component.

## Small components compose better

A button should do one thing: trigger an action. It should not fetch data, validate forms, or route to a page. Those concerns belong elsewhere. A small component is easy to test, easy to style, and easy to reason about.

Composition is how you build complexity. A form is composed of inputs, labels, and buttons. A page is composed of a header, a sidebar, and a content area. Each piece has one job.

## Props should be explicit

A component with eleven boolean props is not flexible; it is a component that has absorbed every argument its authors did not want to have. Prefer:

- A small number of semantic variants — primary, secondary, quiet.
- Slots for content that varies.
- Composition for everything else.

If a new requirement cannot be expressed without a new boolean, that is a design conversation, not a prop.

## Document the boundary

Every component should answer four questions:

- What is this for?
- When should I not use it?
- What does it depend on?
- What does it emit?

A component without a documented boundary is a black box. Someone will use it wrong, and nobody will know why.

## Patterns die, primitives stay

Primitives are stable: a stack, a grid, a surface, a type style. Patterns are contextual: a pricing card, a project tile, a settings row. Patterns should be allowed to die when nobody uses them. Primitives should be boring and rarely change.`
  },
  {
    slug: 'testing-frontend-with-real-users',
    title: 'Testing frontend code with real users, not just snapshots',
    excerpt:
      'A passing test suite does not mean a working interface. Watch someone use it.',
    category: 'Quality',
    date: '2026-07-03',
    readingTime: '7 min read',
    coverAlt:
      'Diagram of a test pyramid beside a person using a device, showing that real-user testing complements automated checks.',
    body: `A passing test suite does not mean a working interface. It means your assertions passed. Watch someone use the product, and you will find what the tests missed.

## Test the behaviour, not the implementation

A test that clicks a button and checks that a function was called is testing implementation. A test that fills a form, submits it, and checks that a confirmation appears is testing behaviour. Behaviour survives refactors; implementation tests break when you rename a function.

## The test pyramid, in practice

- **Unit tests** for pure functions: formatting, validation, calculations. Fast, cheap, plentiful.
- **Integration tests** for components that work together: a form and its submission handler.
- **End-to-end tests** for the critical path: sign up, create a project, checkout. Slow, expensive, few.

Most teams invert this. They write end-to-end tests for everything and wonder why the suite takes an hour to run.

## Test the states, not just the happy path

Every interactive component has more than one state:

- Empty: no data, no results.
- Loading: waiting for the network.
- Error: the request failed.
- Success: the data arrived.
- Partial: some data is missing.

Test all of them. The happy path is the easiest to imagine and the least likely to be what the user actually sees.

## Real users find real problems

Automated tests cannot find a button that is too small to tap on a phone, or a form that is confusing to someone who has never seen it before. Watch someone use the product for ten minutes. You will learn more than a thousand snapshots will tell you.

## Keep tests fast

If a test suite takes fifteen minutes to run, nobody will run it before pushing. If it takes thirty seconds, they will. Speed is a feature of your test suite.`
  },
  {
    slug: 'design-tokens-as-decisions',
    title: 'Design tokens as decisions, not decoration',
    excerpt:
      'A token is a named decision about intent. Everything else is just a value.',
    category: 'Design Systems',
    date: '2026-06-10',
    readingTime: '6 min read',
    coverAlt:
      'Diagram of three token layers: primitive values feeding semantic tokens, which feed component tokens.',
    body: `A token is a named decision about intent. Everything else is just a value.

## Values rot, decisions last

\`--blue-500: #635bff;\` is a fact about the present. The moment the brand shifts, the name becomes a lie. \`--color-accent: #635bff;\` is a decision: this is the accent colour. The value can change without changing the name.

Name tokens by role, not by appearance:

- \`--color-accent\`, not \`--color-blue-500\`
- \`--space-inline-md\`, not \`--space-16\`
- \`--radius-control\`, not \`--radius-8\`

## Three layers

1. **Primitives**: raw values. Colours, spacing, radii, font sizes. Stable, rarely change.
2. **Semantic tokens**: intent. \`--color-text-primary\`, \`--color-surface-card\`. Reference primitives.
3. **Component tokens**: specific to a component. \`--button-primary-bg\`. Reference semantic tokens.

A component should consume component or semantic tokens, never primitives directly. When dark mode arrives, only the token values change; the component contract stays intact.

## Document the decision

Auto-generated token lists document the shape. They do not explain why a token exists, when to use it, or when not to. Keep a short note alongside each semantic token: what it is for, what it replaces, and what depends on it.

## Tokens are a contract

A design system is not a collection of components. It is a contract between design and code about what values exist, what they mean, and who is allowed to change them. Tokens make that contract legible.`
  },
  {
    slug: 'accessibility-is-not-a-checklist',
    title: 'Accessibility is not a checklist',
    excerpt:
      'An accessible interface is one someone can actually use, not one that passes an automated scan.',
    category: 'Accessibility',
    date: '2026-05-20',
    readingTime: '6 min read',
    coverAlt:
      'Diagram of a webpage with a screen reader, keyboard focus ring, and colour contrast checker beside it.',
    body: `Accessibility is not a checklist. Passing every rule in an automated audit does not mean a person can use your interface. It means your code avoids a known set of machine-detectable problems.

## Automated scans catch the easy problems

Axe, Lighthouse, and similar tools will tell you about missing alt text, low colour contrast, and empty buttons. Those are real problems, and they are worth fixing. But they are the surface layer.

An automated scan cannot tell you whether:

- A screen reader user can understand what a custom widget does.
- A keyboard user can complete the primary task without getting stuck.
- The reading order makes sense when the stylesheet is removed.
- The error message tells someone what to do next.

Those are human questions, and they need human answers.

## Start with semantic HTML

The strongest accessibility foundation is free: use the right element for the job.

- A button that triggers an action should use the button element, not a div with a click handler.
- A link that navigates should use an anchor element, not a styled span.
- A group of related options should be in a fieldset element with a legend element.
- Headings should describe the content, not just look large.

Semantic HTML gives you keyboard support, screen reader announcements, and focus behaviour for free. Recreating those with ARIA and JavaScript is possible, but it is also where bugs hide.

## Focus is a feature, not a style

Removing the focus outline because it looks wrong is one of the most common accessibility bugs. The outline is how a keyboard user knows where they are. If you remove it, replace it with something equally visible.

Use the focus-visible pseudo-class so mouse users do not see a ring on every click, but keyboard users always do.

The focus-visible rule draws a visible ring only when the element is focused via keyboard. It works alongside the focus state to give keyboard users clear feedback without cluttering the experience for mouse users.

And never hide focus behind an overflow container or a sticky header.

## Test without a mouse

Ten minutes of Tab, Shift+Tab, Enter, Space, and Escape will find more than an automated scan:

- Can every interactive element be reached?
- Does focus follow the visual order?
- Does Escape close overlays?
- Can you complete the main task without touching a mouse?

If the answer to any of these is no, the interface is not accessible, regardless of what the audit says.

## Accessibility is a practice, not a gate

It is not something you check before launch. It is part of how you build: who you design for, what states you consider, and how you test. A checklist can remind you. It cannot replace the judgment of watching someone use your product.`
  }
]

export const featuredPosts = posts.filter((post) => post.featured)

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug)
}

export function getAdjacentPosts(slug: string) {
  const index = posts.findIndex((post) => post.slug === slug)
  if (index === -1) return { previous: undefined, next: undefined }
  return {
    previous: posts[index - 1],
    next: posts[index + 1]
  }
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(new Date(value))
}
