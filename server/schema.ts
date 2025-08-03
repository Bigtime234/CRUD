import { integer,serial, pgTable,text,timestamp, varchar } from "drizzle-orm/pg-core";
export const posts = pgTable("posts",{
  id:serial("id").primaryKey(),
  title:varchar("title").notNull(),
  content:text("content").notNull(),
  createdAt:timestamp("createdAt").defaultNow().notNull(),
  updatedAt:timestamp("updatedAt").defaultNow().notNull(),
 
})
