# Zee Sparkles

## Description
Zee Sparkles is a comprehensive web application designed to showcase and manage various aspects of an online presence, including an e-commerce store, blog, gallery, and administrative functionalities. It provides a robust platform for displaying products, sharing articles, managing media, and handling user interactions.

## Features
- **Product Catalog**: Browse and manage a wide range of products with detailed descriptions.
- **Blog**: Publish and manage articles, news, and updates.
- **Gallery**: Showcase images and media in an organized manner.
- **User Authentication**: Secure sign-in and sign-out functionalities for users and administrators.
- **Admin Panel**: Dedicated interface for managing products, categories, blog posts, inquiries, and subscribers.
- **Responsive Design**: Optimized for various devices and screen sizes.
- **Contact Form**: Allow users to send inquiries.
- **FAQ Section**: Provide answers to frequently asked questions.
- **Testimonials**: Display customer reviews and feedback.

## Technologies Used
- **Frontend**: React.js
- **Build Tool**: Vite
- **Styling**: Tailwind CSS, PostCSS
- **Routing**: React Router (inferred from `react-router.config.ts`)
- **Backend**: (Inferred from `packages/server` and `src/app/api`)
- **Database**: (Inferred from `src/app/api/utils/sql.js`)

## Setup and Installation

To get this project up and running on your local machine, follow these steps:

### Prerequisites
- Node.js (LTS version recommended)
- npm or Yarn (npm is used in this example)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ainfiniti01/Zee-sparkles.git
   cd Zee-sparkles
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root directory based on `.env.example` (if available) and configure your environment variables.

## Running the Application

To start the development server:

```bash
npm run dev
```

This will typically start the application on `http://localhost:3000`.

## Project Structure
```
.
├── public/                 # Static assets (images, fonts, favicon)
├── src/                    # Main application source code
│   ├── app/                # Application pages and routes (React components)
│   ├── components/         # Reusable UI components
│   ├── api/                # Backend API routes and utilities
│   ├── utils/              # Utility functions and hooks
│   └── ...
├── packages/               # Monorepo packages (e.g., server)
├── plugins/                # Vite plugins
├── test/                   # Test files
├── .env                    # Environment variables
├── package.json            # Project dependencies and scripts
├── README.md               # Project README
└── ...
```

## Contributing
Contributions are welcome! Please feel free to submit a pull request or open an issue.

## License
This project is licensed under the MIT License.
