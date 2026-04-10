# Men's World Backend

Backend API for Men's World e-commerce platform.

## Features

- Product management (CRUD operations)
- Category-based product filtering
- JSON file-based data storage
- Next.js API routes

## API Endpoints

- `GET /api/products` - Get all products
- `POST /api/products` - Create new product
- `PUT /api/products` - Update existing product
- `DELETE /api/products` - Delete product
- `GET /api/categories/[slug]` - Get products by category

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. The API will be available at `http://localhost:3000`

## Data Storage

Products are stored in `data/products.json` as a JSON file.

## Project Structure

```
backend/
├── api/
│   ├── products/
│   │   └── route.ts
│   └── categories/
│       └── [slug]/
│           └── route.ts
├── lib/
│   └── db.ts
├── data/
│   └── products.json
└── package.json
```
