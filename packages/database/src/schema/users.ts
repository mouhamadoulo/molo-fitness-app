import { pgTable, pgEnum, uuid, text, timestamp, integer, real, date } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const sexEnum = pgEnum('sex', ['male', 'female', 'other']);
export const fitnessGoalEnum = pgEnum('fitness_goal', [
  'lose_fat',
  'maintain',
  'recomposition',
  'gain_muscle',
  'performance',
]);
export const activityLevelEnum = pgEnum('activity_level', [
  'sedentary',
  'light',
  'moderate',
  'active',
  'very_active',
]);
export const experienceLevelEnum = pgEnum('experience_level', [
  'beginner',
  'intermediate',
  'advanced',
]);

export const users = pgTable('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  clerkId: text('clerk_id').unique().notNull(),
  email: text('email').notNull(),
  displayName: text('display_name'),
  avatarUrl: text('avatar_url'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const profiles = pgTable('profiles', {
  userId: uuid('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  birthdate: date('birthdate'),
  sex: sexEnum('sex'),
  heightCm: integer('height_cm'),
  startingWeightKg: real('starting_weight_kg'),
  targetWeightKg: real('target_weight_kg'),
  fitnessGoal: fitnessGoalEnum('fitness_goal'),
  activityLevel: activityLevelEnum('activity_level'),
  experienceLevel: experienceLevelEnum('experience_level'),
  kcalTarget: integer('kcal_target'),
  proteinTargetG: integer('protein_target_g'),
  carbsTargetG: integer('carbs_target_g'),
  fatTargetG: integer('fat_target_g'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ one }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
}));

export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type Profile = typeof profiles.$inferSelect;
export type NewProfile = typeof profiles.$inferInsert;
