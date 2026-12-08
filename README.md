https://lms-user-api-integration-deploy.netlify.app/
# DibiEdu

DibiEdu is a learning management system pages built with React, Vite,
and Tailwind CSS. It integrates with API from DummyJSON(https://dummyjson.com/).

## Features

- Register a new account through the DummyJSON users endpoint.
- Log in and remain authenticated using data stored in `localStorage`.
- Navigate between Home, Authentication, Users, User Details, and Assignments.
- Search users by name, role, or email.
- Open a protected user-detail page.
- Apply role-based access controls:
  - Admin and moderator roles can access the user list and user details.
  - Admin and moderator roles can view all assignments.
  - User role can view their own assignments.
- Filter assignments by completed and incomplete status.
- View Featured courses cards and quiz questions with pagination.

> [!NOTE]
> DummyJSON simulates registration with `POST /users/add`. It does not add newly registered accounts or allow them to log in. Use an existing DummyJSON demo account to test authentication and protected pages.

## Demo Login

Use the demo credentials shown on the login page:

```text
Admin
Username: michaelw
Password: michaelwpass

Moderator (teacher)
Username: oliviaw
Password: oliviawpass

User (student)
Username: averyp
Password: averyppass
```

## Routes

| Route               | Description                                              |
| ----------------    | -------------------------------------------------------- |
| `/`                 | Home page                                                |
| `/auth`             | Login or registration                                    |
| `/users`            | Protected user list for authorized roles                 |
| `/users/:userId`    | Protected user-detail page for authorized roles          |
| `/assignments`      | Assignments and quote quiz question bank                 |
| `/online-material`  | Overview of online learning materials                    |
| `/certificate`      | Certificate information                                  |
| `/about`            | About DibiEdu                                            |
| `/contact-us`       | Contact information                                      |
| `/privacy-policy`   | Privacy policy                                           |
| `/terms-of-service` | Terms of service                                         |

## Technologies

- React 19
- React Router
- Vite
- Tailwind CSS
- DummyJSON REST API
- Oxlint

## DummyJSON API Usage

| Endpoint                | Purpose                                        |
| ----------------------- | ---------------------------------------------- |
| `POST /auth/login`      | Sign in and retrieve an access token           |
| `POST /users/add`       | Simulate account registration                  |
| `GET /users`            | Fetch the user list                            |
| `GET /users/:id`        | Fetch a user's details and role                |
| `GET /posts`            | Fetch course/article content                   |
| `GET /todos`            | Fetch assignments                              |
| `GET /todos?userId=:id` | Fetch assignments for a specific user          |
| `GET /quotes`           | Fetch quiz question and answer data            |


## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm


### Run the Project

```bash
npm install
npm run dev
```

### Build

```bash
npm run build
```
