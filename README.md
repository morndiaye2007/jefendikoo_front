# Jëfandikoo

Peer-to-peer lending and rental platform for neighbors.

## Description

Jëfandikoo is a platform that connects residents of the same neighborhood to share items (tools, equipment, appliances, etc.). The goal is to reduce waste, promote local solidarity, and offer a simple and secure solution with verified profiles and rating system.

## Features

- Home page with slogan and login/signup options
- Authentication by email/phone or via Google/Facebook
- List of available items with search and filters
- Item details with photos, description, location and owner
- Add items to lend or rent
- User profile with lent items, reservations and history
- Navigation via bottom menu bar (Home, Add, Profile)

## Technologies Used

- Frontend: Angular 17
- Backend: Spring Boot (existing API)
- Design: HTML/CSS with responsive approach

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Start the application: `ng serve`

## Project Structure

```
src/
├── app/
│   ├── auth/              # Authentication components
│   ├── home/              # Home page
│   ├── objets/            # Item management (list, detail, add)
│   ├── profile/           # User profile
│   ├── services/          # Services for API communication
│   └── app.component.*    # Root component
├── assets/                # Static resources
└── styles.css             # Global styles
```

## Deployment

To deploy the application to production:

```bash
ng build --prod
```

The generated files will be in the `dist/` folder.

## Contribution

1. Fork the project
2. Create a branch for your feature (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT license. See `LICENSE` for more information.

## Contact

For any questions, please contact the development team.