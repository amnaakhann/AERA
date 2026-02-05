# Mock data for development/testing

MOCK_MACHINE_TELEMETRY = {
    "TRB-001": {
        "temp": 85,
        "rpm": 3600,
        "vibration": 2.1,
        "oil_pressure": 45,
        "status": "OPERATIONAL"
    },
    "CMP-042": {
        "temp": 42,
        "pressure": 120,
        "vibration": 12.4,
        "status": "WARNING"
    },
    "GEN-088": {
        "load": 0,
        "status": "MAINTENANCE"
    }
}

def get_mock_telemetry(machine_id: str):
    """Get mock telemetry data for a machine"""
    return MOCK_MACHINE_TELEMETRY.get(machine_id, {"error": "Machine ID not found"})

def query_mock_manuals(query: str) -> str:
    """Mock RAG manual query"""
    return f"RAG MATCH (Manual v2.1): Based on manuals, the issue related to '{query}' likely requires inspection of bearings and inlet valves."
