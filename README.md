# Library Management System API

A REST API for a small library to manage its books and members, built with Node.js, Express, MongoDB and Mongoose.

## Features

- Add, view, update and delete books and members
- Input validation with Mongoose schemas
- Unique ISBNs and member emails
- JSON error messages for bad requests, missing records and duplicates

## Setup

1. Clone the repository and open the project folder.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project folder:

   ```
   MONGODB_URI=your_mongodb_connection_string
   ```

4. Start the server:

   ```bash
   npm start
   ```

The API runs at `http://localhost:4000`.

## Endpoints

| Method | Books | Members | Action |
|--------|-------|---------|--------|
| POST | `/books` | `/members` | Add |
| GET | `/books` | `/members` | View all |
| GET | `/books/:id` | `/members/:id` | View one |
| PUT | `/books/:id` | `/members/:id` | Update |
| DELETE | `/books/:id` | `/members/:id` | Delete |

## Request Body Examples

Book:

```json
{
  "title": "Oromay",
  "author": "Bealu Girma",
  "isbn": "12345",
  "publishedYear": 1983,
  "availability": "available"
}
```

`availability` can be `available` (default), `checked-out` or `reserved`.

Member:

```json
{
  "name": "Abebe Kebede",
  "email": "abebe@example.com",
  "phone": "+251900000000"
}
```

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Record created |
| 400 | Invalid input or ID |
| 404 | Record not found |
| 409 | Duplicate ISBN or email |
| 500 | Server error |

## Screenshots

### Add member
![Add book](screenshots/add-book.png)
![get book](screenshots/get-book.png)
![Add member](screenshots/postmem.png)