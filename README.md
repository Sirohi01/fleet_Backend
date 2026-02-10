# ⚡ Energy Hub Service

A streamlined, high-performance telemetry engine for managing energy data across mobile assets and fixed nodes.

## 🚀 Get Started in 5 Simple Steps

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/Sirohi01/fleet_Backend.git
    ```

2.  **Enter Directory**
    ```bash
    cd energy-hub-service
    ```

3.  **Launch with Docker**
    ```bash
    docker compose up --build
    ```

4.  **Ingest Mobile Data**
    **POST** `http://localhost:3000/v1/telemetry/vehicle`
    ```json
    {
      "unitId": "MOBILE-HUB-001",
      "soc": 92.0,
      "voltage": 450,
      "current": 120,
      "location": {"latitude": 28.6, "longitude": 77.3}
    }
    ```

5.  **Check Insights**
    **GET** `http://localhost:3000/v1/analytics/performance/MOBILE-HUB-001`

---

## 🛠️ API Reference

### 📡 Mobile Stream (DC)
- **POST** `/v1/telemetry/vehicle` -> Ingest `unitId` readings.
- **GET** `/v1/telemetry/vehicle/:unitId/latest` -> Fetch current status.

### 🏠 Fixed Node (AC)
- **POST** `/v1/telemetry/meter` -> Ingest `nodeId` readings.
- **GET** `/v1/telemetry/meter/:nodeId/latest` -> Fetch node status.

### 📊 Engine Reports
- **GET** `/v1/analytics/performance/:unitId` -> Efficiency insights.

---

## 🏗️ Architecture Design
- **Dual Store:** Separate high-speed "Current State" table and long-term "History Log".
- **Db-Native Logic:** Efficiency calculations handled via SQL for maximum speed.
- **Containerized:** Full environment parity using Docker.
