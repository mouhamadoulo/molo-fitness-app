export * from './client';
export * as schema from './schema';
export {
  // re-export commonly used tables / types at the root for ergonomic imports
  users,
  profiles,
  type User,
  type NewUser,
  type Profile,
  type NewProfile,
} from './schema/users';
export {
  exercises,
  routines,
  routineExercises,
  workoutSessions,
  setLogs,
  type Exercise,
  type NewExercise,
  type Routine,
  type NewRoutine,
  type WorkoutSession,
  type NewWorkoutSession,
  type SetLog,
  type NewSetLog,
} from './schema/workouts';
export {
  foods,
  recipes,
  recipeItems,
  mealEntries,
  dailyTargets,
  waterLogs,
  type Food,
  type NewFood,
  type Recipe,
  type NewRecipe,
  type MealEntry,
  type NewMealEntry,
  type DailyTarget,
  type NewDailyTarget,
  type WaterLog,
  type NewWaterLog,
} from './schema/nutrition';
export {
  weightLogs,
  bodyMeasurements,
  progressPhotos,
  type WeightLog,
  type NewWeightLog,
  type BodyMeasurement,
  type NewBodyMeasurement,
  type ProgressPhoto,
  type NewProgressPhoto,
} from './schema/progress';
