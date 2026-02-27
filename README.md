# Grab massage Application

### About the Project

This application is a booking and appointment platform designed to simplify how users discover and schedule personal care services such as massage and salon treatments. Similar to an on-demand service marketplace, the system allows users to browse available providers, select specific services, choose preferred time, and confirm appointments in just a few steps.

The platform is built to provide a convenient and flexible scheduling experience. Users can manage their bookings in real time, including modifying or canceling appointments when plans change. Service providers benefit from structured scheduling, improved visibility, and streamlined appointment management.

The overall goal of the system is to make service booking fast, reliable, and user-friendly while giving both customers and providers full control over their appointments.

### Feature

- Browse massage and salon service providers
- View service details, pricing, and duration
- Real-time appointment booking
- Booking management dashboard
- Secure authentication

### Tech Stack

- Front-end Next JS
- Back-end: Node.JS
- Database: PostgreSQL
- Infrastructure: AWS (Amazon Web Service)

### Getting Started

Follow the steps below to run the project locally

Prerequisites
Make sure you have the following installed:

- Docker
- Docker Compose
- Node.js (v21 or higher recommended)
- pnpm
- PostgreSQL database
- AWS account (for cloud services)
- GIT
  PostgreSQL runs inside Docker, so local installation is not required.

### Installation

1. **Clone the repository**

```
git clone <repository-url>
cd <project-folder>
```

2. **Install Dependencies**

**Font-end**

```
cd client 
pnpm install
```

**Backend:**

```
cd server
pnpm install
```

**Mobile**

```
cd mobile
npm install
```

3. **Configuration environment variables**
   **Front-end `env`**

```
NEXT_PUBLIC_BASE_URL="http://localhost:4000"
NEXT_PUBLIC_X_API_KEY=<API_KEY>
NEXT_PUBLIC_X_API_VERSION=<API_VERSION_KEY>
```

**Backend: `env`**

```
NEXT_PUBLIC_X_API_KEY=<NEXT-API-KEY>
JWT_SECRET=<JWT_SECRET>
DATABASE_URL=<DATABASE_URL>
AWS_BUCKET=<AWS-BUCKET-NAME>
AWS_REGION=<AWS-REGION>
AWS_KEY=<AWS-KEY>
AWS_SKEY=<AWS-SECRET-KEY>
BASE_URL="http://localhost:3000/"
```

4. **Start PostgreSQL (DOCKER)**
   Build and run containers:

```
docker compose up --build
```

Run in background:

```
docker compose up -d
```

This starts:
PostgreSQL database container

5. **Setup Prisma**
   **Backend:**
   Run migrations and generate the Prisma client:

```
cd server
npx prisma migrate dev --name 'prisma_init.db'
npx prisma generate
```

After you generate run the server project

```
pnpm run dev
```

6. Run Backend Server

```
pnpm run dev
```

backend runs on:

```
http://localhost:4000/
```

Frontend:

```
cd client
pnpm install
pnpm run dev
```

Frontend runs at:

```
http://localhost:3000
```

### Database Management

Open prisma studio:

```
npx prisma studio
```

Reset Database:

```
npx prisma migrate reset
```

Stop database container:

```
docker compose  down
```

Remove database volume:

```
docker compose down -v
```

### Project Structure

```
client\
	app
	components
	lib\
		hooks
		interface
		types
		typography
		ui
		util
		validation
		ant.config
		heading
		provider
		socker
		testimonials
	public
	ecosystem.config
	eslint.config
	global.d.ts
	next.config.js
	package.json
	pnpm-lock
	proxt.ts
	REAEDME
	tsconfig.json
server\
	prisma
	src\
		controller
		lib
		routes
		services
		swagger
		server.ts
	test
	.gitignore
	docker-compose
	ecosystem.config
	nodemon.json
	package.json
	pnpm-lock
	prisma.config
	tsconfig.json
mobile\
	app
	assets
	lib\
		(auth)
		(screen)
		(tabs)
		_layout.tsx
		+not-found.tsx
		index.tsx
	.gitignore
	babel.config
	eslint.config
	expo-env.d
	package.json
	package-lock
	pnpm-lock
	README
	tsconfig
```

### API Overview

| ENDPOINT                       | TARGET ENDPOINT                         |
| ------------------------------ | --------------------------------------- |
| /auth                          | Auth (login, register, forgot passwrod) |
| /users                         | User                                    |
| /users/profile                 | User Profile                            |
| /user/profile/address          | User Address                            |
| /applications                  | Applications                            |
| /surveys                       | Surveys                                 |
| /services/duration_price       | Service Duration Price                  |
| /maintenance/category/services | Maintenance Service                     |
| /maintenance/roles             | Maintenance Roles                       |
| /maintenance/permissions       | Maintenance Permission                  |
| /maintenance/deviceSession     | Maintenance Device Sessions             |
| /maintenance/branches          | Maintenance Branches                    |
| /maintenance/category          | Maintenance Category                    |
| /bookings                      | Bookings                                |

### Security Practices

- Environment variables stored securely
- JWT authentication
- Database access isolation
- Input validation
- Role-based authorization
- Secure cloud credential handling

### Troubleshooting

Database connection fails

- Ensure Docker container is running
- Verify DATABASE_URL value
- Check port availability
  Prisma Errors

```
npx prisma generate
```

Container not starting

```
docker logs <container-name>
```

### License

This project is licensed under the MIT License.
