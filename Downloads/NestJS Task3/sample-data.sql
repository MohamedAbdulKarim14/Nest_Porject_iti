-- ========================================
-- Sample Data for Testing
-- ========================================

-- Clear existing data (if needed)
-- TRUNCATE TABLE reviews CASCADE;
-- TRUNCATE TABLE coupons CASCADE;
-- TRUNCATE TABLE products CASCADE;
-- TRUNCATE TABLE users CASCADE;

-- ========================================
-- INSERT USERS
-- ========================================

INSERT INTO users (id, email, username, password, role, "createdAt", "updatedAt") 
VALUES 
  ('550e8400-e29b-41d4-a716-446655440001', 'john@example.com', 'john_doe', 'hashed_password_1', 'customer', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440002', 'jane@example.com', 'jane_smith', 'hashed_password_2', 'customer', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440003', 'admin@example.com', 'admin_user', 'hashed_password_admin', 'admin', NOW(), NOW())
ON CONFLICT DO NOTHING;

-- ========================================
-- INSERT PRODUCTS
-- ========================================

INSERT INTO products (id, name, description, price, stock, "createdAt", "updatedAt")
VALUES
  ('660e8400-e29b-41d4-a716-446655440001', 'Laptop Pro', 'High-performance laptop with 16GB RAM', 999.99, 100, NOW(), NOW()),
  ('660e8400-e29b-41d4-a716-446655440002', 'Wireless Mouse', 'Ergonomic wireless mouse with 2.4GHz', 29.99, 500, NOW(), NOW()),
  ('660e8400-e29b-41d4-a716-446655440003', 'USB-C Cable', 'Durable USB-C charging cable', 12.99, 1000, NOW(), NOW()),
  ('660e8400-e29b-41d4-a716-446655440004', 'Mechanical Keyboard', 'RGB Mechanical Gaming Keyboard', 79.99, 250, NOW(), NOW())
ON CONFLICT DO NOTHING;

-- ========================================
-- INSERT REVIEWS
-- ========================================

INSERT INTO reviews (id, rating, comment, "userId", "productId", "createdAt", "updatedAt")
VALUES
  ('770e8400-e29b-41d4-a716-446655440001', 5, 'Excellent laptop! Very fast and reliable', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', NOW() - INTERVAL '10 days', NOW() - INTERVAL '10 days'),
  ('770e8400-e29b-41d4-a716-446655440002', 4, 'Good mouse, comfortable to use for long hours', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440002', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
  ('770e8400-e29b-41d4-a716-446655440003', 3, 'Cable works fine, decent quality', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440003', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
  ('770e8400-e29b-41d4-a716-446655440004', 5, 'Amazing keyboard! RGB lights are beautiful', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440004', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days')
ON CONFLICT DO NOTHING;

-- ========================================
-- INSERT COUPONS
-- ========================================

INSERT INTO coupons (id, code, "discountPercent", "expiresAt", "isActive", "createdAt", "updatedAt")
VALUES
  ('880e8400-e29b-41d4-a716-446655440001', 'SUMMER20', 20, '2024-08-31T23:59:59Z', true, NOW(), NOW()),
  ('880e8400-e29b-41d4-a716-446655440002', 'WELCOME10', 10, '2024-12-31T23:59:59Z', true, NOW(), NOW()),
  ('880e8400-e29b-41d4-a716-446655440003', 'BLACKFRIDAY50', 50, '2024-11-28T23:59:59Z', true, NOW(), NOW()),
  ('880e8400-e29b-41d4-a716-446655440004', 'EXPIRED05', 5, '2023-12-31T23:59:59Z', false, NOW(), NOW())
ON CONFLICT DO NOTHING;

-- ========================================
-- VERIFICATION QUERIES
-- ========================================

-- Check all users
SELECT 'Users Count:' as info, COUNT(*) FROM users;

-- Check all products
SELECT 'Products Count:' as info, COUNT(*) FROM products;

-- Check all reviews
SELECT 'Reviews Count:' as info, COUNT(*) FROM reviews;

-- Check all coupons
SELECT 'Coupons Count:' as info, COUNT(*) FROM coupons;

-- Show sample review with user and product details
SELECT 
  r.id, 
  r.rating, 
  r.comment, 
  u.username,
  p.name as product_name,
  r."createdAt"
FROM reviews r
JOIN users u ON r."userId" = u.id
JOIN products p ON r."productId" = p.id
ORDER BY r."createdAt" DESC;

-- Show all coupons
SELECT 
  id,
  code,
  "discountPercent",
  "expiresAt",
  "isActive",
  "createdAt"
FROM coupons
ORDER BY "createdAt" DESC;
