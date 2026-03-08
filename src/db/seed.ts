import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { config } from 'dotenv';
import { exercises, workouts, workoutExercises, sets } from './schema';

config({ path: '.env' });

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle({ client: sql });

const USER_ID = 'user_3Ac8OfY9xglH0InZWz1ulVvir9P';

async function seed() {
  // Exercises
  const insertedExercises = await db.insert(exercises).values([
    { name: 'Bench Press' },
    { name: 'Squat' },
    { name: 'Deadlift' },
    { name: 'Overhead Press' },
    { name: 'Barbell Row' },
  ]).returning();

  const [benchPress, squat, deadlift, ohp, barbellRow] = insertedExercises;

  // Workouts
  const insertedWorkouts = await db.insert(workouts).values([
    { name: 'Push Day', userId: USER_ID, startedAt: new Date('2026-03-01T09:00:00'), completedAt: new Date('2026-03-01T10:15:00') },
    { name: 'Pull Day', userId: USER_ID, startedAt: new Date('2026-03-03T08:30:00'), completedAt: new Date('2026-03-03T09:45:00') },
    { name: 'Leg Day',  userId: USER_ID, startedAt: new Date('2026-03-05T07:00:00'), completedAt: new Date('2026-03-05T08:30:00') },
  ]).returning();

  const [pushDay, pullDay, legDay] = insertedWorkouts;

  // Workout exercises
  const insertedWE = await db.insert(workoutExercises).values([
    { workoutId: pushDay.id, exerciseId: benchPress.id, order: 1 },
    { workoutId: pushDay.id, exerciseId: ohp.id,        order: 2 },
    { workoutId: pullDay.id, exerciseId: barbellRow.id, order: 1 },
    { workoutId: pullDay.id, exerciseId: deadlift.id,   order: 2 },
    { workoutId: legDay.id,  exerciseId: squat.id,      order: 1 },
    { workoutId: legDay.id,  exerciseId: deadlift.id,   order: 2 },
  ]).returning();

  const [weBench, weOhp, weRow, weDeadliftPull, weSquat, weDeadliftLeg] = insertedWE;

  // Sets
  await db.insert(sets).values([
    // Bench Press
    { workoutExerciseId: weBench.id,        setNumber: 1, reps: 8, weightKg: '80.00' },
    { workoutExerciseId: weBench.id,        setNumber: 2, reps: 8, weightKg: '80.00' },
    { workoutExerciseId: weBench.id,        setNumber: 3, reps: 6, weightKg: '85.00' },
    // Overhead Press
    { workoutExerciseId: weOhp.id,          setNumber: 1, reps: 10, weightKg: '50.00' },
    { workoutExerciseId: weOhp.id,          setNumber: 2, reps: 9,  weightKg: '50.00' },
    { workoutExerciseId: weOhp.id,          setNumber: 3, reps: 8,  weightKg: '52.50' },
    // Barbell Row
    { workoutExerciseId: weRow.id,          setNumber: 1, reps: 10, weightKg: '70.00' },
    { workoutExerciseId: weRow.id,          setNumber: 2, reps: 10, weightKg: '70.00' },
    { workoutExerciseId: weRow.id,          setNumber: 3, reps: 8,  weightKg: '75.00' },
    // Deadlift (Pull Day)
    { workoutExerciseId: weDeadliftPull.id, setNumber: 1, reps: 5, weightKg: '120.00' },
    { workoutExerciseId: weDeadliftPull.id, setNumber: 2, reps: 5, weightKg: '125.00' },
    // Squat
    { workoutExerciseId: weSquat.id,        setNumber: 1, reps: 8, weightKg: '100.00' },
    { workoutExerciseId: weSquat.id,        setNumber: 2, reps: 8, weightKg: '100.00' },
    { workoutExerciseId: weSquat.id,        setNumber: 3, reps: 6, weightKg: '107.50' },
    // Deadlift (Leg Day)
    { workoutExerciseId: weDeadliftLeg.id,  setNumber: 1, reps: 5, weightKg: '130.00' },
  ]);

  console.log('Seed complete: 5 exercises, 3 workouts, 6 workout_exercises, 15 sets');
}

seed().catch(console.error);
