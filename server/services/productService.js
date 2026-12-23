const pool = require("../config/db");

// ==========================================
// Base Query
// ==========================================

const baseQuery = `
  SELECT
    p.*,
    COALESCE(
      (
        SELECT json_agg(
          json_build_object(
            'id', n.id,
            'title', n.title,
            'href', n.href
          )
          ORDER BY n.id
        )
        FROM public.product_categories pc
        JOIN public.navigation n
          ON n.id = pc.category_id
        WHERE pc.product_id = p.id
      ),
      '[]'::json
    ) AS categories
  FROM public.products p
`;

// ==========================================
// 1. Get All Products
// ==========================================

const getProducts = async () => {
  const { rows } = await pool.query(`
    ${baseQuery}
    ORDER BY p.id ASC
  `);

  return rows;
};

// ==========================================
// 2. Get Product By ID
// ==========================================

const getProductById = async (id) => {
  const { rows } = await pool.query(
    `
      ${baseQuery}
      WHERE p.id = $1
    `,
    [id],
  );

  return rows[0] || null;
};

// ==========================================
// 3. Get Product By Slug
// ==========================================

const getProductBySlug = async (slug) => {
  const { rows } = await pool.query(
    `
      ${baseQuery}
      WHERE p.slug = $1
    `,
    [slug],
  );

  return rows[0] || null;
};

// ==========================================
// 4. Get Products By Category
// ==========================================

const getProductsByCategory = async (categoryId) => {
  const { rows } = await pool.query(
    `
      ${baseQuery}
      WHERE EXISTS (
        SELECT 1
        FROM public.product_categories pc
        WHERE pc.product_id = p.id
        AND pc.category_id = $1
      )
      ORDER BY p.id ASC
    `,
    [categoryId],
  );

  return rows;
};

// ==========================================
// 5. Get Products By Category Href
// ==========================================

const getProductsByCategoryHref = async (href) => {
  const { rows } = await pool.query(
    `
      ${baseQuery}
      WHERE EXISTS (
        SELECT 1
        FROM public.product_categories pc
        JOIN public.navigation n
          ON n.id = pc.category_id
        WHERE pc.product_id = p.id
        AND n.href = $1
      )
      ORDER BY p.id ASC
    `,
    [href],
  );

  return rows;
};

// ==========================================
// 6. Create Product
// ==========================================

const createProduct = async (data) => {
  const {
    name,
    slug,
    brand = null,
    description = null,
    weight = null,
    price,
    discount_price = null,
    image_url = null,
    rating = null,
    is_available = true,
    category_ids = [],
  } = data;

  if (!Array.isArray(category_ids) || !category_ids.length) {
    throw new Error("At least one category is required");
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const { rows } = await client.query(
      `
        INSERT INTO public.products (
          name,
          slug,
          brand,
          description,
          weight,
          price,
          discount_price,
          image_url,
          has_discount,
          rating,
          is_available,
          category_id
        )
        VALUES (
          $1, $2, $3, $4, $5, $6,
          $7, $8, $9, $10, $11, $12
        )
        RETURNING *
      `,
      [
        name,
        slug,
        brand,
        description,
        weight,
        price,
        discount_price,
        image_url,
        discount_price !== null && Number(discount_price) < Number(price),
        rating,
        is_available,
        category_ids[0],
      ],
    );

    const product = rows[0];

    for (const categoryId of category_ids) {
      await client.query(
        `
          INSERT INTO public.product_categories (
            product_id,
            category_id
          )
          VALUES ($1, $2)
          ON CONFLICT DO NOTHING
        `,
        [product.id, categoryId],
      );
    }

    const result = await client.query(`${baseQuery} WHERE p.id = $1`, [
      product.id,
    ]);

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// ==========================================
// 7. Update Product
// ==========================================

const updateProduct = async (id, data) => {
  const allowedFields = [
    "name",
    "slug",
    "brand",
    "description",
    "weight",
    "price",
    "discount_price",
    "image_url",
    "rating",
    "is_available",
  ];

  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const existing = await client.query(
      `
        SELECT *
        FROM public.products
        WHERE id = $1
        FOR UPDATE
      `,
      [id],
    );

    if (!existing.rows.length) {
      await client.query("ROLLBACK");
      return null;
    }

    const updates = [];
    const values = [];

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        values.push(data[field]);
        updates.push(`${field} = $${values.length}`);
      }
    }

    // Update discount status
    if (data.price !== undefined || data.discount_price !== undefined) {
      const current = existing.rows[0];

      const price = data.price !== undefined ? data.price : current.price;

      const discountPrice =
        data.discount_price !== undefined
          ? data.discount_price
          : current.discount_price;

      values.push(
        discountPrice !== null && Number(discountPrice) < Number(price),
      );

      updates.push(`has_discount = $${values.length}`);
    }

    // Update product fields
    if (updates.length > 0) {
      values.push(id);

      await client.query(
        `
          UPDATE public.products
          SET ${updates.join(", ")}
          WHERE id = $${values.length}
        `,
        values,
      );
    }

    // Update product categories
    if (data.category_ids !== undefined) {
      if (!Array.isArray(data.category_ids) || !data.category_ids.length) {
        throw new Error("At least one category is required");
      }

      await client.query(
        `
          DELETE FROM public.product_categories
          WHERE product_id = $1
        `,
        [id],
      );

      for (const categoryId of data.category_ids) {
        await client.query(
          `
            INSERT INTO public.product_categories (
              product_id,
              category_id
            )
            VALUES ($1, $2)
            ON CONFLICT DO NOTHING
          `,
          [id, categoryId],
        );
      }

      // Keep old category_id synchronized
      await client.query(
        `
          UPDATE public.products
          SET category_id = $1
          WHERE id = $2
        `,
        [data.category_ids[0], id],
      );
    }

    const result = await client.query(`${baseQuery} WHERE p.id = $1`, [id]);

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// ==========================================
// 8. Delete Product
// ==========================================

const deleteProduct = async (id) => {
  const result = await pool.query(
    `
      DELETE FROM public.products
      WHERE id = $1
      RETURNING id
    `,
    [id],
  );

  return result.rowCount > 0;
};

// ==========================================
// 9. Search Products
// ==========================================

const searchProducts = async (keyword) => {
  const { rows } = await pool.query(
    `
      ${baseQuery}
      WHERE p.name ILIKE $1
        OR p.brand ILIKE $1
        OR p.slug ILIKE $1
        OR p.description ILIKE $1
      ORDER BY p.id ASC
    `,
    [`%${keyword}%`],
  );

  return rows;
};

// ==========================================
// 10. Get Discounted Products
// ==========================================

const getDiscountedProducts = async () => {
  const { rows } = await pool.query(`
    ${baseQuery}
    WHERE p.has_discount = TRUE
    ORDER BY p.id ASC
  `);

  return rows;
};

// ==========================================
// 11. Filter, Sort and Pagination
// ==========================================

const filterProducts = async (filters = {}) => {
  const {
    category,
    href,
    search,
    brand,
    minPrice,
    maxPrice,
    discount,
    available,
    sort,
    page = 1,
    limit = 16,
  } = filters;

  const conditions = [];
  const values = [];

  const effectivePrice = `
    COALESCE(p.discount_price, p.price)
  `;

  if (category) {
    values.push(category);

    conditions.push(`
      EXISTS (
        SELECT 1
        FROM public.product_categories pc
        WHERE pc.product_id = p.id
        AND pc.category_id = $${values.length}
      )
    `);
  }

  if (href) {
      console.log("Received href:", href);

    values.push(href);

    conditions.push(`
    EXISTS (
      SELECT 1
      FROM public.product_categories pc
      JOIN public.navigation n
        ON n.id = pc.category_id
      WHERE pc.product_id = p.id
      AND (
        n.href = $${values.length}
        OR n.href LIKE ($${values.length} || '/%')
      )
    )
  `);
  }

  if (search) {
    values.push(`%${search}%`);

    conditions.push(`
      (
        p.name ILIKE $${values.length}
        OR p.brand ILIKE $${values.length}
        OR p.slug ILIKE $${values.length}
        OR p.description ILIKE $${values.length}
      )
    `);
  }

  if (brand) {
    values.push(brand);
    conditions.push(`p.brand = $${values.length}`);
  }

  if (minPrice !== undefined && minPrice !== "") {
    values.push(minPrice);
    conditions.push(`${effectivePrice} >= $${values.length}`);
  }

  if (maxPrice !== undefined && maxPrice !== "") {
    values.push(maxPrice);
    conditions.push(`${effectivePrice} <= $${values.length}`);
  }

  if (discount === true || discount === "true") {
    conditions.push("p.has_discount = TRUE");
  }

  if (available === true || available === "true") {
    conditions.push("p.is_available = TRUE");
  }

  const whereClause = conditions.length
    ? `WHERE ${conditions.join(" AND ")}`
    : "";

  const sortOptions = {
    newest: "p.created_at DESC NULLS LAST",
    oldest: "p.created_at ASC NULLS LAST",
    cheapest: `${effectivePrice} ASC NULLS LAST`,
    most_expensive: `${effectivePrice} DESC NULLS LAST`,
    highest_rating: "p.rating DESC NULLS LAST",
    max_discount: `
      CASE
        WHEN p.discount_price IS NOT NULL AND p.price > 0
        THEN (p.price - p.discount_price)::numeric
             / p.price
        ELSE 0
      END DESC
    `,
  };

  const orderBy = Object.prototype.hasOwnProperty.call(sortOptions, sort)
    ? sortOptions[sort]
    : "p.id ASC";

  const currentPage = Math.max(1, parseInt(page, 10) || 1);

  const pageSize = Math.min(100, Math.max(1, parseInt(limit, 10) || 16));

  const offset = (currentPage - 1) * pageSize;

  // Count total products
  const countResult = await pool.query(
    `
      SELECT COUNT(*) AS total
      FROM public.products p
      ${whereClause}
    `,
    values,
  );

  const total = Number(countResult.rows[0].total);

  // Get paginated products
  const { rows } = await pool.query(
    `
      ${baseQuery}
      ${whereClause}
      ORDER BY ${orderBy}, p.id ASC
      LIMIT $${values.length + 1}
      OFFSET $${values.length + 2}
    `,
    [...values, pageSize, offset],
  );

  return {
    products: rows,
    pagination: {
      total,
      page: currentPage,
      limit: pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  };
};

// ==========================================
// 12. Get All Brands
// ==========================================

const getBrands = async () => {
  const { rows } = await pool.query(`
    SELECT DISTINCT brand
    FROM public.products
    WHERE brand IS NOT NULL
      AND TRIM(brand) <> ''
    ORDER BY brand ASC
  `);

  return rows.map((row) => row.brand);
};

// ==========================================
// 12. GET Mazing Deals
// ==========================================
const getAmazingDeals = async ({ page = 1, limit = 5 } = {}) => {
  const offset = (page - 1) * limit;

  const { rows } = await pool.query(
    `
    ${baseQuery}
    WHERE
      p.price > 0
      AND p.discount_price > 0
      AND p.discount_price < p.price
    ORDER BY
      ((p.price - p.discount_price)::numeric / p.price) DESC,
      (p.price - p.discount_price) DESC,
      p.id ASC
    LIMIT $1 OFFSET $2
    `,
    [limit, offset],
  );

  const countResult = await pool.query(`
    SELECT COUNT(*)
    FROM public.products
    WHERE price > 0
      AND discount_price > 0
      AND discount_price < price
  `);

  const total = Number(countResult.rows[0].count);
  const totalPages = Math.ceil(total / limit);

  return {
    products: rows,
    pagination: {
      total,
      page,
      limit,
      totalPages,
    },
  };
};

// ==========================================
// Exports
// ==========================================

module.exports = {
  getProducts,
  getProductById,
  getProductBySlug,
  getProductsByCategory,
  getProductsByCategoryHref,
  createProduct,
  updateProduct,
  deleteProduct,
  searchProducts,
  getDiscountedProducts,
  filterProducts,
  getBrands,
  getAmazingDeals,
};
