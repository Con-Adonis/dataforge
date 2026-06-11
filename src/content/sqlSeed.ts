/**
 * The practice database every SQL exercise runs against: a small e-commerce
 * company ("NovaMart"). Recreated fresh for every query, so experiments are safe.
 */
export const SQL_SCHEMA_MD = `
**customers** — \`customer_id, name, email, city, country, signup_date\`

**products** — \`product_id, name, category, price\`

**orders** — \`order_id, customer_id, order_date, status\` (status: completed / shipped / cancelled)

**order_items** — \`order_item_id, order_id, product_id, quantity, unit_price\`

**employees** — \`employee_id, name, department, salary, hire_date, manager_id\`
`

export const SQL_SEED = `
CREATE TABLE customers (
  customer_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  city TEXT,
  country TEXT,
  signup_date TEXT
);
CREATE TABLE products (
  product_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT,
  price REAL
);
CREATE TABLE orders (
  order_id INTEGER PRIMARY KEY,
  customer_id INTEGER,
  order_date TEXT,
  status TEXT
);
CREATE TABLE order_items (
  order_item_id INTEGER PRIMARY KEY,
  order_id INTEGER,
  product_id INTEGER,
  quantity INTEGER,
  unit_price REAL
);
CREATE TABLE employees (
  employee_id INTEGER PRIMARY KEY,
  name TEXT,
  department TEXT,
  salary REAL,
  hire_date TEXT,
  manager_id INTEGER
);

INSERT INTO customers VALUES
 (1,'Ava Chen','ava@example.com','Seattle','USA','2024-01-15'),
 (2,'Liam Patel','liam@example.com','Austin','USA','2024-02-03'),
 (3,'Sofia Rossi','sofia@example.com','Milan','Italy','2024-02-19'),
 (4,'Noah Kim','noah@example.com','Toronto','Canada','2024-03-08'),
 (5,'Emma Müller','emma@example.com','Berlin','Germany','2024-03-21'),
 (6,'Lucas Silva','lucas@example.com','São Paulo','Brazil','2024-04-02'),
 (7,'Mia Tanaka','mia@example.com','Tokyo','Japan','2024-04-30'),
 (8,'Oliver Brown','oliver@example.com','London','UK','2024-05-11'),
 (9,'Zoe Nguyen','zoe@example.com','Seattle','USA','2024-06-01'),
 (10,'Ethan Garcia',NULL,'Madrid','Spain','2024-06-18'),
 (11,'Ines Dubois','ines@example.com','Paris','France','2024-07-04'),
 (12,'Hana Ali','hana@example.com','Dubai','UAE','2024-07-22');

INSERT INTO products VALUES
 (1,'Mechanical Keyboard','Electronics',89.99),
 (2,'4K Monitor','Electronics',329.00),
 (3,'Standing Desk','Furniture',449.50),
 (4,'Ergonomic Chair','Furniture',389.00),
 (5,'USB-C Hub','Electronics',39.99),
 (6,'Notebook Set','Stationery',12.50),
 (7,'Desk Lamp','Furniture',54.25),
 (8,'Webcam HD','Electronics',79.00),
 (9,'Fountain Pen','Stationery',24.00),
 (10,'Noise-Cancel Headphones','Electronics',199.99);

INSERT INTO orders VALUES
 (101,1,'2024-05-02','completed'),
 (102,2,'2024-05-05','completed'),
 (103,1,'2024-05-20','completed'),
 (104,3,'2024-06-01','cancelled'),
 (105,4,'2024-06-03','completed'),
 (106,5,'2024-06-10','shipped'),
 (107,2,'2024-06-15','completed'),
 (108,6,'2024-06-21','completed'),
 (109,7,'2024-07-01','completed'),
 (110,8,'2024-07-04','shipped'),
 (111,9,'2024-07-09','completed'),
 (112,1,'2024-07-15','completed'),
 (113,10,'2024-07-18','cancelled'),
 (114,11,'2024-07-25','completed'),
 (115,5,'2024-08-02','completed'),
 (116,12,'2024-08-06','completed'),
 (117,3,'2024-08-11','completed'),
 (118,9,'2024-08-15','shipped'),
 (119,4,'2024-08-21','completed'),
 (120,7,'2024-09-01','completed'),
 (121,2,'2024-09-05','completed'),
 (122,8,'2024-09-10','completed'),
 (123,11,'2024-09-14','cancelled'),
 (124,6,'2024-09-20','completed'),
 (125,1,'2024-09-28','completed');

INSERT INTO order_items VALUES
 (1,101,1,1,89.99),(2,101,5,2,39.99),
 (3,102,3,1,449.50),
 (4,103,10,1,199.99),(5,103,6,3,12.50),
 (6,104,2,1,329.00),
 (7,105,4,1,389.00),(8,105,7,1,54.25),
 (9,106,8,1,79.00),(10,106,5,1,39.99),
 (11,107,2,2,329.00),
 (12,108,6,5,12.50),(13,108,9,2,24.00),
 (14,109,10,1,199.99),(15,109,1,1,89.99),
 (16,110,3,1,449.50),(17,110,7,2,54.25),
 (18,111,5,3,39.99),
 (19,112,2,1,329.00),(20,112,8,1,79.00),
 (21,113,4,1,389.00),
 (22,114,1,2,89.99),(23,114,6,1,12.50),
 (24,115,9,4,24.00),
 (25,116,10,2,199.99),
 (26,117,7,1,54.25),(27,117,5,1,39.99),
 (28,118,2,1,329.00),
 (29,119,3,1,449.50),(30,119,4,1,389.00),
 (31,120,8,2,79.00),
 (32,121,1,1,89.99),(33,121,10,1,199.99),
 (34,122,6,10,12.50),
 (35,123,5,2,39.99),
 (36,124,2,1,329.00),(37,124,9,1,24.00),
 (38,125,3,1,449.50);

INSERT INTO employees VALUES
 (1,'Dana Wolfe','Data',142000,'2019-03-12',NULL),
 (2,'Raj Mehta','Data',118000,'2020-07-01',1),
 (3,'Kelly Osei','Data',96000,'2022-01-10',2),
 (4,'Tom Baker','Engineering',135000,'2018-11-05',NULL),
 (5,'Lena Fischer','Engineering',121000,'2021-04-19',4),
 (6,'Marco Reyes','Engineering',101000,'2022-09-30',5),
 (7,'Priya Shah','Marketing',88000,'2021-02-14',NULL),
 (8,'Sam Cole','Marketing',72000,'2023-05-22',7),
 (9,'Yuki Mori','Finance',99000,'2020-10-08',NULL),
 (10,'Omar Haddad','Finance',83000,'2022-12-01',9);
`
