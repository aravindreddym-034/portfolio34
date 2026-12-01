import { FAQ } from '@/types/blog'

export const faqs: FAQ[] = [
  {
    id: 'end-to-end-analytics-workflow',
    question: 'From Raw Tables to Business Decisions: My Analytics Workflow',
    answer: `Turning messy transactional datasets into clear executive decisions requires structure at every stage.

My typical SQL → Python → Power BI pipeline:
• Data Cleaning & Modeling (MySQL) — Validate raw rows, handle nulls/duplicates, and design normalized schemas with primary/foreign keys and reusable SQL views.
• Exploratory Data Analysis (Python) — Use Pandas, NumPy, Matplotlib, and Seaborn to uncover distributions, anomalies, and correlations.
• Statistical & Cohort Thinking — Test hypotheses, run RFM (Recency, Frequency, Monetary) scoring with window functions like NTILE, and track cohort retention over time.
• Business Intelligence (Power BI & DAX) — Translate metrics into multi-page interactive dashboards with time-intelligence DAX measures and clear KPI storytelling.`
  },
  {
    id: 'sql-mastery-and-modeling',
    question: 'How I Approach SQL Optimization & Relational Data Modeling',
    answer: `Great analysis starts with trustworthy, well-structured data. Writing queries that are both accurate and maintainable is a core part of my workflow.

What I focus on when working with MySQL and PostgreSQL:
• Normalization & Views — Breaking large flat tables into clean relational models with reusable views for sales, customer, delivery, and payment reporting.
• Expressive Queries — Combining CTEs, subqueries, and window functions (ROW_NUMBER, RANK, NTILE, running totals) instead of brittle nested logic.
• Performance Mindset — Paying attention to indexing, filtering early, and inspecting execution plans as datasets scale from tens of thousands to hundreds of thousands of rows.`
  },
  {
    id: 'data-science-learning-journey',
    question: 'My Data Science & Analytics Learning Journey (2023 – Now)',
    answer: `My path into data analytics has been built step by step through coursework, virtual simulations, and end-to-end projects.

• 2023 — Started with SQL fundamentals and Excel analytics, learning how structured tables turn into business stories.
• 2024 — Joined Vignan's Foundation for Science, Technology & Research (B.Tech CSE - Data Science) and dove deep into Python, Pandas, NumPy, and statistical analysis.
• 2024–2025 — Designed interactive executive dashboards with Power BI, DAX, and Power Query, and completed the Deloitte Data Analytics Job Simulation via Forage.
• Now — Combining SQL, Python, Machine Learning, and Power BI into polished end-to-end case studies while exploring Apache Spark, Databricks, and Cloud Data Analytics.`
  }
]

// Alias for blogs page compatibility
export const blogs = faqs

export const getFAQById = (id: string): FAQ | undefined => {
  return faqs.find(faq => faq.id === id)
}

// Alias for blog pages
export const getBlogById = getFAQById
