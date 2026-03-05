# Conference Management System

Web application for organizing academic conferences, managing paper submissions and handling the peer review process.

The system supports multiple conferences and different user roles such as coordinators, authors and reviewers.

## Technologies

The application is built using the MEAN stack:

- MongoDB – database
- Express.js – backend framework
- Angular – frontend framework
- Node.js – server runtime

Additional features include file upload, authentication and role-based access.

## Features

### User Management
- User registration
- Login authentication
- Password change
- Forgot password via email
- Profile information with optional image upload

### Roles in the System

#### Guest Users
- Can browse available conferences

#### Registered Users
Registered users can act as:

**Authors**
- Submit new papers to conferences
- Upload paper in PDF format
- Submit paper for review

**Reviewers**
- Define competence level for each conference area
- View assigned papers
- Review papers anonymously
- Provide evaluations and feedback

**Coordinator**
- Create and manage conferences
- Define conference topics/areas
- Invite reviewers
- Assign reviewers to submitted papers
- Define review deadlines
- Manage the entire review process

## Paper Submission Workflow

1. Author selects a conference
2. Author registers a paper
3. Author uploads PDF version of the paper
4. Author submits paper for review
5. Coordinator assigns 2–3 reviewers
6. Reviewers evaluate the paper
7. Coordinator collects and manages reviews

## Security Rules

Password rules:
- 6–12 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- Must start with a letter
- Maximum 3 consecutive identical characters

## File Management

- All submitted paper versions are stored on the server
- Each upload stores timestamp information
