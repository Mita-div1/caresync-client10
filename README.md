

# CareSync: Telehealth and Specialist Care Booking Platform

CareSync connects patients with verified medical specialists. Patients search doctors, book consultation slots and get AI health guidance. Doctors manage schedules and patients. Admins verify doctors and watch platform activity.

## Live Links

- Live site: https://caresync-client10.vercel.app
- Server API: https://caresync-server10.onrender.com
- Client repository: https://github.com/Mita-div1/caresync-client10
- Server repository: https://github.com/Mita-div1/caresync-server10

The server runs on a free plan, so the first request after some idle time can take up to a minute.

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@caresync.test | Doctor123 |
| Doctor (Operator) | doctor@caresync.test | Doctor123 |
| Patient | patient@caresync.test | Patient123 |

## Key Features

- Role based access for Patient, Doctor and Admin with JWT login
- Home page with hero search, featured specialists, departments, how it works and testimonials
- Find Specialists page with search, department, fee and city filters, sorting and pagination
- Appointment booking with double booking prevention
- Patient dashboard: appointments, cancel, rating, prescriptions and payment history
- Doctor dashboard: slot management, patient queue, prescriptions, notes download and earnings analytics
- Admin dashboard: doctor approval, suspension, roles, platform overview and transaction audit
- AI Health Assistant that suggests a department and available doctors
- Profile page, About page and Contact page with support tickets
- Toast notifications instead of browser alerts

## Tech Stack

Next.js (App Router), Tailwind CSS, Motion, React Hot Toast, Express.js, MongoDB Atlas, JWT, Google Gemini API.

## Run Locally

1. Clone this repository and install packages:

   ```
   npm install
   ```

2. Create a `.env.local` file in the project root:

   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

3. Start the server from the server repository first, then run:

   ```
   npm run dev
   ```

4. Open http://localhost:3000

## Health Disclaimer

CareSync and its AI assistant do not replace professional medical advice. In an emergency, go to the nearest hospital.




