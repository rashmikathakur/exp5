# Full Stack Mongoose Lab

This single project combines all three experiments in one Node.js + Express + MongoDB application.

## Included Experiments

### 1) Product CRUD Operations with Mongoose
- Mongoose schema and model
- Validation for product data
- CRUD API endpoints
- Instance method and middleware

### 2) Student Management System (MVC)
- MVC folder structure
- RESTful routing
- Validation middleware
- EJS templates
- Error handling

### 3) E-commerce Catalog
- Nested schema for variants and reviews
- Aggregation pipeline
- Indexing for performance
- Stock update method
- Average rating calculation

---

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- EJS
- Method Override
- Morgan

---

## Project Structure

```bash
fullstack-mongoose-lab/
│── src/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── public/
│   ├── routes/
│   ├── views/
│   ├── seed.js
│   └── server.js
│── package.json
│── .env.example
│── README.md
```

---

## Setup Instructions

### 1. Extract the zip
### 2. Open terminal in the project folder
### 3. Install dependencies

```bash
npm install
```

### 4. Create `.env`
Copy `.env.example` and create a `.env` file:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/fullstack_mongoose_lab
```

### 5. Start MongoDB
Make sure MongoDB is running locally.

### 6. Optional: seed sample data

```bash
npm run seed
```

### 7. Run the project

```bash
npm run dev
```

or

```bash
npm start
```

---

## URLs

### Browser
- Student MVC App: `http://localhost:3000/students`

### API
- Product CRUD: `http://localhost:3000/api/products`
- E-commerce Catalog: `http://localhost:3000/api/catalog`
- Catalog Summary Aggregation: `http://localhost:3000/api/catalog/summary/aggregate`

---

## API Testing Examples

## 1. Product CRUD Operations

### Create Product
**POST** `/api/products`

```json
{
  "name": "Wireless Mouse",
  "price": 29.99,
  "category": "Electronics",
  "inStock": true
}
```

### Get All Products
**GET** `/api/products`

### Get Product By ID
**GET** `/api/products/:id`

### Update Product
**PUT** `/api/products/:id`

```json
{
  "price": 35.99,
  "inStock": false
}
```

### Delete Product
**DELETE** `/api/products/:id`

---

## 2. Student Management System (MVC)

### Features
- Add student
- View all students
- Edit student
- Delete student
- Form validation
- Error handling

---

## 3. E-commerce Catalog

### Create Catalog Product
**POST** `/api/catalog`

```json
{
  "name": "Premium Headphones",
  "category": "Electronics",
  "description": "Noise-cancelling over-ear headphones",
  "brand": "SoundMax",
  "variants": [
    {
      "sku": "HP-BL-001",
      "color": "Black",
      "price": 199.99,
      "stock": 15
    },
    {
      "sku": "HP-WH-001",
      "color": "White",
      "price": 209.99,
      "stock": 8
    }
  ],
  "reviews": [
    {
      "userId": "65f4a8b7c1e6a8c1f4b8c7d1",
      "rating": 5,
      "comment": "Excellent sound quality"
    }
  ]
}
```

### Add Review
**POST** `/api/catalog/:id/reviews`

```json
{
  "rating": 4,
  "comment": "Very good audio",
  "userId": "65f4a8b7c1e6a8c1f4b8c7d1"
}
```

### Update Variant Stock
**PATCH** `/api/catalog/:id/stock`

```json
{
  "sku": "HP-BL-001",
  "quantityChange": -2
}
```

### Aggregation Summary
**GET** `/api/catalog/summary/aggregate`

---

## Viva Support Points

### Product CRUD
- Middleware runs before or after operations like save and validate.
- Schema validation works at the database model layer.
- `findByIdAndUpdate()` is good for direct updates.
- `save()` is better when using document middleware or instance methods.
- Pagination can be done using `skip()` and `limit()`.
- Virtuals are computed fields that are not stored in MongoDB.

### Student MVC
- Request goes from route → controller → model → response/view.
- RESTful routes map create, read, update, delete to HTTP methods.
- Controllers keep business logic separate from routes.
- File uploads can be handled using `multer`.
- PUT updates data and DELETE removes data.

### E-commerce Catalog
- Nested docs are good when data belongs tightly to a parent document.
- Referenced docs are better for large, reusable, or separate collections.
- Aggregation pipeline processes documents in stages.
- Indexes improve filtering, sorting, and search speed.
- Atomic operations prevent stock inconsistency in concurrent updates.

---

## GitHub Push Commands

```bash
git init
git add .
git commit -m "Add combined mongoose experiments project"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

If `origin` already exists:

```bash
git remote set-url origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

---

## Notes
- This project is ready for lab submission and GitHub upload.
- You can extend it by adding authentication, image upload, pagination, and deployment.
