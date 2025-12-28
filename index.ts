import { $ } from "bun";

const exercises: string[] = [
    "25 Push-ups",
    "30-second Plank",
    "20 Squats",
    "10 Backward Lunges",
    "12 Incline push ups",
    "15 Crunches",
    "10 Sumo Squats",
    "30 Arm circles",
    "8 Burpees",
    "120-second run",
    "10 Leg raises",
    "10 Mountain climbers",
    "45-second Wall Sit",
    "15 Jumping Jacks",
    "20-second Calf Stretch",
    "10 Lunges per leg",
    "Stretch your neck and shoulders"
];

// Utility to pause the script
const sleep = (ms: number) => new Promise((res) => setTimeout(res, ms));

async function speak(text: string) {
    if (!text) return;
    try {
        // We 'await' here so the computer finishes speaking before the timer starts
        await $`echo ${text} | festival --tts`;
    } catch (e) {
        console.error("Festival TTS failed.");
    }
}

async function runExercise(task: string) {
    console.log(`\n[${new Date().toLocaleTimeString()}] 👉 ${task}`);

    // 1. Check if it's a timed exercise (e.g., "30-second")
    const match = task.match(/(\d+)-second/i);

    if (!match) {
        // Regular exercise (reps)
        await speak(task);
        return;
    }

    const seconds = parseInt(match[1] || "0");

    // 2. The Intro
    await speak(task);
    await speak("Get ready... set... go!");

    // 3. The Countdown Loop
    let remaining = seconds;
    while (remaining > 0) {
        // Wait 10 seconds or the remaining time if less than 10
        const step = remaining >= 10 ? 10 : remaining;
        await sleep(step * 1000);
        remaining -= step;

        if (remaining > 0) {
            await speak(`${remaining} seconds left`);
        }
    }
    await speak("Stop! Great job.");

}

console.log("🚀 Personal Trainer active. Every minute a new challenge!");

// Initial run
runExercise(exercises[Math.floor(Math.random() * exercises.length)] || "");

// Schedule every minute
setInterval(() => {
    const task = exercises[Math.floor(Math.random() * exercises.length)] || "";
    runExercise(task);
}, 60000);