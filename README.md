Countdown Sale Timer – React + Tailwind CSS

A clean and attractive countdown timer project built using React, useEffect, State, and Tailwind CSS.

This project also includes a Shop Now button that navigates the user to a separate Products Page, demonstrating basic routing using react-router-dom.

Ideal for e-commerce websites that want to highlight limited-time offer banners and drive users toward a product listing page.

## Screen-Short
(1)![img](image.png)
(2)![img-1](image-1.png)
(3)![img-2](image-2.png)

## Features

Live countdown updating every second

Auto-stops when the timer reaches zero

Modern, responsive UI

Tailwind CSS styling

Clean React component structure

Navigation using React Router

"Shop Now" button redirects to a dedicated Products Page

Reusable countdown logic

## Concepts Used
## State

Used to store:

Days

Hours

Minutes

Seconds

## useEffect

Used to:

Run a countdown interval every second

Clear interval on component unmount

Recalculate remaining time continuously

## React Router (react-router-dom)

Used to:

Navigate from the Countdown page to the Products Page

Set up multiple routes inside the application

## Project Structure
src/
│
├─ SaleCountdown.jsx       → Countdown component with UI + logic
├─ App.jsx                 → Handles route definitions
├─ main.jsx                → Wraps App inside BrowserRouter
│
└─ Pages/
      └─ ProductsPage.jsx  → Page opened after clicking "Shop Now"

## Installation
1. Clone the project
git clone your-repo-url

2. Install dependencies
npm install

3. Start the development server
npm run dev

## Routing Setup Overview

Your app uses react-router-dom v6.

App.jsx includes:

<!-- <Routes>
  <Route path="/" element={<SaleCountdown />} />
  <Route path="/products" element={<ProductsPage />} />
</Routes> -->


The Shop Now button navigates like this:

onClick={() => navigate("/products")}
