import { ATHLETEOP_PATH } from "./nextapp-project-paths";
import { NEXTAPP_PATH } from "./companies";

/*
 * /nextapp/athleteop: NextApp's third project, ATHLETEOP (the app is named AthleteOpCenter), on its
 * own page.
 *
 * Facts: the client's brief (2026-12-10: a platform for athletes — workouts, exercises, nutrition,
 * training recommendations and performance records; meal intake and workout routines recommended from
 * the athlete's own goals) and the app's design file (AthleteOpCenter.pdf). Everything below is on its
 * screens: its line "Your training command center"; for athletes aged 14–18; programs generated from
 * sport, position, age and goal (its terms summary); the seven-step setup; today's workout with
 * recommended weights, swaps, form cues and a 3RM test every two months; Game Day; the calendar and
 * Skills practice plans; arm care; the PR board, sport metrics and stats; the meal guide, food log and
 * nutrition timing; and its paywall's four lines. No AI, medical or health-monitoring claims are made:
 * the file shows none.
 *
 * Assets (public/images/nextapp/athleteop/): screens/ are the file's frames rendered at 2.25x (878 px
 * wide, corners transparent); icon / mark / word are the app's icon, its target mark and its wordmark,
 * keyed off the file's dark ground. Never mixed with any other project's assets.
 */
export { ATHLETEOP_PATH };

const S = (key, alt) => ({ src: `/images/nextapp/athleteop/screens/${key}.webp`, width: 878, height: 1899, alt });

export const AO_SCREENS = {
  home: S("home", "Home: Good morning, Maya — the calendar, today's workout (Lower Body Strength, 16 exercises, about 45 minutes), nutrition for a strength day and the PR board"),
  sports: S("sports", "Step 3 of 7: What sports do you play? Baseball and Soccer selected, Softball available, eight more sports coming soon"),
  position: S("position", "Step 4 of 7: What position do you play? Pitcher for baseball, Midfielder for soccer"),
  goal: S("goal", "Step 6 of 7: What's your main goal? Gain Muscle, Lose Fat, Improve Performance (selected) or Stay Healthy"),
  season: S("season", "Step 7 of 7: In-season or off-season, and a summary of the answers before the program is built"),
  building: S("building", "Building your program: loading pitcher and midfielder exercises, setting the age tier, adding ACL-prevention work, starting the Foundation phase, preparing today's meal guide"),
  workout: S("workout", "Lower Body Strength in progress: Full Gym, Foundation phase, a 3RM test due, and Trap Bar Deadlift with a recommended 135 lb"),
  swap: S("swap", "Swap exercise: alternatives to Trap Bar Deadlift in the same hinge category, each with its last weight"),
  form: S("form-video", "Form video for Trap Bar Deadlift with three form cues"),
  rm: S("rm-test", "Test your 3-rep max: Back Squat, Bench Press and Trap Bar Deadlift, tested every two months"),
  complete: S("complete", "Workout complete: 42 minutes, 24 sets, 8,450 lb of volume, and a new PR on Trap Bar Deadlift"),
  gameDay: S("game-day", "Game Day: vs Eagles at 6:00 PM — a light pre-game workout, pre-game arm care and game-day nutrition"),
  calendar: S("calendar", "Calendar for October: games, practices, tournaments and skill work, with today's team practice and skills session"),
  plans: S("practice-plans", "Practice plans for Baseball · Pitcher: Pitcher Velocity Builder, Command & Control, Fielding for Pitchers"),
  armCare: S("arm-care", "Arm Care: the pre-activity protocol, 3 of 8 done"),
  prBoard: S("pr-board", "PR Board: Back Squat, Bench Press and Trap Bar Deadlift 3RMs, each placed against athletes of the same group"),
  metrics: S("metrics", "Sport metrics: bat speed, exit velocity, pitch speed and 60-yard dash, with a training insight"),
  stats: S("stats", "Stats: 86% consistency this month, 12 workouts and 96,400 lb of volume"),
  mealGuide: S("meal-guide", "Meal Guide for a strength day: 2,600 kcal, 150 g protein, 320 g carbs, 80 g fat, with pre-workout, post-workout and dinner meals"),
  foodLog: S("food-log", "Today's Log: 1,430 of 2,600 kcal, with breakfast, lunch and pre-workout"),
  timing: S("timing", "Nutrition timing: pre-game, pre-workout, during and post-workout windows timed to today's practice"),
};

export const ATHLETEOP = {
  path: ATHLETEOP_PATH,
  name: "ATHLETEOP",
  app: "AthleteOpCenter",
  number: "03",
  portfolio: `${NEXTAPP_PATH}#nx-work`,
  icon: { src: "/images/nextapp/athleteop/icon.webp", width: 520, height: 492 },
  mark: { src: "/images/nextapp/athleteop/mark.webp", width: 520, height: 520 },
  word: { src: "/images/nextapp/athleteop/word.webp", width: 900, height: 196 },
  share: { url: "/images/nextapp/athleteop/share.jpg", width: 1200, height: 630, alt: "ATHLETEOP: the AthleteOpCenter daily dashboard on a phone" },
  seo: {
    title: "ATHLETEOP: Athlete Training, Workout & Nutrition App | NextApp | The Lincoln Media",
    description:
      "ATHLETEOP (AthleteOpCenter) is an athlete training app by NextApp: programs built from sport, position, age and goal, recommended weights, meal plans and nutrition timing, Game Day mode and performance records.",
  },

  hero: {
    eyebrow: "NextApp · Project 03",
    tag: "Your training command center",
    title: ["Train for", "your sport.", "Eat for", "your goal."],
    intro:
      "ATHLETEOP is a training platform for athletes. It builds each athlete's program from their sport, position, age and goal, then recommends the day's workout and meals, and keeps their records.",
    meta: [
      { k: "App", v: "AthleteOpCenter" },
      { k: "For", v: "Athletes aged 14–18" },
      { k: "Sports", v: "Baseball · Softball · Soccer" },
      { k: "Built by", v: "NextApp" },
    ],
  },

  // The setup: the app's own steps, each answer shaping the program
  build: {
    kicker: "Seven steps to a program",
    title: "Answer for yourself. Get a program built for you.",
    lead: "Programs are generated from the athlete's sport, position, age and goals, then the app assembles the plan.",
    cards: [
      { key: "sports", label: "Sport", note: "Baseball, softball or soccer — select all that apply." },
      { key: "position", label: "Position", note: "One position per sport tailors the exercises and drills." },
      { key: "goal", label: "Goal", note: "Gain muscle, lose fat, improve performance or stay healthy." },
      { key: "season", label: "Season", note: "In-season or off-season, then a summary before the build." },
      { key: "building", label: "Build", note: "Exercises loaded, age tier set, phase started, meal guide prepared." },
    ],
  },

  workout: {
    kicker: "Today's workout",
    title: "A plan for the day, with the weight to lift.",
    lead: "Warmup, strength, speed & agility and cooldown, for a full gym, a home gym or bodyweight, phase by phase: Foundation, Strength, Power, Deload.",
    timer: "12:04",
    sides: [
      { key: "swap", name: "Swap", note: "Alternatives in the same category, each with its last weight. The swap applies to this session only." },
      { key: "form", name: "Form", note: "A form video and numbered cues for every exercise." },
      { key: "rm", name: "3RM test", note: "Every two months, the heaviest weight for three clean reps." },
      { key: "complete", name: "Done", note: "Duration, sets and volume, a new PR detected, recommendations updated." },
    ],
  },

  fuel: {
    kicker: "Nutrition",
    title: "Meals matched to the day's training.",
    lead: "A meal guide for the day type and the athlete's goal, a log of what was eaten, and eating windows timed to practice.",
    macros: [
      { v: 2600, unit: "kcal", k: "Energy" },
      { v: 150, unit: "g", k: "Protein" },
      { v: 320, unit: "g", k: "Carbs" },
      { v: 80, unit: "g", k: "Fat" },
    ],
    macroNote: "Strength day · Improve Performance, from the Meal Guide",
    screens: ["mealGuide", "foodLog", "timing"],
    windows: [
      { k: "Pre-game", v: "3–4 hrs before" },
      { k: "Pre-workout", v: "1–2 hrs before" },
      { k: "During", v: "During activity" },
      { k: "Post-workout", v: "Within 30 min" },
    ],
  },

  record: {
    kicker: "Performance records",
    title: "Every rep on the record.",
    prs: [
      { lift: "Back Squat", v: "185", note: "3RM · Top 15" },
      { lift: "Bench Press", v: "135", note: "3RM · Above" },
      { lift: "Trap Bar Deadlift", v: "225", note: "3RM · Top 25" },
    ],
    consistency: 86,
    screens: ["prBoard", "metrics", "stats"],
  },

  season: {
    kicker: "Around the training",
    title: "Built around the season.",
    // the app's own paywall lines, and the screens behind them
    tiles: [
      { key: "gameDay", name: "Game Day mode", note: "A light pre-game workout or a rest day, pre-game arm care and game-day nutrition." },
      { key: "calendar", name: "Calendar", note: "Games, practices, tournaments and skill work, with reminders." },
      { key: "plans", name: "Skills plans", note: "Practice plans for the sport and position, added to the calendar." },
      { key: "armCare", name: "Arm care", note: "Pre-activity, post-activity and rest-day protocols." },
    ],
  },

  close: {
    title: ["Unlock your training", "command center."],
    line: "ATHLETEOP (AthleteOpCenter), an athlete training app by NextApp.",
  },
};
