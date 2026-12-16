import Express from 'express';
import db from '../config/db.js';
import jwt from 'jsonwebtoken';


const productsRouter = Express.Router();
productsRouter.get('/carousel', async (req, res) => {
    try {
        const query = 'SELECT * FROM carousel';
        const [rows] = await db.query(query);
        res.status(200).json(rows);

    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server  error fetching banners' })
    }
})

productsRouter.get('/shoes', async (req, res) => {
    try {
        const query = "SELECT * FROM products WHERE categories_id = 1";
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server  error fetching shoes' })
    }
})

productsRouter.get('/electronics', async (req, res) => {
    try {
        const query = 'SELECT * FROM products WHERE categories_id = 2';
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server errror fetching electronics' })
    }
})

productsRouter.get('/clothes', async (req, res) => {
    try {
        const query = 'SELECT * FROM products WHERE categories_id = 4';
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server errror fetching clothes' })
    }
})

productsRouter.get('/groceries', async (req, res) => {
    try {
        const query = 'SELECT * FROM products WHERE categories_id = 3';
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server errror fetching groceries' })
    }
})
productsRouter.post('/cart', async (req, res) => {
    try {
        const tokenAuth = req.headers.authorization;
        if (!tokenAuth || !tokenAuth.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing token' })
        }
        const token = tokenAuth.split(' ')[1];
        let decoded;
        try {
            decoded = jwt.verify(token, secret);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        const data = req.body.productId
        const query = 'Select * FROM products WHERE id = ?';
        const [rows] = await db.query(query, [data]);
        if (rows.length == 0) {
            return res.status(404).json({ message: 'No Data Found' })
        } else {
            const userId = decoded.userID
            if (!userId) {
                return res.status(401).json({ message: 'Invalid token payload' });
            }
            const query2 = `Insert Into cart (users_id , products_id , quantity) VALUES (?,?,1) 
                            ON DUPLICATE KEY UPDATE quantity = quantity + 1`;

            await db.query(query2, [userId, data]);
            return res.status(200).json({ product: rows[0] })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
})
productsRouter.get('/admin', async (req, res) => {
    try {
        const query = 'SELECT * FROM products'
        const [rows] = await db.query(query);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error)
        res.status(500).json({ message: 'Server errror fetching groceries' })
    }
})
productsRouter.delete('/admin', async (req, res) => {
    try {
        const productId = req.body.productId;
        const query = 'DELETE FROM products WHERE id = ?';
        const [rows] = await db.query(query, [productId]);
        res.status(200).json(rows);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Server error deleting product' })
    }
})
productsRouter.post('/admin', async (req, res) => {
    try {
        const { name, description, price, stock, categories_id, image_url } = req.body;

        const numericPrice = Number(price);
        const numericStock = Number(stock);
        const numericCategoryId = categories_id === '' ? null : Number(categories_id);

        const query =
            'INSERT INTO products (name, description, price, stock, categories_id, image_url) VALUES (?, ?, ?, ?, ?, ?)';
        const [result] = await db.query(query, [
            name,
            description,
            numericPrice,
            numericStock,
            numericCategoryId,
            image_url,

        ]);

        res.status(201).json({
            id: result.insertId,
            name,
            description,
            price: numericPrice,
            stock: numericStock,
            categories_id: numericCategoryId,
            image_url,
        });
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Server error adding product' });
    }
});
productsRouter.get('/orders', async (req, res) => {
    try {
         const tokenAuth = req.headers.authorization;
        if (!tokenAuth || !tokenAuth.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing token' })
        }
        const token = tokenAuth.split(' ')[1];
        let decoded;
        const secret = process.env.JWT_SECRET
        try {
            decoded = jwt.verify(token, secret);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        const userId = decoded.userID;
        const query =  `SELECT
                orders.id,
                orders.user_id,
                orders.product_id,
                orders.quantity,
                products.name,
                products.description,
                products.price,
                products.image_url
            FROM orders
            JOIN products ON orders.product_id = products.id
            WHERE orders.user_id = ?`;

        const [rows] = await db.query(query , [userId]);
        res.status(200).json(rows)
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ message: 'Server error fetching orders' })
    }
})
productsRouter.post('/orders', async (req, res) => {
    try {
        const tokenAuth = req.headers.authorization;
        if (!tokenAuth || !tokenAuth.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing token' })
        }
        const token = tokenAuth.split(' ')[1];
        let decoded;
        const secret = process.env.JWT_SECRET
        try {
            decoded = jwt.verify(token, secret);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        const data = req.body.productId
        const query = 'Select * FROM products WHERE id = ?';
        const [rows] = await db.query(query, [data]);
        if (rows.length == 0) {
            return res.status(404).json({ message: 'No Data Found' })
        } else {
            const userId = decoded.userID
            if (!userId) {
                return res.status(401).json({ message: 'Invalid token payload' });
            }
            const query2 = `Insert Into orders (user_id , product_id , quantity) VALUES (?,?,1) 
                            ON DUPLICATE KEY UPDATE quantity = quantity + 1`;

            await db.query(query2, [userId, data]);
            return res.status(200).json({ product: rows[0] })
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
})

productsRouter.get('/cart', async (req, res) => {
    try {
        const tokenAuth = req.headers.authorization;
        if (!tokenAuth || !tokenAuth.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing token' })
        }
        const token = tokenAuth.split(' ')[1];
        let decoded;
        const secret = process.env.JWT_SECRET
        try {
            decoded = jwt.verify(token, secret);
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' })
        }
        const userId = decoded.userID
        const query = `
            SELECT
                cart.id,
                cart.users_id,
                cart.products_id,
                cart.quantity,
                products.name,
                products.price,
                products.image_url
            FROM cart
            JOIN products ON cart.products_id = products.id
            WHERE cart.users_id = ?
        `;
        const [rows] = await db.query(query, [userId]);
        return res.status(200).json({rows})
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Server error' });
    }
})

productsRouter.get("/form/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const [rows] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
        if (rows.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }
        return res.status(200).json(rows[0]);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
});

productsRouter.post("/form/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { name, description, price, stock, categories_id, image_url } = req.body;

        const [existing] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
        if (existing.length === 0) {
            return res.status(404).json({ message: "Product not found" });
        }

        const current = existing[0];
        await db.query(
            `UPDATE products
             SET name = ?, description = ?, price = ?, stock = ?, categories_id = ?, image_url = ?
             WHERE id = ?`,
            [
                name ?? current.name,
                description ?? current.description,
                price !== "" && price !== undefined ? Number(price) : current.price,
                stock !== "" && stock !== undefined ? Number(stock) : current.stock,
                categories_id !== "" && categories_id !== undefined ? Number(categories_id) : current.categories_id,
                image_url ?? current.image_url,
                id,
            ]
        );

        const [updated] = await db.query("SELECT * FROM products WHERE id = ?", [id]);
        return res.status(200).json({ product: updated[0] });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
});
export default productsRouter;