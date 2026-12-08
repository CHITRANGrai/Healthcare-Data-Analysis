-- Expected table: patient_visits
SELECT COUNT(*) AS total_visits, ROUND(AVG(wait_time_minutes),2) AS avg_wait_minutes,
       ROUND(AVG(length_of_stay_hours),2) AS avg_stay_hours
FROM patient_visits;

SELECT department, COUNT(*) AS visits, ROUND(AVG(wait_time_minutes),2) AS avg_wait_minutes,
       ROUND(AVG(length_of_stay_hours),2) AS avg_stay_hours
FROM patient_visits GROUP BY department ORDER BY visits DESC;

SELECT DATE_TRUNC('month',visit_date) AS month, COUNT(*) AS visits
FROM patient_visits GROUP BY 1 ORDER BY 1;

SELECT visit_type, outcome, COUNT(*) AS visits
FROM patient_visits GROUP BY visit_type, outcome ORDER BY visit_type, visits DESC;