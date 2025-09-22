CREATE TYPE user_role AS ENUM ('admin', 'editor', 'employee');
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    fullname VARCHAR(255) NOT NULL,
    phone VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role user_role NOT NULL
);
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    imageUrl TEXT,
    categoryId INT,
    codebar VARCHAR(30),
    quantity INT DEFAULT 0, 
    FOREIGN KEY (categoryId) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    saleDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    totalPrice DECIMAL(10, 2) NOT NULL,
    userId INT,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE SET NULL
);
CREATE TABLE saleItems (
    id SERIAL PRIMARY KEY,
    saleId INT NOT NULL,
    productId INT NOT NULL,
    quantity INT NOT NULL,
    unitPrice DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (saleId) REFERENCES sales(id) ON DELETE CASCADE,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE salesSummaries(
    id SERIAL PRIMARY KEY,
    totalQuantity INT NOT NULL,
    totalRevenue DECIMAL(10, 2) NOT NULL,
    date DATE NOT NULL
);

CREATE TABLE purchase (
    id SERIAL PRIMARY KEY,
    purchaseDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    totalPrice DECIMAL(10, 2) NOT NULL
);

CREATE TABLE purchaseItems (
    id SERIAL PRIMARY KEY,
    purchaseId INT NOT NULL,
    productId INT NOT NULL,
    quantity INT NOT NULL,
    unitPrice DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (purchaseId) REFERENCES purchase(id) ON DELETE CASCADE,
    FOREIGN KEY (productId) REFERENCES products(id) ON DELETE CASCADE
);

CREATE TABLE purchaseSummaries(
    id SERIAL PRIMARY KEY,
    totalQuantity INT NOT NULL,
    totalRevenue DECIMAL(10, 2) NOT NULL,
    date DATE NOT NULL
);