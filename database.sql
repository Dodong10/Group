CREATE DATABASE IF NOT EXISTS lost_found;

USE lost_found;

CREATE TABLE IF NOT EXISTS lost_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(255) NOT NULL,
    date_lost DATE NOT NULL,
    photo_data LONGTEXT, -- base64 image
    claim_code VARCHAR(255) NOT NULL,
    claimed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample data
INSERT INTO
    lost_items (
        name,
        description,
        location,
        date_lost,
        photo_data,
        claim_code
    )
VALUES (
        'Wallet',
        'Black leather wallet with ID card',
        'Campus gate',
        '2024-10-01',
        NULL,
        'wallet123'
    ),
    (
        'Keys',
        'House keys with blue keychain',
        'Library',
        '2024-10-02',
        NULL,
        'keys456'
    );

-- To import: Open phpMyAdmin or terminal: mysql -u root -p < database.sql (XAMPP default no pass)