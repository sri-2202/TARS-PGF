# Content format: activities and practices

Team TARS · Personal Growth Framework · Milestone 2, Task 2, Subtask 1

All activities and practices are stored in **one file: `data/content.json`**. The app reads its screens from this file. To add or change content, edit the data (through the admin screen: footer link "Team: edit content") instead of the code.

`content.js` contains `validateContent()`, which checks that a content file follows the rules below and lists any mistakes in plain words.

## The file at a glance

```
{
  "formatVersion": 1,
  "updatedAt": "2026-12-12",
  "outcomeTags": [ … ],   the shared list of outcomes
  "activities":  [ … ],   games, stories, experiments, quizzes
  "practices":   [ … ]    if-then practices
}
```

## Outcome tags
Outcome tags are a short shared list of reasons plans slip. Activities and practices both use these tags, and that is how an activity finds its matching practice.

| Field | Meaning | Example |
|---|---|---|
| `id` | Short code, no spaces | `phone-pull` |
| `label` | What a participant sees | "Phone pulls me away" |

The starting list has six tags: phone-pull, late-night, low-energy, vague-plan, all-or-nothing and friends-pull. New tags can be added. An activity or practice can only use a tag that is on this list.

## Activity fields

| Field | Required | Meaning |
|---|---|---|
| `id` | Yes | Unique code, e.g. `act-story-11pm` |
| `type` | Yes | `game` (game or challenge), `story` (story or scenario), `experiment` (experiment or simulation) or `quiz` |
| `title` | Yes | Short name shown on the activity |
| `journeyTitle` | No | Featured example journey title (1–80 characters). Shown at the top of Activities. Only for simulated choice-based activities; every option must have 1–3 specific reflection questions and a valid mapped practice. |
| `simulated` | Yes | `true` if the scenario was made up by the team. If it is, the `content` must say so, e.g. "This is a simulated story…" |
| `area` | Yes | `sleep`, `study`, `movement`, `phone` or `general` |
| `minutes` | Yes | About how long it takes (1–60) |
| `summary` | Yes | One line shown before starting |
| `content` | Yes | The instructions or story, as a list of short paragraphs |
| `choicePoint` | Yes, except for quizzes | The moment of decision (see below) |
| `questions` | Quizzes only | Quiz questions (see below). Use an empty list `[]` for other types |
| `reflectionQuestions` | Yes, can be empty | Questions shown at the end |
| `outcomeTags` | Yes | Which outcome tags this activity is about |
| `matchingPracticeIds` | Yes, at least 1 | The practice or practices to suggest at the end |

**Choice point (`choicePoint`)**

| Field | Meaning |
|---|---|
| `prompt` | The question at the moment of choice, e.g. "It is 11:25. What does Meera do next?" |
| `options` | At least 2 choices. Each has `id`, `text`, `feedback` (shown after picking), `outcomeTags` (which outcomes this choice points to; can be empty), an optional `outcome`: a short name for what happens, such as "Worry grows", `practiceId`: the practice suggested **for this choice** (optional; if missing, the activity's `matchingPracticeIds` are used), and `reflectionQuestions`: 1–3 questions shown **straight after this choice**, before any practice. Ask what influenced the choice and what could help next time. Keep them short and non-judgemental |
| `reflectionQuestions` | Shared questions, used for any option that has none of its own. Optional if every option has its own |

**Quiz question (`questions`)**

| Field | Meaning |
|---|---|
| `question` | The question |
| `options` | At least 2 answers |
| `answerIndex` | Which answer is correct, counting from 0 |
| `explanation` | Why, in one or two lines |

## Practice fields

| Field | Required | Meaning |
|---|---|---|
| `id` | Yes | Unique code, e.g. `prac-phone-out` |
| `name` | Yes | Short name |
| `area` | Yes | Same areas as activities |
| `purpose` | Yes | One supportive line on what the practice is for. No promised results |
| `minutes` | Yes | About how long it takes (1–60) |
| `forOutcomeTags` | Yes | Which outcomes this practice is linked to |
| `whenToUse` | Yes | One line: when to use it |
| `ifThen` | Yes | The plan as "If …, then …", with [brackets] for the parts the participant fills in |
| `steps` | Yes | Short steps, in order. The guided practice shows them one at a time |
| `finishMessage` | No | Shown after the last step |
| `logPrompt` | Yes | The optional check-in shown when logging: `question` (e.g. "How was the pause?"), `options` (e.g. Easy / Okay / Tricky; never private or health details) and an optional `followUp`, which is also shown as something to think about after finishing |

## How matching works
0. **First:** if the chosen option has a `practiceId`, that practice is shown first as "Suggested for your choice". This is the outcome-to-practice map.
1. Each activity lists its `matchingPracticeIds`. These practices are suggested at the end.
2. Both activities and practices carry outcome tags. If a participant's choice points to an outcome, practices with the same tag can also be suggested. For example, choosing "Watch just one more video" points to `phone-pull`, which leads to "Phone out of reach at bedtime".

## Content rules
- Content is for college students aged 18–24 and stays short.
- Scenarios the team makes up are marked `simulated: true`, and the content says so. They are never presented as real participant stories.
- There are no therapy or medical claims.
- Content never asks for personal or sensitive details. Log prompts use simple choices.

## What belongs in the data and what belongs in the screen
- **Data (`content.json`):** all words a participant reads, the choices, the feedback, the tags and the links between activities and practices.
- **Screen (`app.js`):** layout, buttons, the order of steps (content → choice → feedback → reflection → suggested practice), and anything that applies to every activity.
