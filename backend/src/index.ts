import express from 'express';
import luhn from 'luhn';

const app = express();
const port = '3000';

// Simple API endpoint to validate credit card numbers using the Luhn algorithm
app.post('/validate-card', express.json(), (req, res) => {
    const { cardNumber } = req.body;
    try {
        const isValid = luhn.validate(cardNumber);
        res.json({ isValid });
    } catch (error) {
        console.error('Error validating card number:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`API app listening on port ${port}`);
});
