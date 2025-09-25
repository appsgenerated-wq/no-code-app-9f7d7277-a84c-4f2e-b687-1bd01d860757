# Apple Orchard

Welcome to Apple Orchard, an application for cataloging and managing apple varieties. This project was built using a React frontend and a powerful, auto-generated backend from Manifest.

## Features

- **User Authentication**: Secure sign-up and login for users.
- **Apple Variety CRUD**: Create, Read, Update, and Delete apple varieties.
- **Image Uploads**: Add a photo for each apple variety.
- **Ownership**: Users can only edit or delete the entries they have created.
- **Admin Panel**: A built-in admin interface to manage all users and data.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd apple-orchard
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application will be available at `http://localhost:5173`.

### Accessing the Admin Panel

Manifest automatically generates a full-featured admin panel for your application.

-   **URL**: `/admin` (e.g., `http://localhost:5173/admin`)
-   **Default Username**: `admin@manifest.build`
-   **Default Password**: `admin`

From the admin panel, you can manage users, view all apple varieties, and oversee your entire application's data.
