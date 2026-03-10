# Team Pearl

Next.js 15 + TypeScript project for PakiShip flows (Home, Login, Signup).

## Requirements

- Node.js 18.18+ (or Node.js 20+ recommended)
- npm

## Run Locally

From project root (`c:\Users\Jed\Team-Pearl`):

```powershell
npm.cmd install
npm.cmd run dev
```

Open the URL shown in terminal (usually `http://localhost:3000`).

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Routes

- `/`
- `/login`
- `/signup`
- `/signup/customer`
- `/signup/driver`
- `/signup/driver/application`
- `/signup/operator`
- `/signup/operator/application`

## Project Structure

```text
src/
  app/                           # Next.js App Router entries
    page.tsx
    login/page.tsx
    signup/
      page.tsx
      [role]/page.tsx
      [role]/application/page.tsx
  screens/                       # Screen UI components
    home/HomePage.tsx
    login/LoginPage.tsx
    login/LoginPage.css
    signup/...
  images/                        # Static image assets
```

## Notes

- In Next.js App Router, route files must be named `page.tsx`.
- Route meaning comes from folders (for example: `signup/[role]/application`).
