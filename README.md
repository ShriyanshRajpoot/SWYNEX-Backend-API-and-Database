# StockWise – Backend API and Database

A backend API for the StockWise Smart Inventory Management System, built using Node.js, Express.js, and MongoDB.

## Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- express-validator
- dotenv
- cors

## Features

- Create a product
- Retrieve all products
- Retrieve a product by ID
- Update product details
- Delete a product
- Validate incoming product data
- Prevent duplicate SKUs
- Handle API errors

## Installation

1. Clone the repository:

```bash
git clone https://github.com/ShriyanshRajpoot/SWYNEX-Backend-API-and-Database.git
```

2. Navigate into the project:

```bash
cd SWYNEX-Backend-API-and-Database
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file in the root directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

5. Start the development server:

```bash
npm run dev
```

The server runs at `http://localhost:5000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |

## Sample Product JSON

```json
{
  "name": "Wireless Mouse",
  "sku": "WM001",
  "description": "2.4GHz wireless mouse",
  "category": "Electronics",
  "quantity": 50,
  "price": 599
}
```

## Validation

- Product name, SKU, and category are required.
- Quantity must be a non-negative integer.
- Price must be a non-negative number.
- Duplicate SKUs are not allowed.

## Author

Shriyansh Rajpoot