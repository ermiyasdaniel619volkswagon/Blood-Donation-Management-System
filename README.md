# Blood-Donation-Management-System

Blood Donation Management System

The Blood Donation Management System is a web-based application designed to manage blood donation activities, donor records, laboratory testing, and hospital blood requests efficiently.

The system connects different roles such as Admin, Nurses, Laboratory Technicians, Post Counselors, Donors, and Hospital Staff to streamline the blood donation process.

System Overview

This system helps blood banks and healthcare organizations manage:

Blood donor registration

Blood testing and result recording

Communication with donors

Hospital blood requests

User management and reporting

The goal of the system is to improve organization, transparency, and efficiency in blood bank operations.

System Actors

The system includes six main actors, each with specific responsibilities.

1. Admin

The Admin manages the entire system and controls all user accounts.

Responsibilities

Manage system users

Monitor system activities

View reports and statistics

Maintain personal profile

Admin Features

Dashboard Home

Displays the system overview.

Shows important information and system data.

View Users

View all registered users.

Check user details.

Register User

Add new users to the system.

Assign roles to users.

Nurse Activity Reports

View reports submitted by nurses.

Monitor nurse activities.

Admin Profile

View and update profile information.

Change password.

User Statistics

View statistics about users in the system.

2. Nurse

The Nurse manages donor registration and daily donation activities.

Responsibilities

Register blood donors

Maintain donor records

Report daily activities

Nurse Activities

Register blood donors in the system.

Record donor personal information.

Maintain donor lists.

Send activity reports to the admin.

3. Laboratory Technician

The Laboratory Technician is responsible for testing donated blood and responding to hospital blood requests.

Responsibilities

Blood testing

Recording test results

Processing hospital blood requests

Laboratory Technician Activities

Receive blood samples from the system database.

Perform blood tests for donors.

Record test results in the system.

Check hospital blood requests.

Respond to hospital requests based on blood availability and test results.

4. Post Counselor

The Post Counselor communicates blood test results to donors.

Responsibilities

Notify donors about test results

Provide follow-up communication

Post Counselor Activities

View blood test results in the system.

Send messages or notifications to donors.

5. Donor

The Donor is the person who donates blood.

Donor Activities

View personal information.

Receive notifications about blood test results.

6. Hospital Staff

The Hospital Staff request blood when needed for patients.

Hospital Staff Activities

Send blood requests to the blood bank.

Check the status of blood requests.

System Workflow

The following workflow describes how the system operates:

The Admin registers system users such as nurses, laboratory technicians, and post counselors.

The Nurse registers blood donors and records their personal information.

The Laboratory Technician performs blood tests and records the results in the system.

The Post Counselor informs donors about their blood test results.

Hospital Staff send blood requests to the blood bank.

The system manages donor data, blood information, and hospital requests efficiently.

How to Run the System

Follow these steps to run the system locally.

1. Create the Admin Account

Run the seed command in the terminal to create the default admin account.

node ./src/seeds/seed-admin.js

This will create the default admin user in the system database.

2. Run the Backend Server

Navigate to the SERVER directory and start the backend.

cd FINAL_PROJECT/SERVER
npm start

The backend server will start and connect to the database.

3. Run the Frontend Application

Open another terminal and run the frontend.

cd FINAL_PROJECT/CLIENT
npm start

This will launch the web interface.

4. Login to the System

After both frontend and backend are running:

Open the application in your browser.

Login using the admin email and password created by the seed command.

After login, the admin can start managing the system.

Key Features

Role-based access control

Donor registration management

Blood testing and result recording

Hospital blood request system

Messaging system for donors

Activity reports

User statistics and monitoring

Conclusion

The Blood Donation Management System improves the efficiency of blood bank management by organizing donor information, laboratory testing, communication with donors, and hospital blood requests in one centralized system.

This system helps healthcare organizations manage blood donations more effectively and respond to hospital needs quickly.Blood Donation Management System
How Someone Can Use the System

The following steps explain how a user can run and use the system.

1. Create the Admin Account

First, run the seed command in the terminal to create the default admin account.

PS FINAL_PROJECT-main\SERVER> node ./src/seeds/seed-admin.js

After running this command, the admin account will be created in the system.

2. Run the Backend Server

Start the backend server using the following command:

/FINAL_PROJECT/SERVER (main) npm start

The server will start and connect to the database.

3. Run the Frontend Application

Open another terminal and run the frontend application.

/FINAL_PROJECT/CLIENT (main) npm start

This will start the web interface for the system.

4. Login to the System

After both the frontend and backend are running:

Open the system in the browser.

Log in using the admin email and password created by the seed command.

Once logged in, the admin can manage the system.
Blood Donation Management System
System Actors and Their Activities

The system includes six main actors. Each actor has specific responsibilities in managing blood donation and blood bank operations. Most actors are registered by the Admin, except the Donor, who is registered during the donation process.

1. Admin

The Admin manages the overall system and controls all user accounts.

Activities

1. Dashboard Home

Shows the main overview of the system.

Displays important system information.

2. View Users

Allows the admin to see all registered users.

The admin can check user details.

3. Register User

Used to add new users to the system.

The admin enters user information and assigns a role.

4. Nurse Activity Reports

Shows reports of activities performed by nurses.

Helps monitor their work.

5. Admin Profile

Allows the admin to view and update personal profile information.

The admin can also change the password.

6. User Statistics

Displays system statistics about users.

Helps the admin understand system usage.

2. Nurse

The Nurse manages donor registration and daily donation activities.

Activities

Register blood donors in the system.

Add personal information for each donor.

Maintain the donor list.

Send daily activity reports to the admin.

3. Laboratory Technician

The Laboratory Technician is responsible for blood testing and responding to hospital requests.

Activities

Receive blood samples from the database.

Perform blood tests for each donor.

Record and set the test results in the system.

Check hospital blood requests.

Respond to hospital requests based on blood test results and availability.

4. Post Counselor

The Post Counselor communicates blood test results to donors.

Activities

View blood test results in the system.

Send messages or notifications to donors about their test results.

5. Donor

The Donor is the person who donates blood to the blood bank.

Activities

View their personal information in the system.

Receive messages about blood test results from the post counselor.

6. Hospital Staff

The Hospital Staff requests blood from the blood bank when needed for patients.

Activities

Send blood requests to the blood bank.

View the status of their blood request.

             System Workflow (High-Level)

The Admin registers system users such as nurses, lab technicians, and counselors.

The Nurse registers donors and records their information.

The Laboratory Technician tests the donated blood and records the results.

The Post Counselor informs donors about their test results.

Hospital Staff send blood requests to the blood bank.

The system helps manage blood information, donors, and hospital request
