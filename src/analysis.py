from pathlib import Path
import numpy as np, pandas as pd
import matplotlib.pyplot as plt

OUT=Path("outputs"); OUT.mkdir(exist_ok=True)
rng=np.random.default_rng(91); n=2200
dept=rng.choice(["Emergency","Cardiology","Orthopedics","Pediatrics","General Medicine"],n,p=[.24,.16,.17,.14,.29])
visit_type=rng.choice(["Outpatient","Inpatient","Emergency"],n,p=[.58,.22,.20])
dates=pd.to_datetime(rng.choice(pd.date_range("2024-01-01","2025-12-31"),n))
wait=(rng.gamma(2.2,18,n)+(dept=="Emergency")*12).round(1)
stay=np.where(visit_type=="Inpatient",rng.gamma(2.5,1.8,n)+1,rng.uniform(.5,4,n)).round(1)
df=pd.DataFrame({"visit_id":range(1,n+1),"visit_date":dates,"department":dept,"visit_type":visit_type,"wait_time_minutes":wait,"length_of_stay_hours":stay,"outcome":rng.choice(["Discharged","Admitted","Follow-up"],n,p=[.70,.18,.12])})
df.to_csv(OUT/"patient_visits.csv",index=False)
department=df.groupby("department",as_index=False).agg(visits=("visit_id","count"),avg_wait_minutes=("wait_time_minutes","mean"),avg_stay_hours=("length_of_stay_hours","mean"))
department[["avg_wait_minutes","avg_stay_hours"]]=department[["avg_wait_minutes","avg_stay_hours"]].round(2)
monthly=df.assign(month=df.visit_date.dt.to_period("M").astype(str)).groupby("month",as_index=False).size().rename(columns={"size":"visits"})
department.to_csv(OUT/"department_kpis.csv",index=False); monthly.to_csv(OUT/"monthly_visits.csv",index=False)
plt.figure(figsize=(8,5)); plt.bar(department.department,department.visits); plt.xticks(rotation=25,ha="right"); plt.title("Visits by Department"); plt.tight_layout(); plt.savefig(OUT/"department_visits.png",dpi=150); plt.close()
plt.figure(figsize=(10,5)); plt.plot(monthly.month,monthly.visits); plt.xticks(rotation=70); plt.title("Monthly Patient Visits"); plt.tight_layout(); plt.savefig(OUT/"monthly_visits.png",dpi=150); plt.close()
print("Total visits:",len(df),"Average wait (minutes):",round(df.wait_time_minutes.mean(),2))
print(department.to_string(index=False))