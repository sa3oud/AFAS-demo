# AFAS ERP API Integration & Automation

This repository contains a proof-of-concept for securely integrating and automating data extraction from the **AFAS ERP (Profit)** system using REST APIs. 

## Project Overview
Many organizations need to synchronize HR or Financial data from AFAS to internal IT databases (e.g., Active Directory, M365, or local SQL databases). This project demonstrates a secure, automated data pipeline that:
1. Simulates a connection to an **AFAS GetConnector**.
2. Extracts employee data.
3. Transforms the JSON payload into actionable SQL commands for system provisioning.

## Security & Compliance
* **API Security:** API tokens are strictly managed via Environment Variables (`os.getenv`), ensuring no hardcoded secrets exist in the codebase.
* **GDPR Compliance:** The pipeline processes data in memory and only maps strictly necessary fields for IT provisioning (data minimization).

## How to Run
This is a standalone Python script requiring no external dependencies.
```bash
python3 sync_employees.py
Tech Stack
Python 3

REST API logic (simulated)

JSON Data Parsing

SQL Generation
