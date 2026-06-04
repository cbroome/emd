# Credit Card Validation

## Install

```
npm i
```

## Running

Start the backend:

```
npm run dev --workspace=backend
```

Start the frontend:

```
npm run dev --workspace=frontend
```

## Notes

Calls to the backend are proxied through the frontend, which expect the backend to run on port 3000. The frontend can run on any port but by default Vite will run on 5173.

A vite/React template was used for the initial project scaffolding.

Sample number that will pass the Luhn validation: 4111111111111111
