# URL Shortener Frontend 

## Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- REST API (Laravel Backend)
- Authentication via Bearer Token (Laravel Sanctum)

---

## User Roles

### User
- Register / Login
- Create short URLs
- View only their own shortened URLs

### Admin
- Login as administrator
- View all shortened URLs in the system
- See URL owner information

---

## System Flow

1. User registers or logs in
2. Backend returns an access token
3. Token is stored in `localStorage`
4. Frontend attaches token to every API request
5. User creates a short URL
6. Short URL is displayed on the dashboard
7. Visiting `/s/{short_code}` redirects to the original URL

---

## Main Pages

`/login` User/Admin login 
`/register` User registration 
`/dashboard` URL management dashboard 
`/s/{code}` Redirect endpoint 

---

## API Integration

All API requests are proxied through Next.js to avoid CORS issues.


## Installation Steps
- yarn install
- yarn start