import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
  real,
  date,
  index,
  unique,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users } from './users';

export const measurementTypeEnum = pgEnum('measurement_type', [
  'waist',
  'hips',
  'chest',
  'left_biceps',
  'right_biceps',
  'left_thigh',
  'right_thigh',
  'left_calf',
  'right_calf',
  'neck',
  'shoulders',
  'body_fat_pct',
]);

export const photoAngleEnum = pgEnum('photo_angle', ['front', 'side', 'back']);

export const weightLogs = pgTable(
  'weight_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    measuredOn: date('measured_on').notNull(),
    weightKg: real('weight_kg').notNull(),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    unique('weight_logs_user_day_unique').on(t.userId, t.measuredOn),
    index('weight_logs_user_idx').on(t.userId),
  ],
);

export const bodyMeasurements = pgTable(
  'body_measurements',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    measuredOn: date('measured_on').notNull(),
    type: measurementTypeEnum('type').notNull(),
    /** cm for length measurements, % for body fat */
    value: real('value').notNull(),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    unique('body_measurements_user_day_type_unique').on(t.userId, t.measuredOn, t.type),
    index('body_measurements_user_idx').on(t.userId),
  ],
);

export const progressPhotos = pgTable(
  'progress_photos',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    takenOn: date('taken_on').notNull(),
    angle: photoAngleEnum('angle').notNull(),
    /** Vercel Blob URL */
    url: text('url').notNull(),
    weightKg: real('weight_kg'),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [index('progress_photos_user_taken_idx').on(t.userId, t.takenOn)],
);

// Relations
export const weightLogsRelations = relations(weightLogs, ({ one }) => ({
  user: one(users, { fields: [weightLogs.userId], references: [users.id] }),
}));

export const bodyMeasurementsRelations = relations(bodyMeasurements, ({ one }) => ({
  user: one(users, { fields: [bodyMeasurements.userId], references: [users.id] }),
}));

export const progressPhotosRelations = relations(progressPhotos, ({ one }) => ({
  user: one(users, { fields: [progressPhotos.userId], references: [users.id] }),
}));

// Types
export type WeightLog = typeof weightLogs.$inferSelect;
export type NewWeightLog = typeof weightLogs.$inferInsert;
export type BodyMeasurement = typeof bodyMeasurements.$inferSelect;
export type NewBodyMeasurement = typeof bodyMeasurements.$inferInsert;
export type ProgressPhoto = typeof progressPhotos.$inferSelect;
export type NewProgressPhoto = typeof progressPhotos.$inferInsert;
