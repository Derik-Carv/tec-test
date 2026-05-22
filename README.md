<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

# Health Management API

A NestJS-based API for managing clients and their medical diagnoses, featuring an automated health risk assessment system.

## 🚀 Getting Started

### Project Setup

```bash
# Install dependencies
$ npm install

# Run database migrations (creates SQLite database and applies schemas)
$ npx prisma migrate deploy

# Generate the Prisma Client
$ npx prisma generate
```

### Database Seeding

To quickly populate the database with initial sample data (15 clients, diagnoses, and illness histories):

```bash
$ npm run seed
```

### Run the Project

```bash
# development
$ npm run start

# watch mode (development with reload)
$ npm run dev
```

---

## 🛠 Database Management

- **Reset database:** `npx prisma migrate reset` (wipes all tables, reapplies migrations).
- **Re seed database:** `npm run seed` (re seed database).
- **Prisma Studio (GUI to view data):** `npx prisma studio` (starts web interface on `http://localhost:5555`).

---

## 📋 API Endpoints

### 👥 Clients

#### Create a Client
- **POST** `/clients`
- **Body:**
```json
{
  "name": "Jane Doe",
  "dataOfBirth": "1985-11-20",
  "gender": "Gynesexual"
}
```
*Supported Genders: `Heterosexual`, `Homosexual`, `Bisexual`, `Asexual`, `Pansexual`, `Polysexual`, `Androsexual`, `Gynesexual`, `Demisexual`.*

#### List All Clients
- **GET** `/clients`

#### Get Client Details
- **GET** `/clients/:id`

#### Update Client Information
- **PATCH** `/clients/:id`
- **Body:**
```json
{
  "name": "Jane Smith",
  "gender": "Pansexual"
}
```

#### Delete a Client
- **DELETE** `/clients/:id`

---

### 🏥 Diagnosis

#### Create Diagnosis for a Client
- **POST** `/diagnosis/client/:id`
- **Body:** (Expects an Array)
```json
[
  {
    "illness": "DIABETES_MELLITUS",
    "degree": "DEGREE2",
    "valid": true
  },
  {
    "illness": "HYPERTENSION",
    "degree": "DEGREE1",
    "valid": true
  }
]
```
*Supported Illnesses: `PNEUMONIA`, `DIABETES_MELLITUS`, `HYPERTENSION`, `BRONCHITIS`, `EMPHYSEMA`, `ASTHMA`, `HEART_FAILURE`, `LUNG_CANCER`, `STOMACH_CANCER`, `CARDIOMYOPATHY`, `SEPTICEMIA`, `BREAST_CANCER`, `PROSTATE_CANCER`, `AIDS`, `KIDNEY_FAILURE`, `COLON_CANCER`, `LIVER_CANCER`.*

*Supported Degrees: `DEGREE1`, `DEGREE2`.*

#### List All Diagnoses
- **GET** `/diagnosis`

#### Get Diagnosis Details
- **GET** `/diagnosis/:id`

#### Update a Diagnosis
- **PATCH** `/diagnosis/:id`
- **Body:**
```json
{
  "illness": "BRONCHITIS",
  "degree": "DEGREE2",
  "valid": true
}
```

#### Delete a Diagnosis
- **DELETE** `/diagnosis/:id`

#### Health Risk Assessment (Top 10)
- **GET** `/diagnosis/health/atrisk`
- **Description:** Returns the top 10 clients with the highest calculated health risk based on their active diagnoses and severity degrees.

---

## 🧬 Robust Diagnosis Examples

Use these examples to test the complexity and risk calculation of the system.

### 🔴 High-Risk Multi-Systemic Case
```json
[
  { "illness": "LUNG_CANCER", "degree": "DEGREE2", "valid": true },
  { "illness": "HEART_FAILURE", "degree": "DEGREE2", "valid": true },
  { "illness": "SEPTICEMIA", "degree": "DEGREE2", "valid": true },
  { "illness": "KIDNEY_FAILURE", "degree": "DEGREE2", "valid": true }
]
```

### 🟠 Chronic Comorbidity Case
```json
[
  { "illness": "DIABETES_MELLITUS", "degree": "DEGREE1", "valid": true },
  { "illness": "HYPERTENSION", "degree": "DEGREE1", "valid": true },
  { "illness": "ASTHMA", "degree": "DEGREE1", "valid": true },
  { "illness": "CARDIOMYOPATHY", "degree": "DEGREE1", "valid": true }
]
```

### 🟡 Advanced Oncological Case
```json
[
  { "illness": "COLON_CANCER", "degree": "DEGREE2", "valid": true },
  { "illness": "LIVER_CANCER", "degree": "DEGREE2", "valid": true },
  { "illness": "STOMACH_CANCER", "degree": "DEGREE1", "valid": true }
]
```

---

## 🧪 Testing

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e
```

## 📜 License
Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
