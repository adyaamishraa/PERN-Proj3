-- \l to see all DB in cmd.
-- CREATE DATABASE practice; (to create DB)
-- \c practice; (to connect with particular DB)
-- \d (to list all tables)
-- make table in db.sql (vs code) paste it in cmd.
-- \d table_name; (to see columns of table)
-- ALTER TABLE products ADD COLUMN featured boolean; (to add column in table) 
-- ALTER TABLE products DROP COLUMN featured;  (to delete column from table)
-- DROP TABLE products; (to delete table from DB)
-- DROP DATABASE practice; (to delete DB)

-- Make new DB and inserting data in table.
-- every row needs new Insert Into
-- to view whole table use, SELECT * FROM table_name (* represent whole table)
-- SELECT price_range from table_name (gives only price range)


CREATE TABLE restaurants (
  id BIGSERIAL NOT NULL PRIMARY KEY, -- bigserial gives serialwise id starting from 1, P.K uniquely identify
  name VARCHAR(50) NOT NULL,
  location VARCHAR(50) NOT NULL,
  price_range INT NOT NULL check(price_range >= 1 and price_range <= 5)
);

INSERT INTO restaurants ( name, location, price_range) values ('MacD', 'NYC', 1);




CREATE TABLE reviews(
  id BIGSERIAL NOT NULL PRIMARY KEY, 
  restaurant_id BIGINT REFERENCES restaurants(id) NOT NULL, -- foreign key
  name VARCHAR(50) NOT NULL,
  review TEXT NOT NULL,
  rating INT NOT NULL check(rating >= 1 and rating <= 5)
);

INSERT INTO reviews ( restaurant_id ,name, review, rating) values ( 1 ,'Manish','Great Food! Had a nice time', 5);