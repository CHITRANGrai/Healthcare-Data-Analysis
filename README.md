# Healthcare Operations & Patient Analytics

Portfolio project using Python, SQL, Power BI — plus a **live web dashboard** for demos.

## Live dashboard
**Live:** https://healthcare-data-analysis-liart.vercel.app

Deploy the `web/` Vite app on Vercel (import the `web` Vite project, or use root `vercel.json`).

```bash
cd web
npm install
npm run dev
```

## Files
- `web/` — live React dashboard (Recharts) for visit / no-show / wait KPIs
- `data/healthcare_visits.csv` — 650-row synthetic dataset
- `notebooks/02_domain_analysis.ipynb` — domain-specific data quality checks, KPI analysis and visualizations
- `sql/domain_analysis.sql` — domain-specific SQL examples
- `powerbi/domain_dashboard_spec.md` — report pages and DAX measure suggestions
- `docs/domain_recommendations.md` — business hypotheses and responsible-use notes


## Key metrics
Visit volume, no-show rate, average wait time, length of stay and department workload.

## Run the notebook
From the repository root:
```bash
pip install -r requirements.txt
cd notebooks
jupyter lab
```
Open `02_domain_analysis.ipynb` and run all cells. The notebook reads the dataset from `../data/` and exports cleaned tables to `../data/processed/`.

## Data notice
Synthetic demonstration data only. It does not represent real people, customers, employees, transactions or patients. Results are illustrative and must not be presented as real-world findings.

## Business interpretation
Review no-show patterns and scheduling lead time before changing reminders. Examine staffing where wait times remain high. Synthetic operational examples are not clinical evidence and must not guide patient care.

## Power BI
Follow `powerbi/domain_dashboard_spec.md`, reconcile measures against Python and SQL, and save a native PBIX file using Power BI Desktop. PBIX files are not generated automatically here.

## Author
Chitrang

## Measured findings (synthetic dataset)

The notebook was executed successfully against the included synthetic dataset (650 healthcare visit records). Figures below are calculated from the committed CSV and are for portfolio demonstration only.

- **Visits in sample:** 650.
- **No-show visits:** 134.
- **No-show rate:** 20.6%.
- **Average waiting time:** 49.1 minutes.
- **Average length of stay:** 6.0 hours.
- **Department with highest average wait:** Dermatology, 55.2 minutes (136 visits).
- **Department with lowest average wait:** Pediatrics, 46.1 minutes (144 visits).

**Interpretation:** Dermatology has the highest average waiting time in this sample. Review appointment scheduling, arrival patterns and case mix before inferring operational causes.

> Data is synthetic and contains no real patient information. Do not use these results to make clinical decisions.

## Power BI report status

The report layout and DAX measures are specified in [powerbi/domain_dashboard_spec.md](powerbi/domain_dashboard_spec.md). A genuine Power BI Desktop report (.pbix) and screenshots have not yet been added.
