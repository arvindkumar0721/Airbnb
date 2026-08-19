# 🏡 Wanderlust (Airbnb Clone)

A full-stack web application inspired by Airbnb, built using **Node.js, Express, MongoDB, and EJS**. This platform enables users to discover, list, review, and manage vacation rentals and property listings with secure authentication and image upload capabilities.

---

## ✨ Features

- 🔐 **User Authentication & Authorization**:
  - Secure Signup, Login, and Logout functionality powered by Passport.js.
  - Role-based permissions (only property owners can edit or delete their listings, and review authors can delete their reviews).

- 🏠 **Listings Management (CRUD)**:
  - View all listings with dynamic search capabilities.
  - Create new listings with image uploads stored securely on **Cloudinary**.
  - Edit and update listing details, pricing, location, and images.
  - Delete property listings.

- 💬 **Reviews & Ratings System**:
  - Users can leave ratings and detailed reviews on property listings.
  - Ratings rendered with star components.
  - Delete review functionality restricted to review authors.

- ☁️ **Cloud Storage Integration**:
  - Image uploading handled seamlessly using **Multer** and **Cloudinary**.

- 🛡️ **Form Validation & Error Handling**:
  - Server-side data validation using **Joi** schemas.
  - Centralized Express error handler with custom error pages.
  - Flash notifications for success and error feedback (`connect-flash`).

---

## 🛠️ Tech Stack

### **Backend**
- **Node.js** & **Express.js** - Server-side environment & web framework
- **MongoDB** & **Mongoose** - Database & Object Data Modeling (ODM)
- **Connect-Mongo** - MongoDB session store for Express
- **Passport.js** - Authentication middleware

### **Frontend**
- **EJS (Embedded JavaScript)** & **ejs-mate** - Templating engine & boilerplate layout
- **CSS3** & **Bootstrap** - Responsive UI styling & rating styles

### **Services & Utilities**
- **Cloudinary** & **Multer** - Media management & image upload
- **Joi** - Data schema validation
- **Dotenv** - Environment variables configuration

---

## 📁 Project Structure

```text
Airbnb/
├── controllers/          # Route logic controllers (listing, review, user)
├── init/                 # Database initialization & sample data seeding
├── models/               # Mongoose schemas (Listing, Review, User)
├── public/               # Static assets (CSS, client-side JS)
│   ├── css/
│   └── js/
├── routes/               # Express routes (listing, review, user)
├── utils/                # Utility helpers (ExpressError, wrapAsync)
├── views/                # EJS template views
│   ├── includes/         # Partial views (navbar, footer, flash)
│   ├── layouts/          # EJS layout boilerplates
│   ├── listings/         # Listing views (index, show, new, edit, search)
│   └── users/            # Auth views (login, signup)
├── .env                  # Environment variables (git-ignored)
├── .gitignore            # Git ignore file
├── app.js                # Main Express app entry point
├── cloudConfig.js        # Cloudinary configuration
├── schema.js             # Joi validation schemas
└── package.json          # Project dependencies & scripts
```

---

## 🚀 Getting Started

Follow these steps to run the project locally on your machine.

### Prerequisites
Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas account)

---

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   cd Airbnb
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory of the project and add the following keys:

   ```env
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ATLASDB_URL=your_mongodb_atlas_connection_string
   SECRET=your_express_session_secret
   ```

4. **Initialize Database with Sample Data (Optional):**
   ```bash
   node init/index.js
   ```

5. **Start the Development Server:**
   ```bash
   node app.js
   ```
   *(Or using `nodemon` if installed: `npx nodemon app.js`)*

6. **Open in Browser:**
   Navigate to `http://localhost:8080/listings` (or the port specified in app.js).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a pull request.

---

## 📜 License

This project is licensed under the **ISC License**.
