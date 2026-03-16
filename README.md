Play Store Microservices Platform

This project is a full-stack Play Store–style application marketplace built using Spring Boot Microservices and React.

It was developed as a **capstone project during the Full Stack Development training program conducted by Great Learning for the Full Stack role at Wipro.

The platform allows users to browse and download applications, submit reviews, and receive notifications. Administrators can manage applications, control visibility, and monitor download activity.


Architecture Overview

Client (React Frontend)
        ↓
      API Gateway
        ↓
      Eureka Server
        ↓
 Auth Service | Application Service | Review Service

Each service maintains its own database and communicates using Feign clients.

Technology Stack

Backend
- Java
- Spring Boot
- Spring Security
- JWT Authentication
- Spring Cloud
- Eureka Server
- OpenFeign
- Spring Cloud Gateway
- Spring Data JPA
- MySQL

Frontend
- React
- React Router
- Axios
- Bootstrap

Microservices

1. Auth Service
Responsibilities
- User registration
- User login
- JWT generation and validation
- Role-based access control

Database table
users

Roles
ROLE_USER
ROLE_ADMIN

2. Application Service
Responsibilities
- Create application
- Update application
- Delete application
- Control application visibility
- Track ratings
- Track download counts
- Filter and search applications

Database tables
applications
categories

Application Fields
id
name
description
version
releaseDate
rating
ownerName
downloadCount
visible
category_id

3. Review Service
Responsibilities
- Store user reviews
- Track downloads
- Generate notifications
- Calculate average ratings

Database Tables
reviews
downloads
notifications

Entities
Review
Download
Notification

Microservice Communication

Feign Client example:
@FeignClient(name = "APPLICATION-SERVICE")

Common calls
getApplicationById()
incrementDownload()
updateApplicationRating()

JWT forwarding handled using FeignAuthInterceptor.

API Gateway

Responsibilities
- Request routing
- Global CORS configuration
- Authentication forwarding

Example routes
/auth/** → AUTH-SERVICE
/applications/** → APPLICATION-SERVICE
/reviews/** → REVIEW-SERVICE

Security

Spring Security with JWT authentication.

Access rules
GET /applications/** → USER, ADMIN
POST /applications → ADMIN
PUT /applications/** → ADMIN
DELETE /applications/** → ADMIN
PUT /applications/{id}/rating → USER, ADMIN

Global Exception Handling

@RestControllerAdvice
GlobalExceptionHandler

Handles
ResourceNotFoundException
DuplicateDownloadException
ValidationException

Frontend Structure

src
components
ApplicationCard
Navbar
ReviewCard
ReviewForm

pages
Home
Login
Register
ApplicationDetails
Downloads
Notifications
AdminDashboard

api
authService.js
applicationService.js
reviewService.js
downloadService.js

context
AuthContext

Major Features

Application Listing
Displays
- App name
- Category
- Rating
- Download count

Search
Users can search applications using keywords.
Search updates results reactively while typing.

Filters
Category filter
Rating filter

Example endpoint
GET /applications/filter/rating?rating=3

Top Sections
Top Rated Apps
Top Downloaded Apps
All Apps

Application Card Logic

If not downloaded → Download
If same version → Open
If new version exists → Update

UI refresh handled using onDownloadSuccess()

Admin Features

Create Application
Edit Application
Delete Application
Toggle Visibility
View download counts

Version Update Rule
parseFloat(newVersion) > parseFloat(oldVersion)

Notifications System

Owner notifications
"Your app was downloaded by user"

User notifications
"App updated to new version"

Notifications shown latest first.

Download Tracking

applicationId
username
version
downloadDate

Download count derived using
downloadRepo.countByApplicationId()

Rating System

User submits review
↓
Review stored
↓
Average rating calculated
↓
Application Service updated via Feign
↓
New rating visible in app listing

Query
SELECT AVG(r.rating)
FROM Review r
WHERE r.applicationId = :appId

Issues Solved

CORS issue resolved using gateway CORS configuration.
Feign authentication fixed using FeignAuthInterceptor.
Rating update 403 fixed via Application Service security configuration.
Gateway 503 fixed by ensuring service registration with Eureka.
UI refresh fixed using onDownloadSuccess().

Running the Project

Backend order
1. Eureka Server
2. API Gateway
3. Auth Service
4. Application Service
5. Review Service

Frontend
npm install
npm run dev

Frontend runs on
http://localhost:5173

Author
Daksh Sinha

