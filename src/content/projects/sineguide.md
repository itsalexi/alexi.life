---
slug: sineguide
title: Sineguide
tagline: Compare movie showtimes across Philippine cinemas and find seats together for your group.
techStack:
  - typescript
  - react
  - cloudflare
  - Cloudflare D1
liveUrl: 'https://sineguide.com'
githubUrl: null
image: /images/projects/sineguide.webp
featured: true
order: -3
---

## May tatlong magkatabi pa ba?

Three of us can watch a movie in Makati after 7. One cinema has 20 seats left. Can we actually sit together?

That’s the part I kept opening tabs for. I built [Sineguide](https://sineguide.com) so we could pick a movie, compare nearby cinemas and send one plan to the group chat.

![Three people looking for a movie in Makati after 7 PM. The 7:25 show at Greenbelt has H9, H10 and H11 together.](/images/projects/sineguide-makati.webp)

## What counts as together?

I look for a run of open seats in the same row. An aisle breaks the run, even when the seat numbers look consecutive. When a cinema shares its seat map, you can see the suggestion before you send it to your friends.

The link keeps the cinema, showtime and suggested seats together. It doesn’t hold them. You still book with the cinema.

## A page for each cinema

Sometimes the group has already picked the mall. You can go straight to the [Greenbelt cinema schedule](https://sineguide.com/cinemas/greenbelt) and see what’s playing there.

I built the site with React and TypeScript. A Cloudflare Worker reads schedules from the cinemas’ public sites and serves the times in the first page of HTML. Seat availability changes faster, so Sineguide checks it separately.
