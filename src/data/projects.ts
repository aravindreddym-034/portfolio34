import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    id: "brazilian-ecommerce-analytics",
    title: "Brazilian E-Commerce Analytics (Olist)",
    description: "End-to-end data analytics and BI pipeline analyzing ~100K orders across 9 relational MySQL tables with 50+ SQL queries, Python EDA, and a 7-page Power BI dashboard suite.",
    longDescription: `Built an end-to-end analytics pipeline in MySQL covering 99K+ (~100,000) commercial orders across 9 relational tables connecting sellers and customers across all 27 Brazilian states.

Key Highlights:
• Relational Data Modeling — Designed a normalized 8–9 table MySQL schema with primary/foreign keys and 9 reusable SQL views for sales, customer, seller, delivery, and payment reporting.
• Advanced SQL Analysis — Authored 50+ SQL queries using CTEs, window functions, and subqueries to analyze customer retention, delivery performance, payment behavior, and product and seller revenue trends.
• Power BI Executive Suite — Developed a 7-page interactive Power BI dashboard suite with dynamic KPI filtering and DAX metrics covering executive KPIs, sales, demographics, delivery operations, and geographic performance.
• Actionable Business Insights — Linked on-time delivery performance to 4.2+ review scores and uncovered regional payment preferences, freight cost drivers, and top category revenue contributors.`,
    githubLink: "https://github.com/aravindreddym-034/Brazilian-Ecommerce-Analytics",
    image: "/images/ecommerce_dashboard.jpg",
    isNew: true,
    tags: [
      "SQL",
      "MySQL",
      "Python",
      "Pandas",
      "Power BI",
      "DAX"
    ],
  },
  {
    id: "retail-rfm-analysis",
    title: "End-to-End Retail Customer Analytics (RFM)",
    description: "Cleaned 525K+ retail transactions down to 407K+ records using MySQL and Python, built 6 Power BI dashboards, and segmented 4K+ customers via RFM and cohort retention analysis.",
    longDescription: `A comprehensive retail customer analytics project focused on RFM (Recency, Frequency, Monetary) segmentation, cohort retention, and actionable marketing strategies using SQL, Python, and Power BI.

Key Highlights:
• Data Cleaning & Validation — Cleaned and processed 525K+ raw retail transaction records using MySQL and Python Pandas, producing 407K+ reliable records for downstream sales and customer analysis.
• RFM Customer Segmentation — Applied SQL window functions (NTILE) to segment 4K+ customers into Champions, Loyal, At Risk, and Lost tiers for targeted retention strategies.
• Interactive Power BI Dashboards — Built six interactive Power BI dashboard pages with custom time-intelligence DAX measures and Power Query ETL transformations.
• Cohort Retention Analysis — Conducted cohort retention analysis across 13 acquisition cohorts and 19K+ orders spanning 37 countries, delivering KPI-driven insights on churn, sales, and customer lifetime behavior.`,
    githubLink: "https://github.com/aravindreddym-034/Retail_RFM_Analysis",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkYXNoYm9hcmQlMjBkYXJrJTIwbW9kZXxlbnwwfHx8fDE3ODI4ODI0NTd8MA&ixlib=rb-4.1.0&q=85",
    tags: [
      "Python",
      "MySQL",
      "SQL",
      "Power BI",
      "DAX",
      "Power Query",
      "Excel",
      "Pandas",
      "Seaborn"
    ],
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id)
}

export const getAllProjects = (): Project[] => {
  return projects
}
