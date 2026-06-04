import React, { useState } from 'react';
import type { ChangeEvent } from 'react';

import './styles.css';

export const CreditCardValidator = () => {
    const [cardNumber, setCardNumber] = useState('');
    const [message, setMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const onSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (cardNumber) {
            setError(null);
            setMessage(null);

            try {
                // post to backend to validate card number
                const result = await fetch('/api/validate-card', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ cardNumber }),
                });
                const data = await result.json();
                if (data.isValid) {
                    setMessage('Card number is valid!');
                } else {
                    setError('Card number is invalid.');
                }
            } catch (err) {
                console.error('Error validating card number:', err);
                setError('An error occurred while validating the card number.');
            }
        }
    };

    const onCardNumberChange = (e: ChangeEvent<HTMLInputElement>) => {
        setCardNumber(e.target.value);
    };

    return (
        <form onSubmit={onSubmit}>
            {message && <p className="message">{message}</p>}
            {error && <p className="error">{error}</p>}

            <input
                type="text"
                placeholder="Card Number"
                value={cardNumber}
                onChange={onCardNumberChange}
            />
            <button type="submit">Validate</button>
        </form>
    );
};
