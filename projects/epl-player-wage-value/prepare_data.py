"""Build data.js for the "Paying for Performance" page.

Usage:  python prepare_data.py player_salaries.csv player_stats.csv
Source: https://www.kaggle.com/datasets/flynn28/2025-premier-league-stats-matches-salaries
"""
import json, sys, unicodedata
import pandas as pd

sal_path, stats_path = (sys.argv[1:3] if len(sys.argv) >= 3 else ("player_salaries.csv", "player_stats.csv"))
sal = pd.read_csv(sal_path)
st = pd.read_csv(stats_path)


def norm(s):
    return unicodedata.normalize("NFKD", str(s)).encode("ascii", "ignore").decode().lower().strip()


# Spelling differences between the two files, checked by hand
ALIAS = {"manuel ugarte": "manuel ugarte ribeiro", "ilya zabarnyi": "illia zabarnyi", "igor thiago": "thiago",
         "victor kristiansen": "victor bernth kristiansen", "chido obi-martin": "chidozie obi-martin",
         "issahaku fatawu": "abdul fatawu issahaku", "ji-soo kim": "kim jisoo", "yegor yarmolyuk": "yehor yarmoliuk",
         "josh acheampong": "joshua acheampong", "nathan wood": "nathan wood-gordon",
         "paris maghoma": "edmond-paris maghoma", "josh king": "joshua king", "nico o'reilly": "nico o’reilly"}
sal["k"] = sal.Player.map(norm).map(lambda k: ALIAS.get(k, k))
st["k"] = st.name.map(norm)
m = sal.merge(st, left_on=["k", "Team"], right_on=["k", "team"], how="left")  # join on name + club

GROUP = {"GK": "Goalkeeper", "DF": "Defender", "CB": "Defender", "LB": "Defender", "RB": "Defender",
         "MF": "Midfielder", "CM": "Midfielder", "DM": "Midfielder", "AM": "Midfielder",
         "FW": "Forward", "CF": "Forward", "LW": "Forward", "RW": "Forward", "SS": "Forward"}
MANUAL = {"Giorgi Mamardashvili": "GK", "Fábio Silva": "FW", "Đorđe Petrović": "GK", "Nayef Aguerd": "DF",
          "Enzo Barrenechea": "MF", "Ki-Jana Hoever": "DF", "Andrey Santos": "MF"}


def group(r):
    p = r.Position if isinstance(r.Position, str) else (r.position if isinstance(r.position, str) else MANUAL.get(r.Player))
    return GROUP[p.split(",")[0]]


m["group"] = m.apply(group, axis=1)
for c in ["minutes", "goals", "assists"]:
    m[c] = m[c].fillna(0)  # no stats row for that club = no league minutes
m = m.sort_values(["Annual", "Player"], ascending=[False, True]).reset_index(drop=True)
m["ga"] = (m.goals + m.assists).astype(int)

# Q1: share of each club's wages by playing-time tier
m["tier"] = m.minutes.map(lambda x: "regular" if x >= 1800 else "rotation" if x >= 450 else "barely")
q1 = []
for team, g in m.groupby("Team"):
    row = {"team": team, "total": int(g.Annual.sum())}
    for t in ["regular", "rotation", "barely"]:
        s = g[g.tier == t]
        row[t], row[t + "N"] = int(s.Annual.sum()), int(len(s))
    top = g[g.tier == "barely"].sort_values("Annual", ascending=False).head(3)
    row["top"] = [{"name": r.Player, "annual": int(r.Annual), "mins": int(r.minutes)} for r in top.itertuples()]
    row["zeroN"], row["zero"] = int((g.minutes == 0).sum()), int(g[g.minutes == 0].Annual.sum())
    q1.append(row)
q1.sort(key=lambda r: -r["barely"] / r["total"])

# Q2: outfield players with 900+ minutes
q2 = [{"name": r.Player, "team": r.Team, "pos": r.group, "age": int(r.Age), "annual": int(r.Annual), "mins": int(r.minutes),
       "goals": int(r.goals), "assists": int(r.assists), "ga90": round(r.ga / (r.minutes / 90), 3)}
      for r in m[(m.group != "Goalkeeper") & (m.minutes >= 900)].itertuples()]

# Q3: wages per 90 minutes played by age band and position
BANDS = [("U21", 0, 20), ("21–23", 21, 23), ("24–26", 24, 26), ("27–29", 27, 29), ("30–32", 30, 32), ("33+", 33, 99)]
q3 = {}
for pos in ["All", "Goalkeeper", "Defender", "Midfielder", "Forward"]:
    g = m if pos == "All" else m[m.group == pos]
    q3[pos] = []
    for lab, a, b in BANDS:
        s = g[(g.Age >= a) & (g.Age <= b)]
        q3[pos].append({"band": lab, "n": int(len(s)), "wages": int(s.Annual.sum()), "mins": int(s.minutes.sum()),
                        "per90": round(s.Annual.sum() / (s.minutes.sum() / 90)) if s.minutes.sum() > 0 else None,
                        "minShare": round(s.minutes.sum() / g.minutes.sum(), 4),
                        "wageShare": round(s.Annual.sum() / g.Annual.sum(), 4)})

data = {"q1": q1, "q2": q2, "q3": q3, "meta": {"players": len(m), "matched": int(m.name.notna().sum())}}
with open("data.js", "w", encoding="utf-8") as f:
    f.write("/* Generated from player_salaries.csv + player_stats.csv (Kaggle, flynn28). */\nwindow.DATA = "
            + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(f"Wrote data.js: {len(m)} players, {len(q2)} in the scatter")
