# Express js tutorial

This is a simple Express.js tutorial that demonstrates how to set up a basic web server using Express.js.

## Prerequisites

- Node.js installed on your machine
- npm installed

## Installation

### Step 1: Install Node.js

Create a new directory for your project and navigate to it in the terminal.

```bash
mkdir my-project
```

```bash
cd my-project
```

```bash
npx express-generator
```

for more visit <https://expressjs.com/en/starter/generator.html>

### Step 2: Install the dependencies

```bash
npm install
```

### Step 3: Run the server

```bash
DEBUG=myapp:* npm start
```

Then, load <http://localhost:3000/> in your browser to access the app.

#### The generated app has the following directory structure

```bash
.
├── app.js
├── bin
│   └── www
├── package.json
├── public
│   ├── images
│   ├── javascripts
│   └── stylesheets
│       └── style.css
├── routes
│   ├── index.js
│   └── users.js
└── views
    ├── error.pug
    ├── index.pug
    └── layout.pug

7 directories, 9 files
```

## Swagger Configuration

To set up Swagger for API documentation in your Express.js application, you can follow these steps:

### Step 1: Install the necessary dependencies

```bash
npm install swagger-jsdoc swagger-ui-express
```

### Step 2: Create a Swagger configuration file

Create a file named `swagger.js` in the root directory:

```javascript
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Node CRUD API',
      version: '1.0.0',
      description: 'A simple Express CRUD API',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  apis: ['./routes/*.js'],
};

module.exports = swaggerJsdoc(options);
```

### Step 3: Update app.js

Add Swagger UI middleware to your `app.js`:

```javascript
var swaggerUi = require('swagger-ui-express');
var swaggerSpec = require('./swagger');

// Add this line before your routes
app.use('/', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
```

### Step 4: Add JSDoc comments to routes

Document your API endpoints using JSDoc comments in route files:

```javascript
/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users
 *     description: Returns a list of users
 *     responses:
 *       200:
 *         description: Success
 */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});
```

### Step 5: Access Swagger UI

Start your server and visit <http://localhost:3000> to view the API documentation.

## PostgreSQL Configuration

This project uses PostgreSQL as the database. You can run PostgreSQL using Docker.

### Step 1: Install dependencies

```bash
npm install pg dotenv
```

### Step 2: Configure environment variables

Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=nodecrud
```

### Step 3: Create database configuration file

Create a file named `config/db.js`:

```javascript
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export default pool;
```

### Step 4: Start PostgreSQL with Docker

Start the PostgreSQL container:

```bash
npm run docker:up
```

Stop the PostgreSQL container:

```bash
npm run docker:down
```

### Step 5: Use database in your routes

Import the database pool in your route files:

```javascript
import pool from '../config/db.js';

router.get('/users', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```

### Database Connection Details

- Host: localhost
- Port: 5432
- User: postgres
- Password: postgres
- Database: nodecrud
