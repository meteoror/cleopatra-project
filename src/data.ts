import type { Post } from './types'

// Edit this array to add or change the posts shown on your blog.
// Separate paragraphs in `content` with a blank line.
export const initialPosts: Post[] = [
  {
    id: 'small-observations',
    title: 'The value of small observations',
    date: '2026-12-08',
    excerpt: 'A collection of little details can become a way of paying attention.',
    content: `I have been trying to notice things without immediately turning them into something useful. The particular shade of afternoon light on a wall, a sentence overheard in passing, the sound of a room before anyone speaks.\n\nNone of these observations are especially important on their own. Together, though, they begin to form a record of being somewhere, at a particular time, with a particular point of view.\n\nMaybe that is enough of a reason to write them down.`,
  },
  {
    id: 'making-things',
    title: 'On making things slowly',
    date: '2026-11-21',
    excerpt: 'Some projects need room to become what they are, rather than a deadline to become finished.',
    content: `It is tempting to measure a project by how quickly it becomes presentable. But the most interesting parts often happen before that: the false starts, the experiments, the decisions that only make sense after trying the opposite.\n\nI want to leave a little more space for that part of the process. To make something, step away, and return with better questions.`,
  },
  {
    id: 'a-place-to-keep-things',
    title: 'A place to keep things',
    date: '2026-10-14',
    excerpt: 'A small home for ideas, unfinished thoughts, and things I do not want to lose.',
    content: `This is a place to collect things worth returning to. It does not need to be comprehensive or particularly polished. A few paragraphs, a reference, a thought that might lead somewhere later.\n\nThe point is simply to keep a record, and to make it pleasant to come back.`,
  },
]
