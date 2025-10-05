<<<<<<< HEAD
# Node.js User Profile & Image Upload API

This project is a Node.js/Express backend for user authentication, profile management, and profile image upload using MongoDB, Mongoose, Multer, and Cloudinary.

## Features
- User registration and login with JWT authentication
- Protected routes for user profile and settings
- Upload and update user profile images (stored on Cloudinary)
- MongoDB/Mongoose for data storage
- Multer for file uploads
- RESTful API endpoints

## Folder Structure
```
database.js
package.json
server.js
controllers/
  authControllers.js
  imagecontrollers.js
  userController.js
helper/
  cloudinary.js
  multerpic.js
middleware/
  authmiddleware.js
models/
  imagemodels.js
  Mongoosemodels.js
public/
  (HTML, CSS, JS frontend files)
routes/
  imageRoutes.js
  registerRouters.js
uploads/
```

## Setup
1. **Clone the repository**
2. **Install dependencies**
   ```bash
   npm install
   ```
3. **Set up environment variables**
   - Create a `.env` file with:
     ```env
     MONGODB_URI=your_mongodb_connection_string
     JWT_SECRET_KEY=your_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloud_name
     CLOUDINARY_API_KEY=your_api_key
     CLOUDINARY_API_SECRET=your_api_secret
     ```
4. **Start the server**
   ```bash
   node server.js
   ```

## API Endpoints
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive JWT token
- `GET /api/auth/me` — Get authenticated user info (requires Bearer token)
- `POST /api/upload/upload-profile` — Upload profile image (requires Bearer token, form-data with `image` field)
- `GET /api/auth/profile` — Get user profile (requires Bearer token)

## Usage
- Use Postman or the provided frontend to register, login, and upload profile images.
- After uploading an image, fetching the profile will return the image URL.

## Notes
- Profile images are stored on Cloudinary; only the URL is saved in MongoDB.
- The backend expects the `image` field in form-data for uploads.
- All protected routes require a valid JWT in the `Authorization: Bearer <token>` header.

## License
MIT
=======
# Saving-app-Project
>>>>>>> 42ce26e5b601c9a8a8b892ac5e7e5ac443a7848b
