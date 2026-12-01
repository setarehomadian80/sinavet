const pool = require("../config/db");




const buildTree = (items, parentId = null) => {
    return items
        .filter(item => item.parent_id === parentId)
        .map(item => ({
            ...item,
            children: buildTree(items, item.id)
        }));
};



const getNavigation = async () => {
    const result = await pool.query(`
        SELECT id, title, href, parent_id, sort_order
        FROM navigation
        WHERE is_active = TRUE
        ORDER BY sort_order, id
    `);

    return buildTree(result.rows);
};

module.exports = { getNavigation };
// به این روش Recursion (تابع بازگشتی) گفته می‌شه؛ یعنی تابع خودش رو فراخوانی می‌کنه.