# Why I Chose TrackFlow

1. **It combines logistics operations with AI engineering opportunities.** TrackFlow's last-mile delivery and warehouse workflows provide realistic problems involving routing, inventory, delays, and customer service.
2. **It has clear and measurable business goals.** On-time delivery rate, delivery delays, route efficiency, warehouse accuracy, and fulfillment speed offer practical metrics for dashboards and evaluations.
3. **It supports many of the course's technologies.** The company can use FastAPI backends, telemetry dashboards, RAG assistants, AI agents, workflows, and real-time updates across a connected monorepo.
4. **The domain is easy to understand and build into a project.** Packages, orders, vehicles, warehouses, routes, and delivery statuses provide a clear set of entities and useful API endpoints.
5. **It operates across the US and Spain.** This creates realistic requirements for location-specific operations, internationalization, time zones, and potentially different delivery and warehouse rules.

## Interesting Departments and Problems

1. **Warehouse Operations**
   - **Problem:** Packages can be misplaced or delayed when inventory records, receiving, picking, packing, and outgoing shipments are not synchronized.
   - **Interesting opportunity:** Build an AI-assisted dashboard that identifies inventory discrepancies, predicts fulfillment delays, and recommends actions to improve warehouse accuracy and efficiency.

2. **Last-Mile Delivery Operations**
   - **Problem:** Drivers face changing traffic, weather, delivery exceptions, and inaccurate delivery estimates, which can cause missed or late deliveries.
   - **Interesting opportunity:** Create a system that analyzes route telemetry and delivery data to optimize routes, flag at-risk deliveries, and provide drivers with real-time assistance.

## Milestone / Automation Challenge Identification

**Milestone challenge: Real-Time and Workflows automation for delivery exceptions.** A TrackFlow workflow should detect a late delivery, failed stop, damaged package, or incorrect address, validate the issue against live telemetry and shipment data, update the shipment status, and notify or escalate to the correct team. The challenge is to process frequent, out-of-order events without duplicate alerts or incorrect automated actions.

**Build challenge:** One difficulty in building this project is integrating multiple live data sources, such as warehouse inventory, route telemetry, driver status, and shipment updates, that may arrive at different times or in conflicting formats. The system must normalize and verify those events before it triggers an alert or automated response.


## My AI Agent Idea

The TrackFlow operations agent would help warehouse and dispatch teams identify at-risk deliveries and inventory problems before they cause delays. It would need access to shipment status, inventory records, route and vehicle telemetry, warehouse staffing, traffic or weather updates, and relevant company procedures. The agent would output a prioritized set of actions, explanations, and alerts, and could trigger route reviews, replenishment requests, or escalation workflows for human approval. Users could ask questions in plain language through a dashboard or chat interface, while the agent updates other systems through approved APIs and provides clear links back to the evidence behind each recommendation.# Why I Chose TrackFlow

1. **It combines logistics operations with AI engineering opportunities.** TrackFlow's last-mile delivery and warehouse workflows provide realistic problems involving routing, inventory, delays, and customer service.
2. **It has clear and measurable business goals.** On-time delivery rate, delivery delays, route efficiency, warehouse accuracy, and fulfillment speed offer practical metrics for dashboards and evaluations.
3. **It supports many of the course's technologies.** The company can use FastAPI backends, telemetry dashboards, RAG assistants, AI agents, workflows, and real-time updates across a connected monorepo.
4. **The domain is easy to understand and build into a project.** Packages, orders, vehicles, warehouses, routes, and delivery statuses provide a clear set of entities and useful API endpoints.
5. **It operates across the US and Spain.** This creates realistic requirements for location-specific operations, internationalization, time zones, and potentially different delivery and warehouse rules.

## Interesting Departments and Problems

1. **Warehouse Operations**
   - **Problem:** Packages can be misplaced or delayed when inventory records, receiving, picking, packing, and outgoing shipments are not synchronized.
   - **Interesting opportunity:** Build an AI-assisted dashboard that identifies inventory discrepancies, predicts fulfillment delays, and recommends actions to improve warehouse accuracy and efficiency.

2. **Last-Mile Delivery Operations**
   - **Problem:** Drivers face changing traffic, weather, delivery exceptions, and inaccurate delivery estimates, which can cause missed or late deliveries.
   - **Interesting opportunity:** Create a system that analyzes route telemetry and delivery data to optimize routes, flag at-risk deliveries, and provide drivers with real-time assistance.

## Milestone / Automation Challenge Identification

**Milestone challenge: Real-Time and Workflows automation for delivery exceptions.** A TrackFlow workflow should detect a late delivery, failed stop, damaged package, or incorrect address, validate the issue against live telemetry and shipment data, update the shipment status, and notify or escalate to the correct team. The challenge is to process frequent, out-of-order events without duplicate alerts or incorrect automated actions.

**Build challenge:** One difficulty in building this project is integrating multiple live data sources, such as warehouse inventory, route telemetry, driver status, and shipment updates, that may arrive at different times or in conflicting formats. The system must normalize and verify those events before it triggers an alert or automated response.


## My AI Agent Idea

The TrackFlow operations agent would help warehouse and dispatch teams identify at-risk deliveries and inventory problems before they cause delays. It would need access to shipment status, inventory records, route and vehicle telemetry, warehouse staffing, traffic or weather updates, and relevant company procedures. The agent would output a prioritized set of actions, explanations, and alerts, and could trigger route reviews, replenishment requests, or escalation workflows for human approval. Users could ask questions in plain language through a dashboard or chat interface, while the agent updates other systems through approved APIs and provides clear links back to the evidence behind each recommendation.