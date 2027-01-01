// Scoreboard settings. Week 16 points are Yahoo's final numbers.
// Week 17 lineups and points come from Yahoo through yahoo.json on the data branch; "lineup" is only a placeholder until it loads.
// Team and league logos are shown from where Yahoo hosts them.
window.SCOREBOARD = {
  "league": "Don't Be Last Guillotine!",
  "leagueLogo": "https://yahoofantasysports-res.cloudinary.com/image/upload/t_s192sq/fantasy-logos/0b22b386764c5544190a0494b350aef9fd68103c4b7d61c900504f3740c7059e.jpg",
  "season": 2026,
  "weeks": [
    16,
    17
  ],
  "scoringLabel": "Full PPR",
  "prizes": [
    200,
    100,
    60
  ],
  "yahooRepo": "robertstewart13/guillotine-scoreboard",
  "teams": [
    {
      "key": "M",
      "logo": "https://yahoofantasysports-res.cloudinary.com/image/upload/t_s192sq/fantasy-logos/20b0850c4158402b9e475606f78cc694ce620fdcc5417aee6053d66818e69120.jpg",
      "name": "Slaughter Me Boys",
      "manager": "Matt",
      "lineup": [
        { "slot": "QB", "id": "4984", "name": "Josh Allen", "pos": "QB", "nfl": "BUF" },
        { "slot": "RB", "id": "4034", "name": "Christian McCaffrey", "pos": "RB", "nfl": "SF" },
        { "slot": "RB", "id": "6790", "name": "D'Andre Swift", "pos": "RB", "nfl": "CHI" },
        { "slot": "WR", "id": "8144", "name": "Chris Olave", "pos": "WR", "nfl": "NO" },
        { "slot": "WR", "id": "11620", "name": "Rome Odunze", "pos": "WR", "nfl": "CHI" },
        { "slot": "WR", "id": "6801", "name": "Tee Higgins", "pos": "WR", "nfl": "CIN" },
        { "slot": "TE", "id": "5844", "name": "T.J. Hockenson", "pos": "TE", "nfl": "MIN" },
        { "slot": "W/R/T", "id": "11632", "name": "Malik Nabers", "pos": "WR", "nfl": "NYG" },
        { "slot": "W/R/T", "id": "8137", "name": "George Pickens", "pos": "WR", "nfl": "DAL" },
        { "slot": "DEF", "id": "NO", "name": "New Orleans Saints", "pos": "DEF", "nfl": "NO" }
      ],
      "byWeek": {
        "16": {
          "lineup": [
            { "slot": "QB", "id": "4984", "name": "Josh Allen", "pos": "QB", "nfl": "BUF", "pts": 26.14 },
            { "slot": "RB", "id": "4034", "name": "Christian McCaffrey", "pos": "RB", "nfl": "SF", "pts": 9.7 },
            { "slot": "RB", "id": "6790", "name": "D'Andre Swift", "pos": "RB", "nfl": "CHI", "pts": 22 },
            { "slot": "WR", "id": "8144", "name": "Chris Olave", "pos": "WR", "nfl": "NO", "pts": 16.9 },
            { "slot": "WR", "id": "11620", "name": "Rome Odunze", "pos": "WR", "nfl": "CHI", "pts": 9.6 },
            { "slot": "WR", "id": "6801", "name": "Tee Higgins", "pos": "WR", "nfl": "CIN", "pts": 7.3 },
            { "slot": "TE", "id": "5844", "name": "T.J. Hockenson", "pos": "TE", "nfl": "MIN", "pts": 9.4 },
            { "slot": "W/R/T", "id": "11632", "name": "Malik Nabers", "pos": "WR", "nfl": "NYG", "pts": 6.6 },
            { "slot": "W/R/T", "id": "8137", "name": "George Pickens", "pos": "WR", "nfl": "DAL", "pts": 31.3 },
            { "slot": "DEF", "id": "NO", "name": "New Orleans Saints", "pos": "DEF", "nfl": "NO", "pts": 11 }
          ]
        }
      }
    },
    {
      "key": "S",
      "logo": "https://yahoofantasysports-res.cloudinary.com/image/upload/t_s192sq/fantasy-logos/059ec2ac405e352d00c6310b259894dc57915887a8223a771bc61b4f583d497d.png",
      "name": "Not a Sneaky Snek",
      "manager": "Brandon",
      "byWeek": {
        "16": {
          "lineup": [
            { "slot": "QB", "id": "3294", "name": "Dak Prescott", "pos": "QB", "nfl": "DAL", "pts": 21.88 },
            { "slot": "RB", "id": "8138", "name": "James Cook III", "pos": "RB", "nfl": "BUF", "pts": 13.6 },
            { "slot": "RB", "id": "8151", "name": "Kenneth Walker III", "pos": "RB", "nfl": "KC", "pts": 17.1 },
            { "slot": "WR", "id": "7564", "name": "Ja'Marr Chase", "pos": "WR", "nfl": "CIN", "pts": 14 },
            { "slot": "WR", "id": "12501", "name": "Matthew Golden", "pos": "WR", "nfl": "GB", "pts": 16.5 },
            { "slot": "WR", "id": "6794", "name": "Justin Jefferson", "pos": "WR", "nfl": "MIN", "pts": 11.9 },
            { "slot": "TE", "id": "11604", "name": "Brock Bowers", "pos": "TE", "nfl": "LV", "pts": 19 },
            { "slot": "W/R/T", "id": "12490", "name": "Bhayshul Tuten", "pos": "RB", "nfl": "JAX", "pts": 11.5 },
            { "slot": "W/R/T", "id": "9221", "name": "Jahmyr Gibbs", "pos": "RB", "nfl": "DET", "pts": 24.4 },
            { "slot": "DEF", "id": "MIN", "name": "Minnesota Vikings", "pos": "DEF", "nfl": "MIN", "pts": 7 }
          ]
        }
      },
      "lineup": [
        { "slot": "QB", "id": "3294", "name": "Dak Prescott", "pos": "QB", "nfl": "DAL" },
        { "slot": "RB", "id": "8151", "name": "Kenneth Walker III", "pos": "RB", "nfl": "KC" },
        { "slot": "RB", "id": "8138", "name": "James Cook III", "pos": "RB", "nfl": "BUF" },
        { "slot": "WR", "id": "7564", "name": "Ja'Marr Chase", "pos": "WR", "nfl": "CIN" },
        { "slot": "WR", "id": "6794", "name": "Justin Jefferson", "pos": "WR", "nfl": "MIN" },
        { "slot": "WR", "id": "9997", "name": "Zay Flowers", "pos": "WR", "nfl": "BAL" },
        { "slot": "TE", "id": "11604", "name": "Brock Bowers", "pos": "TE", "nfl": "LV" },
        { "slot": "W/R/T", "id": "9221", "name": "Jahmyr Gibbs", "pos": "RB", "nfl": "DET" },
        { "slot": "W/R/T", "id": "12492", "name": "Pat Bryant", "pos": "WR", "nfl": "DEN" },
        { "slot": "DEF", "id": "KC", "name": "Kansas City Chiefs", "pos": "DEF", "nfl": "KC" }
      ]
    },
    {
      "key": "W",
      "logo": "https://yahoofantasysports-res.cloudinary.com/image/upload/t_s192sq/fantasy-logos/4c7a90d197413d9f4d69f92fcc36a55be0a2ae273845dc842ab12cafc9c122b2.jpg",
      "name": "We’ll See What Happens",
      "manager": "Greg",
      "byWeek": {
        "16": {
          "lineup": [
            { "slot": "QB", "id": "6770", "name": "Joe Burrow", "pos": "QB", "nfl": "CIN", "pts": 21.48 },
            { "slot": "RB", "id": "5967", "name": "Tony Pollard", "pos": "RB", "nfl": "TEN", "pts": 20.5 },
            { "slot": "RB", "id": "7594", "name": "Chuba Hubbard", "pos": "RB", "nfl": "CAR", "pts": 17.7 },
            { "slot": "WR", "id": "9488", "name": "Jaxon Smith-Njigba", "pos": "WR", "nfl": "SEA", "pts": 27.2 },
            { "slot": "WR", "id": "6786", "name": "CeeDee Lamb", "pos": "WR", "nfl": "DAL", "pts": 11.2 },
            { "slot": "WR", "id": "8167", "name": "Christian Watson", "pos": "WR", "nfl": "GB", "pts": 10.06 },
            { "slot": "TE", "id": "8130", "name": "Trey McBride", "pos": "TE", "nfl": "ARI", "pts": 4.2 },
            { "slot": "W/R/T", "id": "7547", "name": "Amon-Ra St. Brown", "pos": "WR", "nfl": "DET", "pts": 15.4 },
            { "slot": "W/R/T", "id": "12527", "name": "Ashton Jeanty", "pos": "RB", "nfl": "LV", "pts": 25.7 },
            { "slot": "DEF", "id": "LAR", "name": "Los Angeles Rams", "pos": "DEF", "nfl": "LAR", "pts": 2 }
          ]
        }
      },
      "lineup": [
        { "slot": "QB", "id": "6770", "name": "Joe Burrow", "pos": "QB", "nfl": "CIN" },
        { "slot": "RB", "id": "5967", "name": "Tony Pollard", "pos": "RB", "nfl": "TEN" },
        { "slot": "RB", "id": "7594", "name": "Chuba Hubbard", "pos": "RB", "nfl": "CAR" },
        { "slot": "WR", "id": "9488", "name": "Jaxon Smith-Njigba", "pos": "WR", "nfl": "SEA" },
        { "slot": "WR", "id": "8167", "name": "Christian Watson", "pos": "WR", "nfl": "GB" },
        { "slot": "WR", "id": "7547", "name": "Amon-Ra St. Brown", "pos": "WR", "nfl": "DET" },
        { "slot": "TE", "id": "8130", "name": "Trey McBride", "pos": "TE", "nfl": "ARI" },
        { "slot": "W/R/T", "id": "12527", "name": "Ashton Jeanty", "pos": "RB", "nfl": "LV" },
        { "slot": "W/R/T", "id": "9509", "name": "Bijan Robinson", "pos": "RB", "nfl": "ATL" },
        { "slot": "DEF", "id": "LAR", "name": "Los Angeles Rams", "pos": "DEF", "nfl": "LAR" }
      ]
    }
  ]
};
