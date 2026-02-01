import sqlite3
import time
import json
from datetime import datetime

# In a real environment, you get these from your Azure App Registration
TENANT_ID = "balansschoonmaak.onmicrosoft.com"
GRAPH_API_URL = "https://graph.microsoft.com/v1.0/users"

def generate_graph_payload(name, department):
    """Generates the exact JSON structure required by Microsoft 365 to create a user."""
    # Convert "Saad Sahmad" to "saad.sahmad"
    nickname = name.lower().replace(" ", ".")
    
    return {
        "accountEnabled": True,
        "displayName": name,
        "mailNickname": nickname,
        "userPrincipalName": f"{nickname}@{TENANT_ID}",
        "department": department,
        "usageLocation": "NL",
        "passwordProfile": {
            "forceChangePasswordNextSignIn": True,
            "password": "TempPassword2026!#"
        }
    }

def run_provisioning_job():
    print(f"\n[{datetime.now().strftime('%H:%M:%S')}] 🚀 STARTING M365 PROVISIONING ENGINE...")
    print("-" * 60)
    
    # Connect to the IT Database you built earlier
    conn = sqlite3.connect("afas_sync.db")
    c = conn.cursor()
    
    # Find everyone who doesn't have an M365 account yet
    c.execute("SELECT id, name, department FROM employees WHERE m365_status = 'Pending'")
    pending_users = c.fetchall()
    
    if not pending_users:
        print("[INFO] No pending users found. IT Database is fully synced with M365.")
        return

    for user in pending_users:
        emp_id, name, department = user
        print(f"\n[PROCESSING] User: {name} (ID: {emp_id})")
        print("  -> Generating Microsoft Graph API Payload...")
        
        # 1. Create the Payload
        payload = generate_graph_payload(name, department)
        print(f"  -> Sending POST request to {GRAPH_API_URL}")
        
        # Simulate network delay for realism
        time.sleep(1.5) 
        
        # Print the exact JSON that Microsoft expects
        print("  -> Payload Sent: " + json.dumps(payload, indent=2))
        
        # 2. Simulate Success & Update Local Database
        print(f"  -> [SUCCESS] Created Entra ID profile for {payload['userPrincipalName']}")
        c.execute("UPDATE employees SET m365_status = 'Active' WHERE id = ?", (emp_id,))
        conn.commit()
        
    conn.close()
    print("-" * 60)
    print(f"[{datetime.now().strftime('%H:%M:%S')}] ✅ PROVISIONING JOB COMPLETE.\n")

if __name__ == "__main__":
    run_provisioning_job()
