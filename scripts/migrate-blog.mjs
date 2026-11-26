import postgres from 'postgres';
import fs from 'fs';

if (fs.existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

const dbUrl = process.env.DATABASE_URL || process.env.TRANSACTION_DATABASE_URL || process.env.DIRECT_DATABASE_URL;
if (!dbUrl) {
  console.error("Missing database URL");
  process.exit(1);
}

const sql = postgres(dbUrl, { max: 1 });

async function run() {
  console.log("Applying blog schema migration...");

  await sql`
    DO $$ BEGIN
      CREATE TYPE blog_post_status AS ENUM ('draft', 'published', 'archived');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `;

  await sql`
    DO $$ BEGIN
      CREATE TYPE blog_category AS ENUM ('news', 'solution', 'tips', 'guide');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      category blog_category NOT NULL,
      status blog_post_status NOT NULL DEFAULT 'draft',
      featured_image TEXT,
      author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
      is_pinned BOOLEAN NOT NULL DEFAULT false,
      target_subject_id UUID REFERENCES subjects(id) ON DELETE SET NULL,
      reading_time_minutes INTEGER NOT NULL DEFAULT 3,
      views_count INTEGER NOT NULL DEFAULT 0,
      published_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `;

  await sql`CREATE UNIQUE INDEX IF NOT EXISTS blog_posts_slug_idx ON blog_posts (slug);`;
  await sql`CREATE INDEX IF NOT EXISTS blog_posts_status_published_idx ON blog_posts (status, published_at);`;
  await sql`CREATE INDEX IF NOT EXISTS blog_posts_category_idx ON blog_posts (category);`;
  await sql`CREATE INDEX IF NOT EXISTS blog_posts_pinned_idx ON blog_posts (is_pinned);`;

  await sql`ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;`;

  await sql`
    DO $$ BEGIN
      CREATE POLICY "Allow public read access to published blog posts"
        ON blog_posts FOR SELECT
        USING (status = 'published');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `;

  await sql`
    DO $$ BEGIN
      CREATE POLICY "Allow admins full access to blog posts"
        ON blog_posts FOR ALL
        USING (
          EXISTS (
            SELECT 1 FROM profiles
            WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
          )
        );
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;
  `;

  console.log("✓ blog_posts table and RLS policies created successfully!");
  await sql.end();
}

run().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
