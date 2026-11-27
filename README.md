# Contacts Manager (CRUD) 📇

A server-rendered contacts app built with **Express**, **MongoDB** and **EJS**. Create, view, update and delete contacts.

## Routes

| Method | Route | Action |
|---|---|---|
| GET | `/` | List all contacts |
| GET | `/show-contact/:id` | View one contact |
| GET / POST | `/add-contact` | Add a contact |
| GET / POST | `/update-contact/:id` | Edit a contact |
| GET | `/delete-contact/:id` | Delete a contact |

## Tech stack

Node.js · Express · MongoDB · Mongoose · EJS · Bootstrap

## Run locally

Requires MongoDB running on `localhost:27017`.

```bash
npm install
node index.js
```
