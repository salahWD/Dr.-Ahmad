import { and, count, eq, or, sql } from "drizzle-orm";
import type { LibSQLDatabase } from "drizzle-orm/libsql";
import type { SQLiteTable } from "drizzle-orm/sqlite-core";
import { articles as articleSeed, treatments } from "@/lib/content";
import * as schema from "./schema";

// Testimonials and patient cases are not seeded: only real ones, added in the
// dashboard, belong on the site.

/** Default week: Monday–Friday 09:00–13:00 and 15:00–18:00, Saturday 09:00–13:00. */
const weekSeed = [1, 2, 3, 4, 5]
  .flatMap((weekday) => [
    { weekday, start: "09:00", end: "13:00" },
    { weekday, start: "15:00", end: "18:00" },
  ])
  .concat([{ weekday: 6, start: "09:00", end: "13:00" }]);

export const defaultSettings = {
  slotMinutes: "60",
  horizonDays: "21",
  minNoticeHours: "3",
  bookingEnabled: "true",
};

async function isEmpty(db: LibSQLDatabase<typeof schema>, table: SQLiteTable) {
  const [row] = await db.select({ n: count() }).from(table);
  return !row || row.n === 0;
}

/** Fills empty tables with the site's original content. Never overwrites existing rows. */
export async function seed(db: LibSQLDatabase<typeof schema>) {
  const [marker] = await db
    .select()
    .from(schema.settings)
    .limit(1);
  if (marker) return;

  if (await isEmpty(db, schema.services)) {
    await db.insert(schema.services).values(
      treatments.map((t, i) => ({
        icon: t.icon,
        titleAr: t.ar[0],
        titleEn: t.en[0],
        summaryAr: t.ar[1],
        summaryEn: t.en[1],
        sortOrder: i + 1,
      })),
    );
  }

  if (await isEmpty(db, schema.articles)) {
    const body = (sections: readonly (readonly [string, string])[]) =>
      sections.map(([h, p]) => `## ${h}\n\n${p}`).join("\n\n");
    await db.insert(schema.articles).values(
      articleSeed.map((a, i) => ({
        slug: a.slug,
        image: `photo:${a.photo}`,
        categoryAr: a.ar.category,
        categoryEn: a.en.category,
        titleAr: a.ar.title,
        titleEn: a.en.title,
        introAr: a.ar.intro,
        introEn: a.en.intro,
        bodyAr: body(a.ar.sections),
        bodyEn: body(a.en.sections),
        sortOrder: i + 1,
      })),
    );
  }

  if (await isEmpty(db, schema.weeklyHours)) {
    await db.insert(schema.weeklyHours).values(weekSeed);
  }

  await db
    .insert(schema.settings)
    .values(
      Object.entries(defaultSettings).map(([key, value]) => ({ key, value })),
    )
    .onConflictDoNothing();
}

const CONTENT_VERSION_KEY = "contentVersion";
const CONTENT_VERSION = "2";

/**
 * Services exactly as first seeded. A row that still matches is replaced with the
 * current text from content.ts; a row edited in the dashboard is left alone.
 */
const firstServices: Record<string, { titleEn: string; summaryEn: string; titleAr: string; summaryAr: string }> = {
  physiotherapy: {
    titleEn: "Physiotherapy session",
    summaryEn: "A one-to-one visit to discuss pain, assess movement and plan the next steps.",
    titleAr: "جلسة علاج فيزيائي",
    summaryAr: "جلسة فردية لمناقشة الألم وتقييم الحركة والاتفاق على الخطوة التالية.",
  },
  "dry-needling": {
    titleEn: "Dry needling",
    summaryEn: "Discuss dry needling with Dr. Ahmad and whether it fits your care plan.",
    titleAr: "العلاج بالإبر الجافة",
    summaryAr: "ناقش مع د. أحمد العلاج بالإبر الجافة ومدى ملاءمته لخطة رعايتك.",
  },
  hijama: {
    titleEn: "Hijama",
    summaryEn: "Ask about wet cupping, what a visit involves and what to consider beforehand.",
    titleAr: "الحجامة",
    summaryAr: "تعرّف إلى الحجامة الرطبة وما تتضمنه الزيارة وما ينبغي مناقشته قبلها.",
  },
  "sports-injury-rehabilitation": {
    titleEn: "Rehabilitation sessions",
    summaryEn: "Work toward the everyday movements or sporting activities that matter to you.",
    titleAr: "جلسات إعادة التأهيل",
    summaryAr: "اعمل على استعادة الحركات اليومية أو الأنشطة الرياضية التي تهمّك.",
  },
};

/** Services added in version 2, inserted unless a service with the same title exists. */
const addedServices = ["fracture-surgery-rehabilitation", "neurological-rehabilitation"];

/** Text columns, without the _ar/_en suffix, where "Dr. Ahmad" becomes "Ahmad". */
const honorificColumns: Record<string, string[]> = {
  services: ["title", "summary"],
  articles: ["category", "title", "intro", "body"],
  cases: ["condition", "title", "summary", "treatment", "outcome"],
};

/**
 * Brings a database seeded with earlier content up to date: real services, no
 * "Dr." title, and the illustrative testimonials and cases taken off the site.
 * Runs once per content version.
 */
export async function upgradeContent(db: LibSQLDatabase<typeof schema>) {
  const [current] = await db
    .select()
    .from(schema.settings)
    .where(eq(schema.settings.key, CONTENT_VERSION_KEY));
  if (current?.value === CONTENT_VERSION) return;

  const s = schema.services;
  for (const [i, t] of treatments.entries()) {
    const next = {
      icon: t.icon,
      titleEn: t.en[0],
      summaryEn: t.en[1],
      titleAr: t.ar[0],
      summaryAr: t.ar[1],
      sortOrder: i + 1,
    };
    const first = firstServices[t.slug];
    if (first) {
      await db
        .update(s)
        .set({ ...next, updatedAt: new Date() })
        .where(
          and(
            eq(s.titleEn, first.titleEn),
            eq(s.summaryEn, first.summaryEn),
            eq(s.titleAr, first.titleAr),
            eq(s.summaryAr, first.summaryAr),
          ),
        );
    } else if (addedServices.includes(t.slug)) {
      const [existing] = await db
        .select({ id: s.id })
        .from(s)
        .where(or(eq(s.titleEn, next.titleEn), eq(s.titleAr, next.titleAr)))
        .limit(1);
      if (!existing) await db.insert(s).values(next);
    }
  }

  for (const [table, columns] of Object.entries(honorificColumns)) {
    for (const column of columns) {
      for (const [suffix, from, to] of [
        ["en", "Dr. Ahmad", "Ahmad"],
        ["ar", "د. أحمد", "المعالج أحمد"],
      ]) {
        const col = sql.raw(`${column}_${suffix}`);
        await db.run(
          sql`UPDATE ${sql.raw(table)} SET ${col} = replace(${col}, ${from}, ${to}) WHERE instr(${col}, ${from}) > 0`,
        );
      }
    }
  }

  await db
    .update(schema.testimonials)
    .set({ published: false })
    .where(eq(schema.testimonials.illustrative, true));
  await db
    .update(schema.cases)
    .set({ published: false })
    .where(eq(schema.cases.illustrative, true));

  await db
    .insert(schema.settings)
    .values({ key: CONTENT_VERSION_KEY, value: CONTENT_VERSION })
    .onConflictDoUpdate({ target: schema.settings.key, set: { value: CONTENT_VERSION } });
}
