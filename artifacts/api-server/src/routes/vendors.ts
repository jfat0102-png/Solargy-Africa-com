import { Router } from "express";
import { db } from "@workspace/db";
import { vendorsTable, reviewsTable } from "@workspace/db/schema";
import { eq, ilike, or, and, sql } from "drizzle-orm";

const router = Router();

router.get("/vendors/stats", async (req, res) => {
  try {
    const [totalResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(vendorsTable);

    const [verifiedResult] = await db
      .select({ count: sql<number>`count(*)::int` })
      .from(vendorsTable)
      .where(eq(vendorsTable.verified, true));

    const stateCounts = await db
      .select({
        state: vendorsTable.state,
        count: sql<number>`count(*)::int`,
      })
      .from(vendorsTable)
      .groupBy(vendorsTable.state);

    const categoryCounts = await db
      .select({
        category: vendorsTable.category,
        count: sql<number>`count(*)::int`,
      })
      .from(vendorsTable)
      .groupBy(vendorsTable.category);

    res.json({
      totalVendors: totalResult?.count ?? 0,
      verifiedVendors: verifiedResult?.count ?? 0,
      statesCovered: stateCounts.length,
      stateCounts,
      categoryCounts,
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch stats" });
  }
});

router.get("/vendors", async (req, res) => {
  try {
    const { q, state, category, featured } = req.query as Record<string, string>;
    const conditions = [];

    if (q) {
      conditions.push(
        or(
          ilike(vendorsTable.name, `%${q}%`),
          ilike(vendorsTable.services, `%${q}%`),
          ilike(vendorsTable.city, `%${q}%`),
          ilike(vendorsTable.description, `%${q}%`),
        )!,
      );
    }
    if (state) conditions.push(eq(vendorsTable.state, state));
    if (category) conditions.push(eq(vendorsTable.category, category));
    if (featured === "true") conditions.push(eq(vendorsTable.featured, true));

    const vendors = await db
      .select()
      .from(vendorsTable)
      .where(conditions.length ? and(...conditions) : undefined)
      .orderBy(vendorsTable.featured, vendorsTable.createdAt);

    res.json(vendors);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch vendors" });
  }
});

router.get("/vendors/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const [vendor] = await db
      .select()
      .from(vendorsTable)
      .where(eq(vendorsTable.id, id));

    if (!vendor) return res.status(404).json({ error: "Vendor not found" });
    res.json(vendor);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch vendor" });
  }
});

router.get("/vendors/:id/reviews", async (req, res) => {
  try {
    const vendorId = parseInt(req.params.id);
    if (isNaN(vendorId)) return res.status(400).json({ error: "Invalid id" });

    const reviews = await db
      .select()
      .from(reviewsTable)
      .where(eq(reviewsTable.vendorId, vendorId))
      .orderBy(reviewsTable.createdAt);

    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

router.post("/vendors", async (req, res) => {
  try {
    const { name, category, state, city, phone, whatsapp, services, description } = req.body;

    if (!name || !category || !state || !city || !phone) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const [vendor] = await db
      .insert(vendorsTable)
      .values({
        name,
        category,
        state,
        city,
        phone,
        whatsapp: whatsapp ?? phone.replace(/\D/g, ""),
        services: services ?? "",
        description: description ?? "",
      })
      .returning();

    res.status(201).json(vendor);
  } catch (err) {
    res.status(500).json({ error: "Failed to create vendor" });
  }
});

router.post("/reviews", async (req, res) => {
  try {
    const { vendorId, rating, comment, author } = req.body;

    if (!vendorId || !rating) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const [review] = await db
      .insert(reviewsTable)
      .values({
        vendorId,
        rating,
        comment: comment ?? "",
        author: author ?? "Anonymous",
      })
      .returning();

    const reviews = await db
      .select({ rating: reviewsTable.rating })
      .from(reviewsTable)
      .where(eq(reviewsTable.vendorId, vendorId));

    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await db
      .update(vendorsTable)
      .set({ rating: avg, reviewCount: reviews.length })
      .where(eq(vendorsTable.id, vendorId));

    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: "Failed to create review" });
  }
});

export default router;
