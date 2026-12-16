 const tokenAuth = req.headers.authorization;
        if (!tokenAuth || !tokenAuth.startsWith('Bearer ')) {
            return res.status(401).json({ message: 'Missing token' })
        }
        const token = tokenAuth.split(' ')[1];
        let decoded;
        try {
            decoded = jwt.verify(token, 'chess');
        } catch (err) {
            return res.status(401).json({ message: 'Invalid token' })
        }