/*
  # Create Products Table for ShopRite

  ## Description
  This migration creates the products table for the ShopRite e-commerce application with product management capabilities.

  ## New Tables
  - `products`
    - `id` (uuid, primary key) - Unique identifier for each product
    - `name` (text, required) - Product name
    - `description` (text) - Product description
    - `price` (numeric, required) - Product price
    - `category` (text, required) - Product category (Groceries, Fresh Produce, Bakery, etc.)
    - `image_url` (text) - URL to product image
    - `stock_quantity` (integer, required) - Available stock quantity
    - `is_available` (boolean, default true) - Product availability status
    - `featured` (boolean, default false) - Whether product is featured on landing page
    - `discount_percentage` (numeric, default 0) - Discount percentage for weekly deals
    - `created_at` (timestamptz) - Record creation timestamp
    - `updated_at` (timestamptz) - Record update timestamp

  ## Security
  - Enable RLS on `products` table
  - Add policy for public read access (landing page)
  - Add policy for authenticated users to manage products (dashboard)

  ## Notes
  - Products are publicly readable for the landing page
  - Only authenticated users can create, update, or delete products
  - Stock quantity tracks inventory levels
  - Featured flag allows selection of products for homepage display
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text DEFAULT '',
  price numeric NOT NULL CHECK (price >= 0),
  category text NOT NULL,
  image_url text DEFAULT '',
  stock_quantity integer NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  is_available boolean DEFAULT true,
  featured boolean DEFAULT false,
  discount_percentage numeric DEFAULT 0 CHECK (discount_percentage >= 0 AND discount_percentage <= 100),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Authenticated users can insert products"
  ON products
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update products"
  ON products
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete products"
  ON products
  FOR DELETE
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_is_available ON products(is_available);