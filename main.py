import sqlite3
import json
import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="AFAS IT Provisioning API")

# Allow the React frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_FILE = "afas_sync.db"

def init_db():
    """Create the SQLite database table if it doesn't exist."""
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS employees
                 (id INTEGER PRIMARY KEY, name TEXT, department TEXT, start_date TEXT, m365_status TEXT, hw_status TEXT)''')
    conn.commit()
    conn.close()

init_db()

@app.get("/api/employees")
def get_employees():
    """Fetch all employees from the internal IT database."""
    conn = sqlite3.connect(DB_FILE)
    conn.row_factory = sqlite3.Row
    c = conn.cursor()
    c.execute("SELECT * FROM employees")
    rows = c.fetchall()
    conn.close()
    return [dict(ix) for ix in rows]

@app.post("/api/sync")
def sync_afas():
    """Simulate fetching from AFAS GetConnector and inserting into the database."""
    if not os.path.exists("mock_afas_response.json"):
         raise HTTPException(status_code=404, detail="Mock AFAS data not found")
    
    with open("mock_afas_response.json", "r") as f:
         data = json.load(f)
    
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    synced_count = 0
    
    for row in data.get("rows", []):
        # Prevent duplicates
        c.execute("SELECT id FROM employees WHERE id=?", (row["EmpId"],))
        if not c.fetchone():
            c.execute("INSERT INTO employees (id, name, department, start_date, m365_status, hw_status) VALUES (?, ?, ?, ?, ?, ?)",
                      (row["EmpId"], f"{row['FirstName']} {row['LastName']}", row["Department"], row["StartDate"], "Pending", "Pending"))
            synced_count += 1
            
    conn.commit()
    conn.close()
    return {"message": f"Successfully synced {synced_count} new employees from AFAS."}

@app.post("/api/provision/{emp_id}")
def provision_user(emp_id: int):
    """Trigger the M365 provisioning workflow (e.g., via Microsoft Graph API / n8n)."""
    conn = sqlite3.connect(DB_FILE)
    c = conn.cursor()
    c.execute("UPDATE employees SET m365_status = 'Active' WHERE id = ?", (emp_id,))
    conn.commit()
    conn.close()
    return {"message": f"User {emp_id} provisioned successfully in M365."}
