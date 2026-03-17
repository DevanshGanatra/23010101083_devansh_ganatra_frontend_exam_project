**This is the "Clinic Queue Management" project, made as a submision for the examination of frontend taken in my university,
in this project :**
**Clinic Queue Management System (CMS)** is a full-stack, multi-tenant clinic management API. It supports multiple clinics; each clinic has its own admin, doctors, receptionists, and patients. All data is scoped by clinic – users only see and act on data for their assigned clinic.
Student accounts: Each student receives a unique username and password that is already linked to a specific clinic. When implementing the frontend, students must build the UI and flows for their assigned clinic only, using the credentials they receive.

_Student login_ (for frontend implementation):

Username: enrollment@darshan.ac.in
Password: password123
_Authentication_
Login: POST /auth/login with email and password. Returns a JWT and user object (id, name, email, role, clinicId, clinicName, clinicCode).
Protected endpoints: Send the token in the header: Authorization: Bearer <token>.
JWT payload includes userId, role, and clinicId. The API uses these to enforce role-based access and clinic isolation.
No public registration. Clinics and admins are created via database seed or backend script; admins create receptionists, doctors, and patients from the Admin UI. New users sign in with the email/password set by the admin.
Errors: 401 = missing or invalid token; 403 = valid token but role not allowed or user has no clinic.

**Roles & Capabilities**
Role	Description	Main actions
Admin	Owns one clinic.	View clinic info and counts; list users; create receptionists, doctors, and patients (name, email, password, role).
Patient	Belongs to one clinic.	Book appointments; view my appointments (with queue token/status); view appointment details with prescription and report; view my prescriptions and my reports.
Receptionist	Belongs to one clinic.	Get daily queue for a date (date=YYYY-MM-DD); update queue entry status (waiting → in-progress/skipped, in-progress → done).
Doctor	Belongs to one clinic.	Get today's queue (token, patient, appointmentId); add prescription (medicines, notes) and report (diagnosis, tests, remarks) for an appointment.
Each role can access only its allowed endpoints. Data is always filtered by the user's clinicId.

**Key Concepts**
Clinic: Each clinic has a name and a unique code (e.g. STUD-01). Used for multi-tenant isolation.
Appointment: Patient books a date and time slot. One appointment per slot per clinic per date. On creation, status is set to queued and a queue entry is created.
Queue: One queue entry per appointment per day. Has a token number (per clinic per date), and status: waiting | in_progress | done | skipped. Receptionist advances status; doctor uses appointmentId to add prescription/report.
Prescription / Report: One prescription and one report per appointment, added by the doctor (usually when status is in_progress or done).
Project Walkthrough Video
Watch the project explanation and walkthrough here: Project walkthrough video

**Typical Workflows**
Admin: Log in → Get clinic info (GET /admin/clinic) → List users (GET /admin/users) → Create doctor/receptionist/patient (POST /admin/users).
Patient: Log in → Book appointment (POST /appointments) → List my appointments (GET /appointments/my) → Get details with prescription/report (GET /appointments/:id); optionally list /prescriptions/my and /reports/my.
Receptionist: Log in → Get queue for a date (GET /queue?date=YYYY-MM-DD) → Update status (PATCH /queue/:id) as patients are called or completed.
Doctor: Log in → Get today's queue (GET /doctor/queue) → For each patient, add prescription (POST /prescriptions/:appointmentId) and/or report (POST /reports/:appointmentId).
Servers
Use the Production Server at (https://cmsback.sampaarsh.cloud) . All paths are relative to the selected server.
