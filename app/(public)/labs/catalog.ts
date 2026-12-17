export const labs = [
  [
    "Commerce",
    "Run a storefront",
    "Adjust stock, apply a discount and follow an order through fulfillment.",
  ],
  [
    "Reserve",
    "Manage a studio calendar",
    "Find an available space, reserve a slot and handle cancellations.",
  ],
  [
    "ERP",
    "Coordinate operations",
    "Restock components and approve purchasing requests against a live inventory.",
  ],
  [
    "CRM",
    "Work a sales pipeline",
    "Qualify opportunities, plan the next conversation and track deal value.",
  ],
  [
    "Property",
    "Compare homes",
    "Browse floor plans, shortlist homes and simulate an agent enquiry.",
  ],
  [
    "Analytics",
    "Investigate performance",
    "Compare revenue, expenses and growth across channels and export a report.",
  ],
  [
    "Flow",
    "Connect a workflow",
    "Wire a trigger through a condition, then inspect simulated runs.",
  ],
  [
    "Mobile",
    "Book a class",
    "Use a pocket-sized studio app to browse sessions and manage bookings.",
  ],
  [
    "Chain",
    "Inspect a ledger",
    "Explore fictional transactions, linked blocks and a read-only wallet.",
  ],
  [
    "Dine",
    "Run table service",
    "Send a table order to the kitchen and follow its progress.",
  ],
  [
    "Logistics",
    "Dispatch a shipment",
    "Assign a route and trace a delivery through each checkpoint.",
  ],
  [
    "Desk",
    "Resolve a ticket",
    "Triage requests, assign owners and practice customer support.",
  ],
] as const;
export type Lab = (typeof labs)[number];
export const slugFor = (lab: Lab) => "cybit-" + lab[0].toLowerCase();
