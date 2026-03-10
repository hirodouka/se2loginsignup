# Run Guide (src)

This project uses **Next.js + TypeScript**.

## Project structure
```text
src/
  app/                         # Next.js route entries only
    page.tsx
    login/page.tsx
    signup/
      page.tsx
      [role]/page.tsx
      [role]/application/page.tsx
  screens/                       # All page UI components
    home/
      HomePage.tsx
    login/
      LoginPage.tsx
      LoginPage.css
    signup/
      SignupPage.tsx
      SignupHeader.tsx
      SignupContent.tsx
      CustomerApplication.tsx
      DriverRequirements.tsx
      DriverApplication.tsx
      OperatorRequirements.tsx
      OperatorApplication.tsx
      *.module.css
      SignupIcons.tsx
  images/                      # All images and logos
```

## 1) Open terminal in project root
Use the folder:

`c:\Users\veana\OneDrive\Documents\GitHub\Team-Pearl`

Current workspace:

`c:\Users\Jed\Team-Pearl`

Note: run commands from the project root, not inside `src`.

## 2) Install dependencies
```powershell
npm install
```

If PowerShell blocks scripts, use:
```powershell
npm.cmd install
```

## 3) Start development server
```powershell
npm run dev
```

PowerShell-safe:
```powershell
npm.cmd run dev
```

Then open the URL shown in terminal (usually `http://localhost:3000`, but it can be `3001` or `3002` if ports are busy).

## 4) Build and run production
```powershell
npm.cmd run build
npm.cmd run start
```

## 5) If you see missing module/chunk errors (example: `Cannot find module './261.js'`)
Stop running servers, clear cache, and restart:

```powershell
Remove-Item -Recurse -Force .next
npm.cmd run dev
```


