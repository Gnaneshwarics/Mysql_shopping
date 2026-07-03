# MySQL Shopping Management System

## Project Description
The MySQL Shopping Management System is a database application developed using **Node.js** and **MySQL**. This project demonstrates database connectivity and CRUD (Create, Read, Update, Delete) operations for managing shopping records such as products, prices, quantities, and customer purchase details.

## Features
- Connects Node.js application with MySQL database
- Creates shopping database and tables
- Inserts product records
- Displays all records
- Updates existing records
- Deletes records
- Retrieves selected data using SQL queries

## Technologies Used
- Node.js
- MySQL
- JavaScript
- mysql2 Package

## Project Structure

```
Mysql_shopping/
│── dbcd.js
│── dbconnection.js
│── dbshop.js
│── dbtableshop.js
│── index.js
│── package.json
│── package-lock.json
│── Shopping OUTPUT.docx
│── README.md
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Gnaneshwarics/Mysql_shopping.git
```

### 2. Open the Project Folder

```bash
cd Mysql_shopping
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure MySQL

Update the database credentials in the connection file:

- Host Name
- User Name
- Password
- Database Name

### 5. Run the Project

```bash
node index.js
```

## Database Operations

The project performs the following operations:

- Create Database
- Create Shopping Table
- Insert Product Records
- View Records (SELECT)
- Update Product Details
- Delete Product Records
- Display Specific Columns

## Sample Fields

- Product ID
- Product Name
- Category
- Quantity
- Price
- Customer Name

## Output

The results of SQL queries are displayed in the terminal/console after execution.

## Future Enhancements

- Customer Management
- Online Shopping Portal
- Order Tracking System
- Billing and Invoice Generation
- Product Search and Filtering
- Web-Based Interface

## Author

**Gnaneshwari C S**
