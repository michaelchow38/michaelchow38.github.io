# Premier League 2024/25: Money vs. Performance (Excel)

An Excel workbook that asks whether a bigger wage bill buys more league points. It covers 20 clubs and 684 contracted players. Full write-up: https://michaelchow38.github.io/#project/premier-league-wages-excel

- **Open it in your browser (no download):** [view in Excel Online](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fmichaelchow38.github.io%2Fprojects%2Fpremier-league-wages-excel%2FPL_2024-25_Wages_vs_Performance.xlsx)
- **Download:** [PL_2024-25_Wages_vs_Performance.xlsx](PL_2024-25_Wages_vs_Performance.xlsx). Download it to use the club dropdown and the PivotTables.

![Dashboard](cover.png)

## What's in the workbook

| Sheet | What it does |
|---|---|
| **Dashboard** | KPI tiles, a club spotlight driven by a dropdown, five charts, the top 10 earners and a league table with wage context |
| **Teams** | Excel Table joining standings, team wages and team stats. Calculated columns: Wage Rank, Rank Gap, £ per Point, £ per Goal, Goals − xG, form points from the last 5 results |
| **Players** | Excel Table of 684 player salaries joined to player stats on name + club. Calculated columns: Position Group, Age Band, G+A, £ per G+A, £ per 90 minutes, unique Salary Rank and Value Rank |
| **Pivots** | Three PivotTables on one cache: wage bill by club × position, a position summary, and an age-band summary |
| **Analysis** | Formula tables (INDEX/MATCH, SUMIF, AVERAGEIF, MAXIFS, RSQ) that feed every chart, so the dashboard updates when the data changes |
| **Notes** | Sources, method, assumptions and caveats |

## Key findings

- Wages explain only **23%** of the variation in points (R² of points on wage bill).
- **Brentford** finished 9th on the 19th-biggest wage bill (+10 places), at **£1.01m per point**, the best value in the league.
- **Nottingham Forest** (14th in wages → 7th) and **Brighton** (15th → 8th) both beat their wage rank by 7 places.
- **Manchester United** had the 2nd-biggest wage bill and finished 16th (−14). They paid **£6.23m per point**, second only to relegated Southampton (£6.27m).
- Champions **Liverpool** ranked only 5th in wages.
- Brentford's **Kevin Schade** was the best-value contributor: 13 goals + assists at about £49k in wages each.

## Excel techniques used

- Structured Excel Tables, freeze panes, data bars and diverging color scales
- PivotTables (sum, count and average, row and column fields)
- INDEX/MATCH lookups, SUMIF/COUNTIF/AVERAGEIF, MAXIFS/MINIFS, RANK with COUNTIF tie-breaking, RSQ, TEXT-based labels
- Data validation dropdown driving a live "club spotlight"
- Charts built from formula ranges: horizontal bars, a scatter with a trendline, and a diverging bar chart

## Data

Kaggle: [2025 Premier League Stats, Matches & Salaries](https://www.kaggle.com/datasets/flynn28/2025-premier-league-stats-matches-salaries) by flynn28. Files used: `standings.csv`, `team_salary.csv`, `team_stats.csv`, `player_salaries.csv`, `player_stats.csv`.

Wages are estimated gross figures, assumed to be in GBP. 158 of the 684 contracted players have no league minutes for their club (mostly loanees, youth players and backup keepers) and show 0 appearances.
