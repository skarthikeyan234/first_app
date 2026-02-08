# E-Commerce Platform

A full-stack e-commerce application built with React (frontend) and FastAPI (backend).

## Features

- Product catalog with listing and details
- Shopping cart functionality
- User registration and authentication
- Order management
- Admin product management

## Tech Stack

**Frontend:**
- React 18
- Vite
- Axios

**Backend:**
- FastAPI
- SQLAlchemy
- SQLite

## Setup

### Backend

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run server:
```bash
uvicorn app.main:app --reload
```

Backend runs on `http://localhost:8000`

### Frontend

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run dev server:
```bash
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

**Products:**
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

**Orders:**
- `GET /api/orders` - List all orders
- `GET /api/orders/{id}` - Get order details
- `POST /api/orders` - Create order

**Users:**
- `POST /api/users/register` - Register user
- `GET /api/users/{id}` - Get user details

## Next Steps

- Add authentication (JWT)
- Implement payment processing
- Add product search and filtering
- Improve UI/UX with styling framework
- Add order history page
- Implement admin dashboard
