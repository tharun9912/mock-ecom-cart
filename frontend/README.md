 Mock E-Commerce Cart

    A full-stack mock e-commerce cart application built for the Vibe Commerce Full Stack Developer assignment.
    It demonstrates React (frontend), Node.js + Express (backend), and MongoDB integration — with bonus features like Fake Store API integration, mock user session, and receipt-based checkout.

Features

 Product listing (from local DB or Fake Store API)
 Add to cart / Remove from cart
 Dynamic cart total
 Mock checkout flow with receipt generation
 Persistent mock user (stored in backend)
 Error handling & API integration
 Responsive, clean UI with React + TailwindCSS

Fodler Structure

    mock-ecom-cart/
├── backend/
│   ├── models/
│   │   ├── Product.js
│   │   └── CartItem.js
│   ├── routes/
│   │   ├── productRoutes.js
│   │   └── cartRoutes.js
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   └── CheckoutModal.jsx
│   │   └── index.js
│   ├── package.json
│   └── tailwind.config.js
│
├── README.md
└── package.json


Setup Instructions

     1. clone the repository

           git clone https://github.com/tharun9912/mock-ecom-cart.git
           cd moack-ecom-cart
    
    2.  Setup the backend

            cd backend
            npm install

       create .env file

          PORT=8000
          MONGO_URI=mongodb://127.0.0.1:27017/ecom

       Then start the backend server

        npm start

        now backend runs on http:localhost:8000

    3. setup the frontend

        cd  ../frontend
        npm install
        npm run dev
    
        Frontend runs on http://localhost:5173


How it works

    products:
        Products are fetched either from:
            MongoDB (local) if available, or
            Fake Store API if MongoDB is empty.
   
    Cart
        Add/remove items dynamically.
        Cart total updates automatically.
        A mock user session persists the cart in backend memory.

    Checkout
        Opens a modal form (CheckoutModal.jsx) for user name & email.
        Generates a receipt (JSON summary) and clears the cart.

API Endpoints

    Method                     Endpoints          Description

    GET                       /api/products       Fetch all produucts

    GET                       /api/cart           Get  user's cart
    
    POST                      /api/cart           Add item to cart
    
    DELETE                    /api/cart/:id       Remove item from cart
    
    POST                      /api/checkout       complete checkout and receipt