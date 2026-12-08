-- Healthcare Operations Analytics | PostgreSQL
-- Source table: visits; columns documented in README.

SELECT DATE_TRUNC('month',visit_date)::date AS month,COUNT(*) AS visits,AVG((appointment_status='No-show')::int::numeric) AS no_show_rate FROM visits GROUP BY 1 ORDER BY 1;

SELECT department,COUNT(*) AS visits,AVG(wait_minutes) AS avg_wait,AVG(length_of_stay_hours) AS avg_stay FROM visits GROUP BY department ORDER BY visits DESC;

SELECT appointment_status,COUNT(*) AS visits,100.0*COUNT(*)/SUM(COUNT(*)) OVER() AS share_pct FROM visits GROUP BY appointment_status;

SELECT CASE WHEN wait_minutes<15 THEN '<15' WHEN wait_minutes<30 THEN '15-29' WHEN wait_minutes<60 THEN '30-59' ELSE '60+' END AS wait_band,COUNT(*) AS visits FROM visits GROUP BY 1 ORDER BY 1;
