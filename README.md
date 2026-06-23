# 🚀 My Cypress Automation Portfolio

Welcome to my test automation portfolio! Inside this repository, you'll find the practical E2E (end-to-end) testing projects I've built using **Cypress** and **JavaScript**. 

My goal here was to focus on real-world automation challenges—like handling dynamic UI components, managing test data efficiently, and optimizing the project structure for real testing workflows.

---

## 📌 What's Inside?

### 1. ✈️ Air Arabia (E2E Booking & Subscription Flows)
I built a clean automation suite for the Air Arabia platform to handle core user journeys:
* **One-Way Booking:** Automates the complete flight search and selection process for single journeys.
* **Return Flight Booking:** Handles round-trip scheduling, focusing on interacting with dynamic date pickers and destination drop-downs.
* **Newsletter Subscription:** Verifies that the subscription form processes inputs and functions properly.

### 2. 🎛️ HerokuApp (UI Mechanics & Authentication)
I used this practice environment to master core web element interactions and secure user workflows:
* **Checkboxes & Dropdowns:** Wrote reliable assertions to verify different element states and user selections.
* **Session Authentication:** Automated the login flow using credentials to validate correct page redirections and element behaviors.

---

## 🛠️ How I Optimized the Framework

Instead of writing repetitive code, I focused on making this framework maintainable, scalable, and professional:

* **Data-Driven Testing (`fixtures/`):** I kept my test data (like credentials) completely separate from the automation logic using `users.json`.
* **Custom Commands (`support/commands.js`):** I created shorthand custom commands (like `cy.login()`) to keep the test scripts clean, human-readable, and reusable.
* **Handling Hidden Elements:** I ran into a few tricky, hidden CSS elements during the process and implemented specialized locator strategies to interact with them successfully.

---

## 💻 Tech Stack
* **Tool:** Cypress
* **Language:** JavaScript
* **Approach:** Functional Automation, Custom Command Abstractions, Data-Driven Architecture