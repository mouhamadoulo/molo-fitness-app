import {
  pgTable,
  pgEnum,
  uuid,
  text,
  timestamp,
  integer,
  real,
  date,
  index,
  unique,
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { users } from './users';

export const mealTypeEnum = pgEnum('meal_type', [
  'breakfast',
  'lunch',
  'snack',
  'dinner',
  'pre_workout',
  'post_workout',
]);

export const foodSourceEnum = pgEnum('food_source', ['user', 'open_food_facts', 'seed']);

export const foods = pgTable(
  'foods',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    /** Owner — null when the food is shared / from a public source */
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    brand: text('brand'),
    barcode: text('barcode'),
    source: foodSourceEnum('source').default('user').notNull(),
    /** Macros per 100 g/ml — kcal is computed but stored for fast queries */
    kcalPer100: real('kcal_per_100').notNull(),
    proteinPer100G: real('protein_per_100_g').notNull(),
    carbsPer100G: real('carbs_per_100_g').notNull(),
    fatPer100G: real('fat_per_100_g').notNull(),
    fiberPer100G: real('fiber_per_100_g'),
    servingSizeG: real('serving_size_g'),
    servingLabel: text('serving_label'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [
    index('foods_name_idx').on(t.name),
    index('foods_barcode_idx').on(t.barcode),
  ],
);

export const recipes = pgTable('recipes', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  servings: integer('servings').default(1).notNull(),
  instructions: text('instructions'),
  imageUrl: text('image_url'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const recipeItems = pgTable(
  'recipe_items',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    recipeId: uuid('recipe_id')
      .references(() => recipes.id, { onDelete: 'cascade' })
      .notNull(),
    foodId: uuid('food_id')
      .references(() => foods.id, { onDelete: 'restrict' })
      .notNull(),
    quantityG: real('quantity_g').notNull(),
    position: integer('position').default(0).notNull(),
  },
  (t) => [index('recipe_items_recipe_idx').on(t.recipeId)],
);

export const mealEntries = pgTable(
  'meal_entries',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    /** Either foodId or recipeId is filled, never both */
    foodId: uuid('food_id').references(() => foods.id, { onDelete: 'restrict' }),
    recipeId: uuid('recipe_id').references(() => recipes.id, { onDelete: 'restrict' }),
    mealType: mealTypeEnum('meal_type').notNull(),
    /** When the meal was eaten (date for grouping, ts for sorting) */
    consumedOn: date('consumed_on').notNull(),
    consumedAt: timestamp('consumed_at', { withTimezone: true }).defaultNow().notNull(),
    quantityG: real('quantity_g').notNull(),
    /** Snapshot of macros at time of logging — survives food edits */
    kcal: real('kcal').notNull(),
    proteinG: real('protein_g').notNull(),
    carbsG: real('carbs_g').notNull(),
    fatG: real('fat_g').notNull(),
    notes: text('notes'),
  },
  (t) => [
    index('meal_entries_user_day_idx').on(t.userId, t.consumedOn),
  ],
);

export const dailyTargets = pgTable(
  'daily_targets',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    /** From this date onwards, until a newer target overrides it */
    effectiveFrom: date('effective_from').notNull(),
    kcal: integer('kcal').notNull(),
    proteinG: integer('protein_g').notNull(),
    carbsG: integer('carbs_g').notNull(),
    fatG: integer('fat_g').notNull(),
    waterMl: integer('water_ml'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (t) => [unique('daily_targets_user_from_unique').on(t.userId, t.effectiveFrom)],
);

export const waterLogs = pgTable(
  'water_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => users.id, { onDelete: 'cascade' })
      .notNull(),
    consumedOn: date('consumed_on').notNull(),
    consumedAt: timestamp('consumed_at', { withTimezone: true }).defaultNow().notNull(),
    volumeMl: integer('volume_ml').notNull(),
  },
  (t) => [index('water_logs_user_day_idx').on(t.userId, t.consumedOn)],
);

// Relations
export const foodsRelations = relations(foods, ({ many, one }) => ({
  owner: one(users, { fields: [foods.userId], references: [users.id] }),
  recipeItems: many(recipeItems),
  mealEntries: many(mealEntries),
}));

export const recipesRelations = relations(recipes, ({ one, many }) => ({
  owner: one(users, { fields: [recipes.userId], references: [users.id] }),
  items: many(recipeItems),
}));

export const recipeItemsRelations = relations(recipeItems, ({ one }) => ({
  recipe: one(recipes, { fields: [recipeItems.recipeId], references: [recipes.id] }),
  food: one(foods, { fields: [recipeItems.foodId], references: [foods.id] }),
}));

export const mealEntriesRelations = relations(mealEntries, ({ one }) => ({
  user: one(users, { fields: [mealEntries.userId], references: [users.id] }),
  food: one(foods, { fields: [mealEntries.foodId], references: [foods.id] }),
  recipe: one(recipes, { fields: [mealEntries.recipeId], references: [recipes.id] }),
}));

export const dailyTargetsRelations = relations(dailyTargets, ({ one }) => ({
  user: one(users, { fields: [dailyTargets.userId], references: [users.id] }),
}));

export const waterLogsRelations = relations(waterLogs, ({ one }) => ({
  user: one(users, { fields: [waterLogs.userId], references: [users.id] }),
}));

// Types
export type Food = typeof foods.$inferSelect;
export type NewFood = typeof foods.$inferInsert;
export type Recipe = typeof recipes.$inferSelect;
export type NewRecipe = typeof recipes.$inferInsert;
export type RecipeItem = typeof recipeItems.$inferSelect;
export type NewRecipeItem = typeof recipeItems.$inferInsert;
export type MealEntry = typeof mealEntries.$inferSelect;
export type NewMealEntry = typeof mealEntries.$inferInsert;
export type DailyTarget = typeof dailyTargets.$inferSelect;
export type NewDailyTarget = typeof dailyTargets.$inferInsert;
export type WaterLog = typeof waterLogs.$inferSelect;
export type NewWaterLog = typeof waterLogs.$inferInsert;
