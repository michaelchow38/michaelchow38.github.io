/* ============================================================
   EDIT THIS FILE TO UPDATE YOUR SITE.
   Everything on the page comes from here.
   Keep the commas and quotes intact — if the page goes blank
   after an edit, a missing comma is almost always the cause.
   ============================================================ */

window.SITE = {
  name: "Michael Chow",
  title: "Information Science Student and Undergraduate Researcher @ University of Colorado Boulder", // badge under your name
  avatar: "assets/images/avatar.webp",  // your photo; initials show if it is missing

  email: "michael.s.chow38@gmail.com",        // personal
  schoolEmail: "michael.chow@colorado.edu", // leave "" to hide
  phone: "",                            // leave "" to hide
  location: "Palo Alto, CA",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/michael-s-chow/" },
    { label: "GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects" }
  ],

  /* ---------- ABOUT TAB ---------- */
  about: [
    "I'm an Information Science student at the University of Colorado Boulder, minoring in Business. I'm interested in how people and technology work together, especially how each design decision shapes the user experience from one moment to the next. I also love digging into the why: understanding what's going on in someone's world that leads them to make big changes.",
    "I'm an undergraduate researcher in the Al-Adala Lab, working under Professor Bryan Semaan and PhD candidate Divyanshu Kumar Singh to study technology and marginalized communities, with a focus on caste in India. I'm also currently doing an independent study on the organizing side of esports, looking at how team representatives and managerial staff work together to run competitive gaming, the decisions and strategies behind that collaboration, and how it shapes the wider esports ecosystem and its infrastructure. Before that, I spent years managing competitive esports teams and youth soccer programs, where I learned to run operations, negotiate sponsorships, and keep teams coordinated across countries."
  ],

  /* "What I'm doing" cards.
     icon options: design, code, mobile, camera, data, research, pen, chart, briefcase, team */
  services: [
    { icon: "research", title: "HCI Research", text: "Human-centered research on technology and communities, using IRB-governed methods." },
    { icon: "design", title: "Accessibility & Design", text: "Evaluating spaces and systems for barriers and designing more inclusive alternatives." },
    { icon: "chart", title: "Data Analysis", text: "Turning raw data into clear findings with Python, SQL, Excel, Tableau, and Power BI." },
    { icon: "briefcase", title: "Program Management", text: "Running operations, budgets, logistics, and sponsorships for teams and programs." }
  ],

  /* ---------- CV TAB ----------
     The CV tab shows your PDF and lets people download it.
     To update it: upload the new PDF into the assets folder with this exact
     name (it replaces the old one), then change cvUpdated.
     (The education, experience, and skills lists below aren't shown on the
     site anymore, but you can keep them for reference.) */
  cvFile: "assets/Michael_Chow_CV.pdf",
  cvUpdated: "October 2026",

  education: [
    { title: "University of Colorado Boulder", dates: "2024 — May 2028 (expected)", detail: "B.S. Information Science, Minor in Business. GPA 3.78. Dean's List Fall 2024, Spring 2025, and Spring 2026." },
    { title: "CITI Program — Human Subjects Research Certification", dates: "September 2026", detail: "Social-Behavioral Research Investigators and Key Personnel (Basic Course). Valid through September 2029." },
    { title: "Foothill College", dates: "2022 — 2023", detail: "Dual enrollment while in high school." }
  ],
  /* Experience is split into groups. Each group has a heading,
     an icon (research, team, briefcase, code, design, chart...)
     and its own list of items. Add a new group by copying one. */
  experience: [
    {
      heading: "Research",
      icon: "research",
      items: [
        { title: "Undergraduate Researcher — Al-Adala Lab, CU Boulder", dates: "Fall 2026 — Present", detail: "Supporting human-centered research on technology and marginalized communities under Dr. Bryan Semaan." }
      ]
    },
    {
      heading: "Esports & Youth Sports",
      icon: "team",
      items: [
        { title: "Team Manager — Vatic (PUBG Mobile)", dates: "January 2025 — June 2026", detail: "Directed team operations, scheduling, logistics, and sponsorship discussions across competitive events." },
        { title: "Team Manager — Wolves Esports", dates: "2025 — January 2026", detail: "Managed scheduling, competitive operations, and communication between staff and players." },
        { title: "Org & Team Manager — Dauntless Esports", dates: "January 2022 — 2025", detail: "Took the roster from Open Division to the PUBG Mobile Super League, helped negotiate over $50,000 in sponsorships, and coordinated international travel to PMSL Americas in Brazil." },
        { title: "Assistant Program Director — Palo Alto Soccer Club", dates: "July 2020 — July 2024", detail: "Promoted from Junior Coach. Managed scheduling, staffing, and budgets for multi-team youth programs." },
        { title: "Earlier esports roles — NRG Galaxy, Lotus Esports, Angry Amateurs", dates: "2020 — 2023", detail: "Roster scouting, sponsorship talks, logistics, and tournament operations." }
      ]
    }
  ],
  skills: ["Python", "SQL", "Excel", "Tableau", "Power BI", "Data visualization", "User research", "Human subjects research", "Design thinking", "Accessibility", "Budgeting", "Logistics & scheduling", "Sponsorship negotiation"],

  /* Card shown at the end of the Portfolio grid. Delete this line to hide it. */
  comingSoon: { title: "More projects coming soon", text: "I'm working on new research and data projects. Check back soon." },

  /* ---------- PORTFOLIO TAB ----------
     Every project gets its own page. Only title, status and labels
     are required — leave out anything you don't have.

     status:   "completed"  or  "in-progress"
     labels:   tags for the filter buttons
     image:    cover picture, e.g. "assets/images/chipotle.jpg"
     facts:    short details shown in a row, e.g. { label: "Methods", value: "..." }
     sections: the write-up. Each has a heading and either
               text: "one paragraph"  or  text: ["para 1", "para 2"]
               and/or points: ["bullet", "bullet"]
     gallery:  extra pictures, e.g. { src: "assets/images/map.jpg", caption: "..." }
     links:    buttons, e.g. { label: "Read the report", url: "https://..." }
     Copy a whole { ... } block to add a project. */
  projects: [
    {
      id: "epl-player-wage-value",
      title: "Paying for Performance: Three Questions About Premier League Wages",
      year: "2026",
      status: "completed",
      labels: ["Data Visualization", "JavaScript", "Data Analysis"],
      summary: "Three business questions about Premier League player wages, each answered with an interactive web chart built a different way: hand-written SVG, HTML Canvas, and D3.js.",
      image: "projects/epl-player-wage-value/q2-recruitment-canvas.png",
      imageAlt: "Scatter plot of annual wage against goals plus assists per 90 minutes, with Salah, Isak and Haaland labeled",
      facts: [
        { label: "Data", value: "2024/25 player salaries (684 players) joined to player stats (Kaggle, flynn28)" },
        { label: "Tools", value: "JavaScript, SVG, HTML Canvas, D3.js v7, Python (pandas) for data prep" },
        { label: "Methods", value: "Name + club join, playing-time tiers, per-90 rates, log scales, hit-testing, D3 data joins" }
      ],
      sections: [
        { heading: "Overview", text: "Premier League clubs spent about £2.5bn on player wages in 2024/25. I joined player salaries to player stats and asked three questions a club's finance or recruitment team would care about. Each one is answered on a single web page with one interactive chart, and each chart uses a different web technology: plain SVG, HTML Canvas, and the D3.js library. Open the live page with the button below to hover, filter and explore." },
        { heading: "How I built it", points: [
          "Joined player_salaries.csv (684 contracted players) to player_stats.csv on player name and club in Python, mapping spelling differences by hand. Players with no stats row for their club count as 0 league minutes",
          "Prepared three small datasets (wages by playing-time tier per club, per-90 output for regular outfield players, and wages per 90 minutes by age and position) and saved them as data.js",
          "Chose chart colors with a palette checker, so the categories stay distinct for colorblind viewers on the site's dark background",
          "Every chart has hover tooltips and a \"view data as a table\" option, and the page works on phones"
        ] },
        { heading: "Question 1 (SVG): How much of each club's wage bill goes to players who barely play?", text: "A 100% stacked bar per club splits its wage bill into regulars (1,800+ minutes), rotation players (450–1,799) and players who barely played (under 450). It's written in plain JavaScript that creates SVG elements, with no chart library; even the tooltip is SVG.", image: { src: "projects/epl-player-wage-value/q1-wage-efficiency-svg.png", caption: "Share of each club's wages by playing time, sorted by the share spent on barely-used players" }, points: [
          "About 21% of all league wages (£511m) went to players with under 450 league minutes",
          "Brentford (44.5%) and Southampton (34.5%) had the highest shares, driven by long injuries and fringe contracts; Tottenham had the lowest (8.1%)",
          "A high share isn't automatically bad management (Brentford still finished 9th), but it shows where wage spend is at risk"
        ] },
        { heading: "Question 2 (Canvas): Which players produce the most goals and assists for their wage?", text: "A scatter plot of annual wage (log scale) against goals + assists per 90 minutes for 291 outfield players with at least 900 minutes. Everything is drawn on an HTML canvas, including the legend and tooltip; hovering and clicking the legend use hit-testing on canvas coordinates.", image: { src: "projects/epl-player-wage-value/q2-recruitment-canvas.png", caption: "Dashed lines show each position's median. The shaded value zone is 0.5+ per 90 on under £3m a year." }, points: [
          "For midfielders and forwards, wages barely predict output: the correlation between log wage and goals + assists per 90 is only 0.20",
          "Mohamed Salah was the standout producer at 1.26 per 90",
          "Eleven players produced 0.5+ per 90 on under £3m a year, including Rodrigo Muniz, Jacob Murphy, Yoane Wissa and Bryan Mbeumo: the profiles a recruitment team should scout"
        ] },
        { heading: "Question 3 (D3.js): At what age do clubs get the most playing time for their money?", text: "Bars show total wages divided by total minutes played, per 90 minutes, for each age group. Buttons filter by position, and D3 animates the bars and axis to the new values.", image: { src: "projects/epl-player-wage-value/q3-age-value-d3.png", caption: "Wages paid per 90 minutes played, all positions. The cheapest age group is highlighted." }, points: [
          "Players aged 21–23 gave the most playing time per pound: about £226k in wages per 90 minutes, against £511k for players 33 and over",
          "For defenders and midfielders, the cost per 90 rises almost steadily with age",
          "For squad planning, that supports long contracts for players in their early-to-mid 20s and shorter, minutes-linked deals past 30"
        ] },
        { heading: "What I learned", points: [
          "SVG is easiest when every mark needs its own hover and tooltip, because each shape is a real element in the page",
          "Canvas handles hundreds of points smoothly, but I had to write my own hit-testing, legend clicks and high-resolution scaling",
          "D3 saved the most work on scales, axes and animated updates, which made the position filter simple to add"
        ] },
        { heading: "Limitations", points: [
          "Wages are published estimates, assumed to be in GBP, and loaned-out players stay under the club that holds their contract",
          "Goals + assists per 90 undervalues defenders and defensive midfielders, so Question 2 is best read within a position",
          "One season only; injuries explain much of the barely-used spending in Question 1"
        ] }
      ],
      gallery: [
        { src: "projects/epl-player-wage-value/q1-wage-efficiency-svg.png", caption: "Q1 (SVG): share of wages by playing time" },
        { src: "projects/epl-player-wage-value/q2-recruitment-canvas.png", caption: "Q2 (Canvas): wage vs. goals + assists per 90" },
        { src: "projects/epl-player-wage-value/q3-age-value-d3.png", caption: "Q3 (D3.js): wages per 90 minutes by age group" }
      ],
      links: [
        { label: "Open the interactive page", url: "projects/epl-player-wage-value/" },
        { label: "View code on GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects/epl-player-wage-value" },
        { label: "Data source: Kaggle (flynn28)", url: "https://www.kaggle.com/datasets/flynn28/2025-premier-league-stats-matches-salaries" }
      ]
    },
    {
      id: "premier-league-wages-excel",
      title: "Premier League 2024/25: Does Money Buy Points?",
      year: "2026",
      status: "completed",
      labels: ["Data Analysis", "Excel", "Data Visualization"],
      summary: "An Excel dashboard with PivotTables that compares every Premier League club's wage bill with its results, and finds which clubs and players gave the most for their money.",
      image: "projects/premier-league-wages-excel/cover.png",
      imageAlt: "Excel dashboard with KPI tiles, a club spotlight, a bar chart of wage bills by club and a scatter of wages against points",
      facts: [
        { label: "Data", value: "2024/25 standings, team and player salaries, and team and player stats (Kaggle, flynn28): 20 clubs, 684 players" },
        { label: "Tools", value: "Excel: Tables, PivotTables, charts, data validation, conditional formatting" },
        { label: "Methods", value: "Joining five CSVs, calculated columns, INDEX/MATCH, SUMIF, MAXIFS, RANK, RSQ" }
      ],
      sections: [
        { heading: "Overview", text: "Premier League clubs spend very different amounts on wages. Manchester City's wage bill is about six times Ipswich Town's. I built an Excel workbook to test how much that spending actually shows up in the league table, and which clubs and players delivered the most per pound. The workbook has a dashboard, two Excel Tables, three PivotTables, an analysis sheet that feeds the charts, and a notes sheet. You can open it in your browser from the button below." },
        { heading: "How I built it", points: [
          "Joined five CSVs: standings, team wages and team stats into a Teams table (all 20 clubs matched), and player salaries with player stats into a Players table matched on name and club",
          "Cleaned the player join: mapped spelling differences by hand (for example, Manuel Ugarte → Manuel Ugarte Ribeiro) and kept 158 players with no league minutes, such as loanees and backup keepers, at 0 appearances rather than dropping them",
          "Grouped 20 position codes (CB, LB, DM, AM, LW and so on) into Goalkeeper, Defender, Midfielder and Forward, and banded ages from U21 to 33+ with a formula",
          "Added calculated columns: Wage Rank, Rank Gap (wage rank minus league position), £ per Point, £ per Goal, Goals − xG, and points from each club's last five results",
          "Built three PivotTables on one cache: wage bill by club and position, a position summary, and an age-band summary",
          "Fed every chart from formula tables (INDEX/MATCH on ranks, SUMIF, AVERAGEIF, MAXIFS) so the dashboard re-sorts and updates if the data changes",
          "Added a dropdown (data validation) so viewers can pick any club and see its position, wage bill, wage rank, cost per point, form and highest-paid player"
        ] },
        { heading: "Does a bigger wage bill buy more points?", text: "Only partly. A scatter of wage bill against points slopes upward, but wages explain just 23% of the variation in points (R²). Plenty of clubs sit far from the trend line.", image: { src: "projects/premier-league-wages-excel/wages-vs-points.png", caption: "Each dot is a club. The dashed line is the linear trend." } },
        { heading: "Who over- and under-performed their wage bill?", text: "Rank Gap compares where a club ranks in wages with where it finished. A positive number means it finished higher than its wage bill would predict.", image: { src: "projects/premier-league-wages-excel/rank-gap.png", caption: "Places above (blue) or below (orange) wage-bill rank, in order of final position" }, points: [
          "Brentford had the 19th-biggest wage bill but finished 9th (+10), the biggest over-performance in the league",
          "Nottingham Forest (14th in wages, 7th in the table) and Brighton (15th, 8th) both beat their wage rank by 7 places",
          "Champions Liverpool ranked only 5th in wages",
          "Manchester United had the 2nd-biggest wage bill and finished 16th (−14). Tottenham, 7th in wages, finished 17th (−10)"
        ] },
        { heading: "What does a point cost?", text: "Dividing each club's annual wage bill by its points shows how efficiently the money turned into results.", image: { src: "projects/premier-league-wages-excel/cost-per-point.png", caption: "Annual wages per league point, cheapest first" }, points: [
          "Brentford paid about £1.01m in wages per point, the best value in the league, followed by Forest (£1.31m) and Bournemouth (£1.39m)",
          "Manchester United (£6.23m) and relegated Southampton (£6.27m) paid about six times as much per point",
          "Among players with at least 5 goals and assists, Brentford's Kevin Schade was the best value at about £49k in wages per goal or assist"
        ] },
        { heading: "PivotTables", text: "The Pivots sheet breaks player wages down by club, position and age. Midfielders and forwards earn about £4m a year on average, against about £2.4m for goalkeepers. Players aged 29–32 are the best paid, at about £5.5m on average.", image: { src: "projects/premier-league-wages-excel/pivot-tables.png", caption: "Wage bill by club × position, position summary and age-band summary" } },
        { heading: "What I learned", points: [
          "Ranking clubs by the gap between wage rank and league position told a clearer story than raw totals",
          "Joining player data across two sources needs checking by hand: names are spelled differently, and loaned players appear under one club in one file and another club in the other",
          "Driving charts from formula tables instead of pasted values keeps a dashboard correct when the data changes"
        ] },
        { heading: "Limitations", points: [
          "Wages are published estimates, assumed to be in GBP, not audited club accounts",
          "Club wage totals include every contracted player, including loanees, so they overstate the cost of the matchday squad",
          "One season only, and correlation is not causation: wages also reflect a club's history, size and transfer timing"
        ] }
      ],
      gallery: [
        { src: "projects/premier-league-wages-excel/cover.png", caption: "Dashboard: KPI tiles, club spotlight and charts" },
        { src: "projects/premier-league-wages-excel/league-table.png", caption: "League table with wage context" },
        { src: "projects/premier-league-wages-excel/pivot-tables.png", caption: "PivotTables" }
      ],
      links: [
        { label: "Open the spreadsheet in your browser", url: "https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fmichaelchow38.github.io%2Fprojects%2Fpremier-league-wages-excel%2FPL_2024-25_Wages_vs_Performance.xlsx" },
        { label: "Download the Excel file", url: "projects/premier-league-wages-excel/PL_2024-25_Wages_vs_Performance.xlsx" },
        { label: "View on GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects/premier-league-wages-excel" },
        { label: "Data source: Kaggle (flynn28)", url: "https://www.kaggle.com/datasets/flynn28/2025-premier-league-stats-matches-salaries" }
      ]
    },
    {
      id: "contoso-sales-power-bi",
      title: "Contoso Sales: Who Buys What, and What Pays Off",
      year: "2026",
      status: "completed",
      labels: ["Data Analysis", "Power BI", "Data Visualization"],
      summary: "A Power BI report on a retail sales dataset that answers three questions: which product categories are most profitable, which age groups spend the most and on what, and how spending differs by gender and location.",
      image: "projects/contoso-sales-power-bi/cover.png",
      imageAlt: "Column and line chart of total profit and profit margin for each product category, online store, USD",
      facts: [
        { label: "Data", value: "Contoso retail sample: factSales plus dimProduct, dimCustomer and dimStore" },
        { label: "Tools", value: "Power BI (web), DAX" },
        { label: "Methods", value: "Star schema modeling, calculated columns, DAX measures, slicers and cross-filtering" }
      ],
      sections: [
        { heading: "Overview", text: "I built a four-page Power BI report on Contoso, a sample electronics retailer with sales in five currencies and both an online store and physical stores. Page 1 shows the data model, and each of the other three pages answers one business question. Every page has the same two slicers, Currency and Store Type, so viewers can compare like with like." },
        { heading: "The data model", text: "The four tables are laid out as a star schema.", image: { src: "projects/contoso-sales-power-bi/01-star-schema.png", caption: "factSales in the center, with dimProduct, dimStore and dimCustomer each linked one-to-many" }, points: [
          "factSales sits in the center. Each row is one order line: quantity, prices, costs and a key to the product, customer and store involved",
          "dimProduct, dimCustomer and dimStore describe the what, who and where of each sale",
          "Each relationship is one-to-many: one product, customer or store appears on many sales rows",
          "Filters flow from the dimensions into the fact table, so picking an age group or a category narrows the sales being counted",
          "Keeping every dimension one step from the fact table keeps the DAX simple and the report fast"
        ] },
        { heading: "How I built it", points: [
          "Currency: sales are recorded in five currencies (AUD, CAD, EUR, GBP, USD). Adding them together would mix dollars with euros, so I made Currency a single-select slicer that always shows one currency at a time",
          "Online vs. physical: the online store is one very large \"store\" that can drown out the physical ones. I added a Store Type column, IF(CONTAINSSTRING(Description, \"Online\"), \"Online\", \"Physical\"), and used it as a slicer",
          "Sales and profit: Total Sales = SUMX(factSales, Quantity × NetPrice). I used SUMX because each row can be several units, and NetPrice because it is the price after discounts. Total Profit = Total Sales − Total Cost, and Profit Margin = DIVIDE(Profit, Sales), which returns blank instead of an error if sales are zero",
          "Per-customer spend: Customers = DISTINCTCOUNT(CustomerKey), and Sales per Customer = Total Sales ÷ Customers. This separates groups that spend more per person from groups that are simply bigger",
          "Age groups: a calculated column using SWITCH(TRUE()) to band Age into 18–24 through 65+, plus a numeric sort column so the bands appear youngest to oldest",
          "Interactivity: clicking a category, age group or gender cross-filters the other visuals on the page, and the location chart drills down from continent to country to state"
        ] },
        { heading: "DAX expressions", text: "Every calculated column and measure in the report.", code: [
          "// Measures (factSales)\nTotal Sales        = SUMX(factSales, factSales[Quantity] * factSales[NetPrice])\nTotal Cost         = SUMX(factSales, factSales[Quantity] * factSales[UnitCost])\nTotal Profit       = [Total Sales] - [Total Cost]\nProfit Margin %    = DIVIDE([Total Profit], [Total Sales])\nCustomers          = DISTINCTCOUNT(factSales[CustomerKey])\nSales per Customer = DIVIDE([Total Sales], [Customers])\nSelected Currency  = SELECTEDVALUE(factSales[CurrencyCode], \"Pick one currency\")",
          "// Calculated column (dimStore)\nStore Type = IF(CONTAINSSTRING(dimStore[Description], \"Online\"), \"Online\", \"Physical\")",
          "// Calculated columns (dimCustomer)\nAge Group =\nSWITCH(TRUE(),\n    dimCustomer[Age] < 25, \"18–24\",\n    dimCustomer[Age] < 35, \"25–34\",\n    dimCustomer[Age] < 45, \"35–44\",\n    dimCustomer[Age] < 55, \"45–54\",\n    dimCustomer[Age] < 65, \"55–64\",\n    \"65+\")\n\nAge Group Sort =\nSWITCH(TRUE(),\n    dimCustomer[Age] < 25, 1,\n    dimCustomer[Age] < 35, 2,\n    dimCustomer[Age] < 45, 3,\n    dimCustomer[Age] < 55, 4,\n    dimCustomer[Age] < 65, 5,\n    6)\n\nGender Label = UPPER(LEFT(dimCustomer[Gender], 1)) & MID(dimCustomer[Gender], 2, 20)"
        ] },
        { heading: "Question 1: What are the most profitable product categories?", text: "A column chart shows total profit by category, with profit margin as a line on a second axis, so the page shows both which categories earn the most and which earn most efficiently. A second chart ranks the top 10 subcategories. Figures below are USD.", image: { src: "projects/contoso-sales-power-bi/03-profit-by-category-online.png", caption: "Profit and margin by category, online store (USD). The physical-store view is in the gallery." }, points: [
          "Computers is the most profitable category in both channels: $0.40M of the online store's $1.13M profit, and $0.43M of the physical stores' $1.02M",
          "Desktops is the top subcategory in both channels ($173K online, $159K physical)",
          "The highest margins belong to smaller categories. Music, Movies and Audio Books keeps about 59 cents of every dollar, versus 55–57 for Computers, but earns only $0.07–0.08M",
          "Games and Toys is last on both measures: about $0.01M profit at roughly a 52% margin",
          "The channels rank categories differently. Home Appliances is second online ($0.19M) but fourth in physical stores ($0.13M), and Projectors & Screens is the second-best subcategory in stores but fourth online",
          "Takeaway: Computers drive profit through volume, while media and TV products are the most efficient sellers"
        ] },
        { heading: "Question 2: Which age groups spend the most, and what do they buy?", text: "The first chart shows total sales by age group as columns and sales per customer as a line. The heatmap shows, for each category, how its sales split across age groups. Each row adds up to 100%, so the useful comparison is a cell against the Total row.", image: [ { src: "projects/contoso-sales-power-bi/07-age-spend-online.png", caption: "Total and per-customer spend by age group, online store (USD)" }, { src: "projects/contoso-sales-power-bi/09-age-category-heatmap-online.png", caption: "Share of each category's sales by age group, online store (USD)" } ], points: [
          "Customers 65 and older spend the most in total: 28.5% of online sales and 33.2% of physical sales. Part of this is that 65+ is the widest band and holds the most customers",
          "Per customer, the picture changes. Online, 35–44-year-olds spend the most per person ($2,944) while 65+ spend only $2,089. Their lead comes from having more customers, not bigger baskets",
          "In physical stores, 18–24-year-olds have the lowest total ($0.17M) but the highest spend per customer ($2,635): few customers, but large purchases",
          "65+ over-index on TV and Video: 37.8% of online TV sales versus 28.5% of all online sales",
          "35–44-year-olds over-index on Home Appliances: 27.0% online and 28.2% in stores, against 21.6% and 16.3% overall",
          "Audio sells to middle age online: 45–64-year-olds buy 49% of online Audio but only 31% of all online sales",
          "Takeaway: target older customers on reach, but 35–44 online shoppers and young in-store shoppers are the most valuable per person"
        ] },
        { heading: "Question 3: Which genders spend the most, and where do they live?", text: "A donut shows each gender's share of sales, a column chart compares average spend per customer, and a map plus a drill-down bar chart show where customers live. Location comes from the customer's home address, not the store, so an online order from Colorado counts as Colorado. Because customers pay in their home currency, the Currency slicer also narrows the geography: USD shows US states and EUR shows European countries. The gallery shows all four drill-down views.", image: { src: "projects/contoso-sales-power-bi/12-gender-colorado-physical.png", caption: "Gender and location page drilled into Colorado, physical stores (USD)" }, points: [
          "Colorado (USD): men account for 61% of physical-store sales and 57% of online sales. Per customer, though, the genders are close in stores ($2,749 vs. $2,688), and women spend more online ($1,494 vs. $1,379). Men lead because there are more male customers, not because each spends more",
          "Berlin (EUR): the result flips by channel. Men make 82% of online sales, while women make 78% of physical-store sales and spend more per person ($6.8K vs. $5.7K)",
          "Takeaway: gender gaps here come mostly from how many customers of each gender shop in a channel, not from bigger baskets",
          "Caution: a single city or state has only a handful of customers, so one large order can swing the split. These are examples of drilling into a market, not general conclusions"
        ] },
        { heading: "What I learned", points: [
          "Totals can mislead. Comparing total sales with sales per customer changed the answer for both age and gender",
          "Data-quality choices come first. Deciding how to handle currencies and the online store shaped every chart after it",
          "A clean star schema makes the DAX short and readable, because each measure only needs to work on one fact table"
        ] },
        { heading: "Limitations", points: [
          "Amounts stay in their original currency, so EUR and USD figures can't be compared directly with each other",
          "Age is a fixed column in the dataset, not recalculated from birthdays",
          "Contoso is a sample dataset built for training, so patterns may not reflect a real retailer"
        ] }
      ],
      gallery: [
        { src: "projects/contoso-sales-power-bi/01-star-schema.png", caption: "Star schema: factSales in the center, three dimension tables around it" },
        { src: "projects/contoso-sales-power-bi/02-dax-measures.png", caption: "Model view with the DAX measures and calculated columns" },
        { src: "projects/contoso-sales-power-bi/03-profit-by-category-online.png", caption: "Q1: Profit and margin by category, online store (USD)" },
        { src: "projects/contoso-sales-power-bi/04-profit-by-category-physical.png", caption: "Q1: Profit and margin by category, physical stores (USD)" },
        { src: "projects/contoso-sales-power-bi/05-top-subcategories-online.png", caption: "Q1: Top 10 subcategories by profit, online (USD)" },
        { src: "projects/contoso-sales-power-bi/06-top-subcategories-physical.png", caption: "Q1: Top 10 subcategories by profit, physical stores (USD)" },
        { src: "projects/contoso-sales-power-bi/07-age-spend-online.png", caption: "Q2: Total and per-customer spend by age group, online (USD)" },
        { src: "projects/contoso-sales-power-bi/08-age-spend-physical.png", caption: "Q2: Total and per-customer spend by age group, physical stores (USD)" },
        { src: "projects/contoso-sales-power-bi/09-age-category-heatmap-online.png", caption: "Q2: Share of each category's sales by age group, online (USD)" },
        { src: "projects/contoso-sales-power-bi/10-age-category-heatmap-physical.png", caption: "Q2: Share of each category's sales by age group, physical stores (USD)" },
        { src: "projects/contoso-sales-power-bi/11-gender-colorado-online.png", caption: "Q3: Gender and location, Colorado, online (USD)" },
        { src: "projects/contoso-sales-power-bi/12-gender-colorado-physical.png", caption: "Q3: Gender and location, Colorado, physical stores (USD)" },
        { src: "projects/contoso-sales-power-bi/13-gender-berlin-online.png", caption: "Q3: Gender and location, Berlin, online (EUR)" },
        { src: "projects/contoso-sales-power-bi/14-gender-berlin-physical.png", caption: "Q3: Gender and location, Berlin, physical stores (EUR)" }
      ],
      links: [
        { label: "View screenshots and DAX on GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects/contoso-sales-power-bi" }
      ]
    },
    {
      id: "cod-kd-sql",
      title: "K/D vs. Winning in Pro Call of Duty",
      year: "2026",
      status: "completed",
      labels: ["Data Analysis", "SQL", "Esports"],
      summary: "Do players with a high kill/death ratio actually win more, or do other stats matter more?",
      image: "assets/images/cwl-stat-correlations.png",
      imageAlt: "Bar charts showing how strongly each stat correlates with win rate in Control, Hardpoint, and Search & Destroy",
      facts: [
        { label: "Data", value: "22,301 player-map box scores, 2019 CWL season (Black Ops 4), from Jpkrez's cwl-stats archive" },
        { label: "Tools", value: "Python, pandas, SQLite, Matplotlib" },
        { label: "Methods", value: "SQL queries, data-quality checks, correlation analysis" }
      ],
      sections: [
        { heading: "Overview", text: "In professional Call of Duty, kill/death ratio (K/D) is the stat everyone looks at first. I used a season of Call of Duty World League box scores to test whether high-K/D players actually win more, or whether other stats tell you more about who wins in each game mode." },
        { heading: "Checking the data first", text: "Before answering anything, I ran data-quality checks in SQL to see what the data could support:", points: [
          "The Vegas event was missing assists and hill-time stats entirely, so I excluded it from the analysis",
          "The accuracy column was 0% for 19,105 of 19,110 rows, so it couldn't be used",
          "The original K/D column contained spreadsheet errors (#DIV/0!), so I recalculated K/D from kills and deaths",
          "Map IDs weren't unique on their own, so I built a combined key from the event, series, and map"
        ] },
        { heading: "Approach", points: [
          "Loaded the raw CSV into a SQLite database and cleaned the column names",
          "Compared the two teams on every map to see how often the higher-K/D team won",
          "Built one row per player per mode, using per-10-minute and per-round rates so longer maps don't skew the results, and only players with at least 20 maps",
          "Measured how strongly each stat correlates with win rate in Hardpoint, Control, and Search & Destroy"
        ] },
        { heading: "Example SQL queries", text: "Two example screenshots of the SQL I wrote for this project.", image: [
          { src: "projects/cod-kd-sql-analysis/sql-example-data-quality-check.png", caption: "Example SQL query: a data-quality check showing which events have assists, duration and hill-time stats. Vegas has no assists or hill time, so it was excluded" },
          { src: "projects/cod-kd-sql-analysis/sql-example-player-stats-by-mode.png", caption: "Example SQL query: one row per player per mode, with per-10-minute and per-round rates, for players with at least 20 maps" }
        ] },
        { heading: "What I found", points: [
          "The team with the higher K/D won about 91% of maps in every mode, but that's partly because the winning team controls the fights and racks up kills",
          "At the player level, K/D was never the stat most closely tied to winning",
          "In Control, captures per round (0.53) beat K/D (0.43)",
          "In Hardpoint, damage per 10 minutes (0.47) beat K/D (0.35)",
          "In Search & Destroy, how often a player survived the round (0.46) beat K/D (0.30)",
          "Some top-K/D players had average win rates: one Hardpoint player ranked 4th in K/D (1.17) but won only 45.9% of maps"
        ] },
        { heading: "Conclusion", text: "Players with a high K/D do tend to win more, but K/D was never the stat most closely tied to winning in any mode. What mattered most depended on the mode: capturing zones in Control, dealing damage in Hardpoint, and staying alive in Search & Destroy. Stats like captures, damage, and survival deserve as much attention as K/D." },
        { heading: "Limitations", points: [
          "Correlation isn't causation: winning teams get more kills, not only the other way around",
          "A player's win rate depends on their teammates, and several players changed teams mid-season",
          "One season of one game, pro players only, and the correlations are moderate (0.30 to 0.53)"
        ] },
        { heading: "Data source", text: "The data comes from Jpkrez's cwl-stats repository on GitHub, a public archive of CWL player stats he collected while working for MLG from 2016 to 2019. Thanks to Jpkrez for sharing it." }
      ],
      gallery: [],
      links: [
        { label: "View code on GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects/cod-kd-sql-analysis" },
        { label: "Data source: jpkrez/cwl-stats", url: "https://github.com/jpkrez/cwl-stats" }
      ]
    },
    {
      id: "man-city-2020-21",
      title: "What Made Man City Champions?",
      year: "2025",
      status: "completed",
      labels: ["Data Analysis", "Python", "Data Visualization"],
      summary: "Why Manchester City won the 2020–21 Premier League: circumstance, stats, or star players?",
      image: "assets/images/epl-goals-by-team.png",
      imageAlt: "Bar chart of total goals scored by each Premier League team in 2020–21",
      facts: [
        { label: "Type", value: "Class final project" },
        { label: "Data", value: "Match results CSV, player stats CSV, Wikipedia season page" },
        { label: "Tools", value: "Python, pandas, NumPy, Matplotlib, Beautiful Soup" }
      ],
      sections: [
        { heading: "Overview", text: "Manchester City won the 2020–21 English Premier League. I set out to find out why: did they win on circumstance, by scoring the most and conceding the least, or because they had the best players?" },
        { heading: "Approach", points: [
          "Rebuilt the full league table from every match result using pandas and NumPy, combining home and away games",
          "Charted total goals by team, then Man City's individual goal scorers",
          "Compared Man City's best player in each stat category to the best player in the whole league",
          "Parsed the season's Wikipedia page with Beautiful Soup to pull the clean sheets and awards tables",
          "Built pie charts of which clubs won the season awards and PFA Team of the Year spots"
        ] },
        { heading: "What I found", points: [
          "Man City had the best attack and the best defense: 83 goals scored and only 32 conceded, the most and fewest in the league, finishing on 86 points",
          "No Man City player led the league in any single stat. Harry Kane led in both goals (23) and assists (14), while City's top scorer, İlkay Gündoğan, had 13",
          "Their goals came from across the squad rather than one star, which protects a team against injuries",
          "Their goalkeeper Ederson kept the most clean sheets in the league (19)",
          "City players and staff won 6 of the 8 major season awards and 6 of the 11 PFA Team of the Year spots"
        ] },
        { heading: "What I learned", text: "I got much more comfortable building charts in Matplotlib on my own, rather than copying examples." }
      ],
      gallery: [
        { src: "assets/images/epl-man-city-scorers.png", caption: "Man City's individual goal scorers" },
        { src: "assets/images/epl-awards-by-club.png", caption: "Season awards by club" },
        { src: "assets/images/epl-pfa-team-by-club.png", caption: "PFA Team of the Year spots by club" }
      ],
      links: [{ label: "View code on GitHub", url: "https://github.com/michaelchow38/michaelchow38.github.io/tree/main/projects/man-city-2020-21-analysis" }]
    },
    {
      title: "Al-Adala Lab Research",
      year: "2026",
      status: "in-progress",
      labels: ["Research"],
      summary: "Research on technology and marginalized communities, including caste and data workers in India, plus my own interview study on how esports competitive structures form.",
      image: "",
      facts: [
        { label: "Role", value: "Undergraduate Researcher & Research Assistant" },
        { label: "Lab", value: "Al-Adala Lab, CU Boulder" },
        { label: "PI", value: "Dr. Bryan Semaan" },
        { label: "Supervisor", value: "Divyanshu Kumar Singh, PhD Candidate" }
      ],
      sections: [
        { heading: "Overview", text: "The Al-Adala Lab is a social computing and HCI lab at CU Boulder that studies how technology shapes the lives of marginalized communities. I joined as an Undergraduate Researcher in Fall 2026, working with Dr. Bryan Semaan, the lab's PI, and PhD candidate Divyanshu Kumar Singh, my supervisor." },
        { heading: "What I'm doing", points: [
          "Leading an independent interview study on how esports stakeholders (players, team managers, creators, and league staff) explain why competitive structures like franchised leagues and open circuits form and change",
          "Designed the study's interview questions, a recruitment plan across 8 stakeholder groups, and a plan for analyzing and comparing responses by role",
          "Supporting my supervisor's research on caste and data workers in India: helping design interview questions and protocols, coding and labeling qualitative data, and identifying insights",
          "Completed CITI human subjects training to take part in IRB-governed social-behavioral research"
        ] }
      ],
      gallery: [],
      links: []
    },
    {
      title: "Accessibility Heat Maps: ECCR and Leeds",
      year: "2026",
      status: "completed",
      labels: ["Accessibility", "Research", "Data Visualization"],
      summary: "A team evaluation of two CU Boulder buildings, scoring every part of every floor for accessibility and mapping the results as heat maps.",
      image: "projects/accessibility-eval/accessibility-heatmap.jpg",
      imageAlt: "Heat map of the Engineering Center's first floor, with each grid cell scored from 0 to 5 for accessibility",
      presentation: { file: "projects/accessibility-eval/Accessibility%20Eval.pdf", title: "Our presentation" },
      facts: [
        { label: "Type", value: "Team project, INFO 4871" },
        { label: "Team", value: "Alex Gertzen, Mason Mutz, Michael Chow, Owen Lowery, Nick Carpico" },
        { label: "Methods", value: "Student survey, floor-by-floor site evaluations, scoring rubric" },
        { label: "Tools", value: "Python, NumPy, Matplotlib" }
      ],
      sections: [
        { heading: "Overview", text: "Our team set out to build a \"from students, for students\" picture of how accessible CU Boulder's buildings are, so students with disabilities can understand a building's layout before they arrive. We focused on two buildings: the Engineering Center (ECCR) and the Leeds School of Business (Koelbel Building)." },
        { heading: "What students told us", points: [
          "Almost 1 in 5 campus buildings have areas that make getting in or out difficult for students with disabilities",
          "Almost 1 in 3 students found at least one floor in every building with little to no accessibility support",
          "Feedback on the Engineering Center was mixed: students called its signage confusing and said its many sharp corners cause traffic problems"
        ] },
        { heading: "How we scored each floor", text: "We divided every floor into a 10×10 grid and scored each cell from 0 (inaccessible or blocked) to 5 (highly accessible):", points: [
          "Route access (0 to +2): path width and obstructions for mobility devices",
          "Entry and doors (−1 to +1): level transitions, and automatic versus heavy or narrow manual doors",
          "Space and usability (−1 to +1): turning room and how usable desks, labs, and restrooms are",
          "Stair-only access or an inaccessible entrance automatically scores 0",
          "Criteria adjust for hallways, entryways, and classrooms or labs"
        ] },
        { heading: "What we found", points: [
          "Leeds scored much higher overall: 4.63 out of 5, compared with 3.5 for the Engineering Center",
          "The Engineering Center varied the most by floor, from 2.9 in Basement 2 to 4.0 on Floor 1",
          "Engineering Center issues: an inconsistent layout, hard-to-find alternatives to stairs, signage that doesn't work for people with visual impairments, and accessible restrooms on only floors 1 and 2",
          "Leeds strengths: elevators reach every floor, and ramps sit near the smaller staircases",
          "Leeds issues: large staircases with no signs pointing to alternatives, and heavy classroom doors that open only by the handle"
        ] },
        { heading: "Recommendations", points: [
          "Engineering Center: signage that works for people with visual impairments, such as braille, plus recommended routes. Many of its issues are built into the building's design",
          "Leeds: prop classroom doors open between classes, and add signs pointing to elevators and ramps"
        ] },
        { heading: "Limitations", points: [
          "Scores are based on student observations, not professional ADA compliance audits",
          "A 10×10 grid can average out small physical details within a single cell",
          "Only two buildings were studied, so other campus buildings may have different challenges",
          "Non-essential areas, like exterior landscaping, were left out to focus on high-traffic student spaces"
        ] }
      ],
      gallery: [],
      links: []
    },
    {
      title: "Chipotle Field Study",
      year: "2025",
      status: "completed",
      labels: ["Research", "Design"],
      summary: "A field study of the Chipotle on University Hill, looking at how customers, staff, layout, and technology work together as one information system.",
      image: "projects/chipotle-field-study/chipotle-map.jpg",
      imageAlt: "Hand-drawn floor map of the Chipotle, showing the kitchen, burrito bar, cashier, mobile order area, seating, and doors",
      presentation: { file: "projects/chipotle-field-study/Chipotle%20Analysis.pdf", title: "My presentation" },
      facts: [
        { label: "Type", value: "Individual project, INFO 2131" },
        { label: "Framework", value: "Socially distributed cognition" },
        { label: "Methods", value: "In-person observation, photos, hand-drawn map" },
        { label: "Field study", value: "February 10, 2025, Chipotle on University Hill, Boulder" }
      ],
      sections: [
        { heading: "Overview", text: "I studied a Chipotle near campus as an information system. I went in as a regular customer, then shifted into a researcher's mindset to watch how employees and customers work together to turn an order into a meal: who does what, where everything is placed, and how information gets passed along the way." },
        { heading: "How I observed", text: "I visited at 1:30 p.m., just after the lunch rush.", points: [
          "With fewer customers, I had a clear view of the whole space and could watch staff start preparing for dinner service",
          "The tradeoff was fewer orders to watch, and some employees were prepping or on break instead of at their usual stations",
          "I took photos at each step without disturbing anyone, drew a map of the layout, and noted key features",
          "I asked employees for an interview, but they declined, so I respected that and relied on observation"
        ] },
        { heading: "Who does what", points: [
          "Customers line up and tell the burrito bar cooks what they want, prompted by the overhead menu and the food in front of them",
          "Burrito bar cooks each run one station: tortilla, rice, and beans; then meats and salsas; then veggies and cheese. Several orders move down the line at once",
          "Cooks in the back keep the bar stocked, and a separate mobile order bar, with its own monitor and label maker, handles app orders so they don't back up the main line",
          "The cashier prices each order and takes payment, with bottled drinks placed right before the register",
          "Delivery and app orders go on dedicated shelves or out a mobile pickup window"
        ] },
        { heading: "How information moves", text: "Most of the coordination between staff is nonverbal:", points: [
          "Cooks write a code on the foil with a marker (S for steak, G for guacamole, C for chicken) and add colored labels for extras like double meat, so the cashier knows what to charge without asking",
          "The conversation between customer and cook is the most important exchange: it's where the whole order gets built",
          "Cooks at the bar and cooks in the back talk constantly about what needs refilling and what to start cooking next",
          "For an in-person order, the information flows in one direction: line up, tell the first cook, continue down the line, the cashier reads the code and enters it, then pay and get a receipt"
        ] },
        { heading: "Space and time", text: "The restaurant runs almost like a manufacturing line. The layout was designed around that flow rather than retrofitted: seating funnels customers into a single-file line, and staff are arranged in the order a burrito is built. Speed is the goal at every step. While I was there, a large order came through and the line finished it item by item remarkably quickly." },
        { heading: "Recommendations", points: [
          "Give the line more room. Right now it weaves between people eating and sometimes stretches out the door. Removing the large back table would create space, and the seating area is rarely full",
          "Add prices to the bottled drinks. There's no pricing shown, so customers can't make an informed choice, and it could prevent returns at the register"
        ] }
      ],
      gallery: [],
      links: []
    }
  ]
};
