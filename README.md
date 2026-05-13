# ToolboxPro All-in-One Web Tools

A production-oriented full-stack web tools application using React, Tailwind CSS, Redux Toolkit, Axios, and ASP.NET Core Web API.

## Structure

- `src/` - React frontend with reusable components, pages, Redux slices, routes, constants, and Axios API client.
- `Toolbox.Api/` - ASP.NET Core Web API with controllers, DTOs, EF Core models, services, JWT authentication, CORS, and file tool endpoints.

## Frontend run commands

```bash
npm install
npm run dev
```

The Vite app runs at `http://localhost:5173` and uses `VITE_API_BASE_URL` or defaults to `https://localhost:7001/api`.

## Backend run commands

```bash
cd Toolbox.Api
dotnet restore
dotnet ef database update
dotnet run --launch-profile https
```

The API runs at `https://localhost:7001` and exposes Swagger in development.

## Key endpoints

- `POST /api/auth/login`
- `POST /api/auth/register`
- `GET /api/user/profile`
- `GET /api/tools`
- `GET /api/tools/{slug}`
- `POST /api/contact`
- `POST /api/file-tools/image-to-pdf`
- `POST /api/file-tools/image-compress`
