import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
  integer,
  real,
  boolean,
  jsonb,
  index,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users, experienceLevelEnum } from './users';

export const muscleGroupEnum = pgEnum('muscle_group', [
  'chest',
  'back',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'quads',
  'hamstrings',
  'glutes',
  'calves',
  'core',
  'cardio',
  'full_body',
]);

export const exerciseCategoryEnum = pgEnum('exercise_category', [
  'compound',
  'isolation',
  'machine',
  'bodyweight',
  'cardio',
  'mobility',
]);

export const equipmentEnum = pgEnum('equipment', [
  'barbell',
  'dumbbell',
  'machine',
  'cable',
  'bodyweight',
  'kettlebell',
  'band',
  'other',
]);

export const exercises = pgTable(
  'exercises',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    slug: text('slug').unique().notNull(),
    name: text('name').notNull(),
    primaryMuscle: muscleGroupEnum('primary_muscle').notNull(),
    secondaryMuscles: muscleGroupEnum('secondary_muscles').array().default([]).notNull(),
    category: exerciseCategoryEnum('category').notNull(),
    equipment: equipmentEnum('equipment').notNull(),
    levelMin: experienceLevelEnum('level_min').default('beginner').notNull(),
    instructions: text('instructions'),
    videoUrl: text('video_url'),
    imageUrl: text('image_url'),
    isSeed: boolean('is_seed').default(false).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index('exercises_primary_muscle_idx').on(t.primaryMuscle)],
);

export const routines = pgTable('routines', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  description: text('description'),
  schedulePattern: jsonb('schedule_pattern').$type<{ days: number[]; weeks?: number }>(),
  isArchived: boolean('is_archived').default(false).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const routineExercises = pgTable(
  'routine_exercises',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    routineId: uuid('routine_id')
      .references(() => routines.id, { onDelete: 'cascade' })
      .notNull(),
    exerciseId: uuid('exercise_id')
      .references(() => exercises.id, { onDelete: 'restrict' })
      .notNull(),
    position: integer('position').notNull(),
    superset: text('superset'),
    targetSets: integer('target_sets').notNull(),
    targetRepsMin: integer('target_reps_min'),
    targetRepsMax: integer('target_reps_max'),
    targetWeightKg: real('target_weight_kg'),
    restSeconds: integer('rest_seconds'),
    notes: text('notes'),
  },
  (t) => [index('routine_exercises_routine_idx').on(t.routineId)],
);

export const workoutSessions = pgTable(
  'workout_sessions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    routineId: uuid('routine_id').references(() => routines.id, { onDelete: 'set null' }),
    name: text('name').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }).defaultNow().notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    totalVolumeKg: real('total_volume_kg'),
    avgRpe: real('avg_rpe'),
    notes: text('notes'),
  },
  (t) => [index('workout_sessions_user_started_idx').on(t.userId, t.startedAt)],
);

export const setLogs = pgTable(
  'set_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    sessionId: uuid('session_id')
      .references(() => workoutSessions.id, { onDelete: 'cascade' })
      .notNull(),
    exerciseId: uuid('exercise_id')
      .references(() => exercises.id, { onDelete: 'restrict' })
      .notNull(),
    setIndex: integer('set_index').notNull(),
    weightKg: real('weight_kg'),
    reps: integer('reps'),
    rpe: real('rpe'),
    isWarmup: boolean('is_warmup').default(false).notNull(),
    isPersonalRecord: boolean('is_personal_record').default(false).notNull(),
    completedAt: timestamp('completed_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index('set_logs_session_idx').on(t.sessionId)],
);

// Relations
export const exercisesRelations = relations(exercises, ({ many }) => ({
  routineUses: many(routineExercises),
  sets: many(setLogs),
}));

export const routinesRelations = relations(routines, ({ one, many }) => ({
  owner: one(users, { fields: [routines.userId], references: [users.id] }),
  exercises: many(routineExercises),
  sessions: many(workoutSessions),
}));

export const routineExercisesRelations = relations(routineExercises, ({ one }) => ({
  routine: one(routines, {
    fields: [routineExercises.routineId],
    references: [routines.id],
  }),
  exercise: one(exercises, {
    fields: [routineExercises.exerciseId],
    references: [exercises.id],
  }),
}));

export const workoutSessionsRelations = relations(workoutSessions, ({ one, many }) => ({
  user: one(users, { fields: [workoutSessions.userId], references: [users.id] }),
  routine: one(routines, { fields: [workoutSessions.routineId], references: [routines.id] }),
  sets: many(setLogs),
}));

export const setLogsRelations = relations(setLogs, ({ one }) => ({
  session: one(workoutSessions, {
    fields: [setLogs.sessionId],
    references: [workoutSessions.id],
  }),
  exercise: one(exercises, { fields: [setLogs.exerciseId], references: [exercises.id] }),
}));

export type Exercise = typeof exercises.$inferSelect;
export type NewExercise = typeof exercises.$inferInsert;
export type Routine = typeof routines.$inferSelect;
export type NewRoutine = typeof routines.$inferInsert;
export type RoutineExercise = typeof routineExercises.$inferSelect;
export type WorkoutSession = typeof workoutSessions.$inferSelect;
export type NewWorkoutSession = typeof workoutSessions.$inferInsert;
export type SetLog = typeof setLogs.$inferSelect;
export type NewSetLog = typeof setLogs.$inferInsert;
