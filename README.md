# Healthcare Operations & Patient Analytics

Portfolio project using Python, SQL and Power BI.

## Files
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
