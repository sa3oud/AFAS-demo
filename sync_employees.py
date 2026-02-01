import json
import os
from datetime import datetime

# Simulating environment variables for secure API connection (GDPR & Security best practices)
AFAS_API_TOKEN = os.getenv("AFAS_API_TOKEN", "super_secret_token_12345")

def fetch_afas_data(file_path):
    """Simulates fetching data from an AFAS GetConnector via REST API."""
    # In a real scenario, this would be a requests.get() call to the AFAS endpoint
    print(f"[INFO] Authenticating with AFAS API using token: ***{AFAS_API_TOKEN[-4:]}")
    with open(file_path, 'r') as file:
        data = json.load(file)
    return data.get('rows', [])

def clean_and_transform(raw_data):
    """Transforms AFAS data into the format required by the internal IT database."""
    cleaned_data = []
    for row in raw_data:
        cleaned_data.append({
            "employee_id": int(row["EmpId"]),
            "full_name": f"{row['FirstName']} {row['LastName']}",
            "department": row["Department"],
            "start_date": row["StartDate"],
            "processed_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        })
    return cleaned_data

def generate_sql_inserts(cleaned_data):
    """Generates SQL INSERT statements to provision users in the local system."""
    print("[INFO] Generating SQL statements for local database sync...")
    for emp in cleaned_data:
        sql = f"INSERT INTO internal_employees (employee_id, full_name, department, start_date, processed_at) " \
              f"VALUES ({emp['employee_id']}, '{emp['full_name']}', '{emp['department']}', '{emp['start_date']}', '{emp['processed_at']}');"
        print(f" -> {sql}")

if __name__ == "__main__":
    print("--- Starting AFAS ERP Sync Job ---")
    
    # 1. Fetch
    raw_employees = fetch_afas_data('mock_afas_response.json')
    print(f"[INFO] Successfully retrieved {len(raw_employees)} records from AFAS.")
    
    # 2. Transform
    cleaned_employees = clean_and_transform(raw_employees)
    
    # 3. Load / Sync
    generate_sql_inserts(cleaned_employees)
    
    print("--- Sync Job Completed Successfully ---")
