# cleopatra project

this is a faux blog site i made for a school project. not much more of note

## post formatting guide thing

post format is as so:

```ts
{
  id: 'my-new-post',
  title: 'My New Post',
  date: '2026-12-10', // YYYY-MM-DD (done w roman stuff for the theme tho LOL)
  excerpt: 'A short introduction to my post.',
  content: `This is the first paragraph.

This is the second paragraph.`,
}
```

some pointers:
- `id` should be unique;
- `date` uses `STRING`, and;
- `content` supports multiple paragraphs separated by a blank line.
