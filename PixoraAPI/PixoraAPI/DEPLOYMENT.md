# PixoraAPI Deployment

## Recommended hosting

Use a Docker web service for the API because this project targets .NET 10. Render supports Docker-based services for runtimes it does not natively list, and Azure App Service can also run containerized ASP.NET Core apps.

## Required environment variables

Set these in your hosting dashboard:

```text
ASPNETCORE_ENVIRONMENT=Production
ConnectionStrings__DefaultConnection=<your live SQL Server/Azure SQL connection string>
Jwt__Key=<long random secret, 32+ characters>
Jwt__Issuer=PixoraAPI
Jwt__Audience=PixoraClient
AllowedCorsOrigins__0=https://your-frontend-domain
```

Do not use the local SQL Server connection string in production.

## Render Docker settings

Create a new Web Service from your GitHub repository.

Use these settings if Render asks for them:

```text
Root directory: PixoraAPI/PixoraAPI
Runtime: Docker
Health check path: /health
```

After deploy, open:

```text
https://your-api-domain/health
https://your-api-domain/swagger
```

## Frontend setting

Set this before building the Vite frontend:

```text
VITE_API_BASE_URL=https://your-api-domain/api
```

For Vercel or Netlify, add it as a project environment variable and redeploy.
