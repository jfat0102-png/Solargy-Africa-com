import { Router } from "express";
import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db/schema";
import { eq, arrayContains } from "drizzle-orm";

const router = Router();

router.get("/blog", async (req, res) => {
  try {
    const { tag } = req.query as { tag?: string };

    let posts;
    if (tag) {
      posts = await db
        .select()
        .from(blogPostsTable)
        .where(arrayContains(blogPostsTable.tags, [tag]))
        .orderBy(blogPostsTable.publishedAt);
    } else {
      posts = await db
        .select()
        .from(blogPostsTable)
        .orderBy(blogPostsTable.publishedAt);
    }

    res.json(posts.map((p) => ({ ...p, publishedAt: p.publishedAt.toISOString(), createdAt: p.createdAt.toISOString() })));
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch blog posts" });
  }
});

router.get("/blog/:slug", async (req, res) => {
  try {
    const { slug } = req.params;

    const [post] = await db
      .select()
      .from(blogPostsTable)
      .where(eq(blogPostsTable.slug, slug));

    if (!post) return res.status(404).json({ error: "Post not found" });

    res.json({ ...post, publishedAt: post.publishedAt.toISOString(), createdAt: post.createdAt.toISOString() });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch blog post" });
  }
});

export default router;
