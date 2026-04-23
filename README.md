# PG Life

A web application for finding Paying Guest (PG) accommodations across major cities.

## Architecture

This project is built using a hybrid architecture:
- **Backend**: PHP is used for server-side routing, API endpoints (`/api`), and templating (`index.php`, `dashboard.php`, etc.).
- **Frontend**: A React application is integrated into the PHP views (specifically `property_list.php`) to handle dynamic user interfaces. The React source code is located in the `react-app` directory.
- **Database**: MySQL.

## Setup Instructions

### 1. Requirements
- XAMPP / WAMP / LAMP stack (PHP & MySQL)
- Node.js & npm (for compiling the React app)

### 2. Backend Setup
1. Clone this repository into your web server's root directory (e.g., `C:\xampp\htdocs\PGLife`).
2. Start Apache and MySQL from your XAMPP Control Panel.
3. Import the database schema (if provided) into your MySQL instance.
4. Configure database credentials in `includes/database_connect.php`.

### 3. Frontend Setup
The React application source code lives inside the `react-app` folder. The built files are already referenced in the PHP files, but if you want to make changes to the React code:

```bash
cd react-app
npm install
npm start       # To run a local dev server for React
npm run build   # To create a production build
```

Once you build the React app, ensure the generated chunk paths in `property_list.php` match the newly generated files in `react-app/build/static/js/` and copy them to the main `js/` directory if necessary, depending on the integration strategy used.
