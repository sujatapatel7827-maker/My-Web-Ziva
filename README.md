# Ziva Project Guide

## 1. How to Run Frontend (React)
The frontend had a configuration issue with Tailwind CSS v4, which has been fixed.

1.  Open a terminal in the `frontend` folder.
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Open the link shown (usually `http://localhost:5173`).

## 2. How to Run Backend (Spring Boot)
Since you do not have Maven (`mvn`) installed globally, and I created the project structure manually (so there is no `mvnw` wrapper), you must use an IDE.

### Option A: Using IntelliJ IDEA or Eclipse (Recommended)
1.  Open **IntelliJ IDEA** or **Eclipse**.
2.  Select **Open Project** and navigate to the `backend` folder inside `MyWeb`.
3.  Wait for the IDE to import the project and download detailed dependencies (this may take a few minutes).
4.  Locate the file:
    `src/main/java/com/ziva/ZivaApplication.java`
5.  Right-click on the file and select **Run 'ZivaApplication'**.
6.  The backend will start on `http://localhost:8080`.

### Option B: If you have Maven installed manually
1.  Open a terminal in the `backend` folder.
2.  Run:
    ```bash
    mvn spring-boot:run
    ```

## Database
Ensure you have MySQL running and a database named `ziva_db` created.
```sql
CREATE DATABASE ziva_db;
```
