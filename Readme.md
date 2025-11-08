# Project Name
                         Mock E-Commerce Cart
Mock E-Commerce Cart is a minimal full-stack demo app (Express + MongoDB backend, React frontend) that demonstrates product listing, a persistent cart, and a simple checkout flow with a generated receipt.

Key files:

Server entry: server.js (uses connectDB)
API routes: products.js, cart.js, checkout.js
Data seed: seedProducts.js
Models: Product.js, Cart.js
Frontend app: App.jsx
Frontend API client: getProducts, getCart, addToCart, updateCartItem, removeFromCart, checkout
Frontend components: Navbar.jsx, ProductGrid.jsx, Cart.jsx, CheckoutForm.jsx, ReceiptModal.jsx

Features:-
Product listing with automatic DB seeding (backend/data/seedProducts.js)
Persistent cart stored in MongoDB with add/update/remove endpoints (backend/routes/cart.js)
Simple checkout that validates input and returns a receipt then clears the cart (backend/routes/checkout.js)
React frontend that consumes the API via api.js

Prerequisites:-

Node.js (16+ recommended)
npm
MongoDB URI (Atlas or local)
The backend reads the MongoDB connection string from .env. Replace the sample credentials in that file before running.

Installation :- 

Install backend dependencies(npm install)
Install backend dependencies (inside backend/(# change to backend folder then install
cd backend
npm install))
Install frontend dependencies (inside frontend/(cd ../frontend
npm install))
Environment
Backend environment: see .env. Example entries the project expects:

PORT (default 5000)
MONGODB_URI (MongoDB connection string)
Frontend environment: see .env. Example:

Note: There is also .ENV (duplicate). Use .env for create-react-app.

Running
Start the backend (development with nodemon):
cd backend
npm run dev
# or
npm start

Start the frontend:
cd frontend
npm start

By default the frontend expects the API base URL from process.env.REACT_APP_API_URL and the server runs at the port configured in .env. The server health endpoint is available at server.js root route.

API Overview
GET /api/products — implemented in products.js (seeds DB if empty)
GET /api/products/:id — product detail (backend/routes/products.js)
GET /api/cart — get cart (backend/routes/cart.js)
POST /api/cart — add to cart (backend/routes/cart.js)
PUT /api/cart/:itemId — update quantity (backend/routes/cart.js)
DELETE /api/cart/:itemId — remove item (backend/routes/cart.js)
DELETE /api/cart — clear cart (backend/routes/cart.js)
POST /api/checkout — process checkout & return receipt (backend/routes/checkout.js)
Frontend code uses the helper functions in api.js: getProducts, getCart, addToCart, updateCartItem, removeFromCart, checkout.

Development Notes
Database connection is handled by connectDB used in server.js.
Cart total is recalculated in the cartSchema.pre('save') hook.
Error handling middleware is in errorHandler.js.
Testing
No automated tests are included. To manually test:

Seed happens automatically when GET /api/products is called and no products exist (backend/routes/products.js).
Use the React UI or tools like curl/Postman against the endpoints above.
Contributing
Contributions welcome — open an issue or PR. Follow existing code style in backend (CommonJS) and frontend (React + functional components).

License
This project is licensed under the MIT License.

MIT License — see below:

(Replace with full MIT text as needed.)

References (open these files to inspect implementation):

server.js
db.js (connectDB)
products.js
cart.js
checkout.js
Product.js
Cart.js
seedProducts.js
App.jsx
api.js
Navbar.jsx
ProductGrid.jsx
Cart.jsx
CheckoutForm.jsx
ReceiptModal.jsx