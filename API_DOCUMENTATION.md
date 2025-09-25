# API Documentation

This document provides documentation for the backend API of the advertising agency website.

## Base URL

All API endpoints are prefixed with `/api`.

## Authentication

Most administrative endpoints are protected and require a JSON Web Token (JWT) to be included in the request header:

`x-auth-token: <YOUR_JWT>`

You can obtain a JWT by logging in via the `/api/auth/login` endpoint.

---

## Authentication API

### `POST /api/auth/register`

- **Description:** Registers a new administrator. In a production environment, this endpoint should be protected or used for initial setup only.
- **Access:** Public
- **Request Body:**
  ```json
  {
    "username": "your_username",
    "password": "your_password"
  }
  ```
- **Response:**
  ```json
  {
    "token": "your_jwt"
  }
  ```

### `POST /api/auth/login`

- **Description:** Authenticates an administrator and returns a JWT.
- **Access:** Public
- **Request Body:**
  ```json
  {
    "username": "your_username",
    "password": "your_password"
  }
  ```
- **Response:**
  ```json
  {
    "token": "your_jwt"
  }
  ```

---

## Projects API

### `GET /api/projects`

- **Description:** Retrieves all portfolio projects.
- **Access:** Public
- **Response:** An array of project objects.
  ```json
  [
    {
      "_id": "project_id",
      "title": "Project Title",
      "description": "Project Description",
      "imageUrl": "image_url",
      "category": "Project Category"
    }
  ]
  ```

### `POST /api/projects`

- **Description:** Creates a new project.
- **Access:** Private (requires authentication)
- **Request Body:**
  ```json
  {
    "title": "Project Title",
    "description": "Project Description",
    "imageUrl": "image_url",
    "category": "Project Category"
  }
  ```
- **Response:** The newly created project object.

### `PUT /api/projects/:id`

- **Description:** Updates an existing project.
- **Access:** Private (requires authentication)
- **Request Body:** Same as `POST /api/projects`.
- **Response:** The updated project object.

### `DELETE /api/projects/:id`

- **Description:** Deletes a project.
- **Access:** Private (requires authentication)
- **Response:**
  ```json
  {
    "msg": "Project removed"
  }
  ```

---

## Testimonials API

### `GET /api/testimonials`

- **Description:** Retrieves all testimonials.
- **Access:** Public
- **Response:** An array of testimonial objects.
  ```json
  [
    {
      "_id": "testimonial_id",
      "quote": "Testimonial quote.",
      "author": "Author Name"
    }
  ]
  ```

### `POST /api/testimonials`

- **Description:** Creates a new testimonial.
- **Access:** Private (requires authentication)
- **Request Body:**
  ```json
  {
    "quote": "Testimonial quote.",
    "author": "Author Name"
  }
  ```
- **Response:** The newly created testimonial object.

### `PUT /api/testimonials/:id`

- **Description:** Updates an existing testimonial.
- **Access:** Private (requires authentication)
- **Request Body:** Same as `POST /api/testimonials`.
- **Response:** The updated testimonial object.

### `DELETE /api/testimonials/:id`

- **Description:** Deletes a testimonial.
- **Access:** Private (requires authentication)
- **Response:**
  ```json
  {
    "msg": "Testimonial removed"
  }
  ```

---

## Contact Form API

### `POST /api/contact`

- **Description:** Submits a message from the contact form.
- **Access:** Public
- **Request Body:**
  ```json
  {
    "name": "Sender Name",
    "email": "sender@example.com",
    "message": "The message content."
  }
  ```
- **Response:** The saved message object.

### `GET /api/contact`

- **Description:** Retrieves all contact form submissions.
- **Access:** Private (requires authentication)
- **Response:** An array of contact message objects.
  ```json
  [
    {
      "_id": "message_id",
      "name": "Sender Name",
      "email": "sender@example.com",
      "message": "The message content.",
      "createdAt": "date_of_submission"
    }
  ]
  ```