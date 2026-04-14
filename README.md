# CASA Royale - Luxury PG Website

**OXYGEN PLUS | India's First Luxury PG | Hinjewadi Pune**
**Docker Project 5 | Spring Boot Java | Designer: Akshay Sawant**

---

## What is this?
A full marketing website for CASA Royale luxury PG accommodation in Hinjewadi Pune.
Built with Java Spring Boot and deployed via Docker.

## Project Structure
```
casa-royale/
|-- Dockerfile              <- Docker build instructions
|-- docker-compose.yml      <- Run with Docker Compose
|-- pom.xml                 <- Maven build and dependencies
|-- README.md               <- This file
|-- .github/workflows/      <- GitHub Actions CI/CD
|-- src/main/java/com/casaroyale/
|   |-- CasaRoyaleApplication.java     <- App start point
|   |-- controller/
|   |   |-- HomeController.java        <- Serves homepage
|   |   |-- ContactController.java     <- API for contact form
|   |-- model/ContactRequest.java      <- Form data class
|   |-- service/ContactService.java    <- Business logic
|-- src/main/resources/
|   |-- application.properties         <- Spring Boot config
|   |-- templates/index.html           <- Main website page
|   |-- static/css/style.css           <- Dark gold theme
|   |-- static/js/main.js              <- Animations and JS
|   |-- static/images/                 <- All property photos
|   |-- static/video/                  <- Animated GIF tour
|-- src/test/                          <- Test files
```

## How to Run

**Docker Compose (Recommended):**
```bash
git clone https://github.com/YOUR_USERNAME/casa-royale.git
cd casa-royale
docker-compose up --build
```
Open: http://localhost:8080

**Maven:**
```bash
mvn clean package -DskipTests
java -jar target/casa-royale.jar
```

## Push to GitHub
```bash
git init
git add .
git commit -m "CASA Royale website"
git remote add origin https://github.com/YOUR_USERNAME/casa-royale.git
git branch -M main
git push -u origin main
```

## API
- GET /          - Homepage
- POST /api/contact  - Booking form
- GET /api/health    - Health check

## Contact
- Instagram: https://www.instagram.com/casaroyale_pg
- WhatsApp: +91 99999 99999
- Email: info@casaroyale.in
- Location: Hinjewadi Phase 1, Pune 411057

## Tech Stack
Java 17 | Spring Boot 3.2 | Thymeleaf | HTML CSS JS | Docker | Maven | GitHub Actions
