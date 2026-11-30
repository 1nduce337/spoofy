/* ==========================================================================
   HARD TIMES, 1873–1877 — STORY CONTENT
   --------------------------------------------------------------------------
   All text and choices live here. Edit freely; engine.js reads this file.

   SCENE FIELDS
     chapter   1–5 (drives the progress bar)     when   "September 1873"
     place     "Pittsburgh, Pennsylvania"        title  scene heading
     img       file name inside images/          caption  shown under the picture
     text      array of short paragraphs. *italic*  **bold**
     fact      optional "Real history" note (1–2 sentences)
     enter     optional function(state) run on arrival; may change state and
               return a message to show
     choices   [{ text, to, effects, needs, outcome, random }]
       effects  { money: -5, health: -10 }   change resources
       needs    { money: 6 }                 choice is greyed out unless met
       outcome  text shown at the top of the next scene
       random   [{ chance: 0.6, to, effects, outcome }, ...]  (chances add to 1)
     end       true for an ending scene (shows "The Big Picture" button)
   ========================================================================== */

window.STORY = {
  title: "Hard Times",
  years: "1873–1877",
  subtitle: "The Panic of 1873 and the end of Reconstruction",
  cover: "panic-1873.jpg",   // background picture on the title screen
  intro: "Two people. Two very different Americas. Live through the Panic of 1873 and the years that followed as a railroad worker in the North or a freedman in the South, and see how hard times in one helped end Reconstruction in the other.",
  disclaimer: "Will and Henry are fictional. The events around them are real.",

  characters: {
    /* ------------------------------------------------------------------ */
    worker: {
      name: "Will Doyle",
      role: "Railroad brakeman · Pittsburgh, Pennsylvania",
      blurb: "Irish-born, 31, with a wife and two children. Steady work on the railroad, until September 1873.",
      portrait: "worker-portrait.jpg",
      start: "w-start",
      collapse: "w-collapse",
      theme: "worker",
      resources: { money: 40, health: 100 }
    },
    /* ------------------------------------------------------------------ */
    freedman: {
      name: "Henry Lewis",
      role: "Farmer · Grant Parish, Louisiana",
      blurb: "Born enslaved, 35, farming rented land with his wife and three children. He has voted in every election since 1868.",
      portrait: "freedman-portrait.jpg",
      start: "f-start",
      collapse: "f-collapse",
      theme: "freedman",
      resources: { money: 30, health: 100 }
    }
  },

  scenes: {

    /* ==================================================================
       WILL DOYLE — THE NORTHERN WORKER
       ================================================================== */

    "w-start": {
      chapter: 1, when: "September 1873", place: "Pittsburgh, Pennsylvania",
      title: "The Bank Has Failed",
      img: "panic-1873.jpg", caption: "“The Panic: Run on the Fourth National Bank,” Frank Leslie’s Illustrated Newspaper, 1873",
      text: [
        "The telegraph brings shocking news: **Jay Cooke & Company**, the most famous bank in America, has collapsed after pouring money into a new railroad.",
        "Banks everywhere are closing their doors. Your family’s savings, $40, sit in a Pittsburgh savings bank."
      ],
      fact: "Jay Cooke & Co. failed on September 18, 1873. The panic spread, banks failed across the country, and unemployment rose sharply.",
      choices: [
        { text: "Rush to the bank and pull your money out",
          random: [
            { chance: 0.6, to: "w-layoff", outcome: "You wait in line for four hours, and you get your money out." },
            { chance: 0.4, to: "w-layoff", effects: { money: -25 }, outcome: "The bank shuts its doors an hour before you reach the window. Most of your savings are gone." }
          ] },
        { text: "Trust the bank and go to work",
          random: [
            { chance: 0.5, to: "w-layoff", outcome: "Your bank survives the panic. Many others don’t." },
            { chance: 0.5, to: "w-layoff", effects: { money: -25 }, outcome: "A week later, your bank fails. Most of your savings are gone." }
          ] }
      ]
    },

    "w-layoff": {
      chapter: 1, when: "Winter 1873–74", place: "Pittsburgh, Pennsylvania",
      title: "No More Building",
      img: "rail-yard.jpg", caption: "A railroad yard in the 1870s",
      text: [
        "With no money to borrow, the railroads stop building new lines. Mills slow down or close.",
        "Your foreman calls the men together: some will be let go, and everyone else takes a pay cut."
      ],
      choices: [
        { text: "Take the pay cut and keep your job", to: "w-1874", effects: { money: -5 },
          outcome: "You keep your job, but your pay shrinks and the family eats less." },
        { text: "Go to New York City to look for work", to: "w-tompkins", effects: { money: -8 },
          outcome: "You spend $8 on the train fare east." },
        { text: "Ride the freight cars west, looking for any work at all", to: "w-tramp", effects: { health: -10 } }
      ]
    },

    "w-tompkins": {
      chapter: 2, when: "January 13, 1874", place: "New York City",
      title: "Tompkins Square",
      img: "tompkins-square.jpg", caption: "Mounted police drive the crowd from Tompkins Square, Frank Leslie’s Illustrated Newspaper, 1874",
      text: [
        "There is no work in New York either. Thousands of jobless men and women gather in **Tompkins Square** to ask the city for public work.",
        "Without warning, mounted police charge the crowd, swinging clubs."
      ],
      choices: [
        { text: "Run",
          random: [
            { chance: 0.6, to: "w-1874", effects: { health: -5 }, outcome: "You get away with bruises." },
            { chance: 0.4, to: "w-1874", effects: { health: -25 }, outcome: "A club catches you across the shoulder before you escape." }
          ] },
        { text: "Help a woman who has fallen", to: "w-1874", effects: { health: -20 },
          outcome: "You pull her up and take a blow meant for her." }
      ],
      fact: "Many newspapers blamed the crowd, calling them “communists,” rather than the police. No public relief came."
    },

    "w-tramp": {
      chapter: 2, when: "1874", place: "On the rails",
      title: "Tramping",
      img: "tramp.jpg", caption: "A “tramp” on the road, 1870s",
      text: [
        "You ride freight cars from town to town. Everywhere it’s the same: *no help wanted*.",
        "Newspapers call jobless travelers like you “tramps,” and some towns arrest them on sight."
      ],
      choices: [
        { text: "Chop wood and haul coal for meals", to: "w-1874", effects: { money: 3, health: -10 },
          outcome: "You earn a few dollars and head home before winter." },
        { text: "Go home to your family", to: "w-1874" }
      ]
    },

    "w-1874": {
      chapter: 2, when: "Autumn 1874", place: "Pittsburgh, Pennsylvania",
      title: "Election Season",
      img: "union-as-it-was.jpg", caption: "Thomas Nast, “The Union as It Was,” Harper’s Weekly, 1874",
      text: [
        "In the saloon, a man reads the paper aloud. Armed **White League** men have fought the police in the streets of New Orleans and briefly seized the state government.",
        "“Not our business,” someone mutters. “We need jobs.” Democrats are blaming the Republicans for hard times and corruption."
      ],
      choices: [
        { text: "Vote Democrat and punish the party in power", to: "w-1875",
          outcome: "Across the North, voters do the same. Democrats win the House of Representatives for the first time since before the Civil War." },
        { text: "Vote Republican, the party of Lincoln and the Union", to: "w-1875",
          outcome: "You’re in the minority this year. Democrats win the House for the first time since before the Civil War." },
        { text: "Skip the election and work an extra shift", to: "w-1875", effects: { money: 2 },
          outcome: "While you work, Democrats win the House for the first time since before the Civil War." }
      ],
      fact: "With Democrats controlling the House, Congress could no longer pass new laws to protect Black Southerners."
    },

    "w-1875": {
      chapter: 3, when: "1875–1876", place: "Pittsburgh, Pennsylvania",
      title: "Hard Times Drag On",
      img: "hard-times.jpg", caption: "Unemployed workers in the 1870s",
      text: [
        "The depression won’t end until 1879. The railroad cuts wages again.",
        "The papers are full of scandal: officials in President Grant’s government have been stealing whiskey taxes. Some of the men are whispering about forming a secret union."
      ],
      choices: [
        { text: "Join the secret union",
          random: [
            { chance: 0.7, to: "w-1877", outcome: "You swear an oath to stand together. For now, the company doesn’t know." },
            { chance: 0.3, to: "w-1877", effects: { money: -10 }, outcome: "A company spy reports you, and you lose a month’s work before you’re hired back." }
          ] },
        { text: "Keep your head down", to: "w-1877" },
        { text: "Take the family to the Centennial Exhibition in Philadelphia", to: "w-1877",
          needs: { money: 6 }, effects: { money: -6, health: 10 },
          outcome: "The giant Corliss steam engine amazes your children. America celebrates 100 years of progress, while millions are still out of work." }
      ]
    },

    "w-1877": {
      chapter: 4, when: "July 1877", place: "Pittsburgh, Pennsylvania",
      title: "The Last Straw",
      img: "martinsburg-1877.jpg", caption: "“Blockade of Engines at Martinsburg, W. Va.,” Harper’s Weekly, 1877",
      text: [
        "The railroads announce another 10 percent wage cut. In Martinsburg, West Virginia, railroad workers walk off the job, and the strike spreads along the lines.",
        "In Pittsburgh, your railroad orders longer trains with no extra crew. Crowds gather on the tracks and stop the trains."
      ],
      choices: [
        { text: "Join the strikers at the rail yard", to: "w-strike" },
        { text: "Stay home and keep your family safe", to: "w-home" },
        { text: "Cross the line. The company is paying strikebreakers.", to: "w-troops", effects: { money: 8, health: -10 },
          outcome: "Strikers jeer and throw stones as you pass. The pay is good. Your neighbors won’t forget." }
      ]
    },

    "w-strike": {
      chapter: 4, when: "July 21, 1877", place: "Pittsburgh, Pennsylvania",
      title: "Fire in the Rail Yards",
      img: "pittsburgh-1877.jpg", caption: "“Destruction of the Union Depot,” Pittsburgh, Harper’s Weekly, 1877",
      text: [
        "Local militiamen won’t act against their neighbors, so the governor sends troops from Philadelphia. When the crowd won’t move, the soldiers charge with bayonets and open fire.",
        "That night, the crowd’s anger explodes. Rail cars, engines and the roundhouse go up in flames."
      ],
      choices: [
        { text: "Run for cover",
          random: [
            { chance: 0.7, to: "w-troops", effects: { health: -10 }, outcome: "You make it home, shaking." },
            { chance: 0.3, to: "w-troops", effects: { health: -40 }, outcome: "You are hurt in the crush of the crowd." }
          ] },
        { text: "Help carry the wounded", to: "w-troops", needs: { health: 40 }, effects: { health: -15 },
          outcome: "You carry two injured men to a doctor’s house." }
      ],
      fact: "As many as 20 people were killed in Pittsburgh on July 21, 1877."
    },

    "w-home": {
      chapter: 4, when: "July 21, 1877", place: "Pittsburgh, Pennsylvania",
      title: "Smoke Over the City",
      img: "pittsburgh-1877.jpg", caption: "“Destruction of the Union Depot,” Pittsburgh, Harper’s Weekly, 1877",
      text: [
        "From your window you hear gunfire, then see smoke rising over the rail yards.",
        "Soldiers from Philadelphia have fired into the crowd, and now the rail yards are burning."
      ],
      choices: [ { text: "Wait for news", to: "w-troops" } ]
    },

    "w-troops": {
      chapter: 5, when: "Late July 1877", place: "Pittsburgh, Pennsylvania",
      title: "The Army Arrives",
      img: "federal-troops-1877.jpg", caption: "Federal troops during the Great Strike, 1877",
      text: [
        "At the governors’ request, **President Rutherford B. Hayes** sends federal troops. By July 29, soldiers guard the rail yards and the trains run again.",
        "The strike is over. Many strikers are fired and blacklisted."
      ],
      choices: [ { text: "Go back to work at the lower wage", to: "w-end" } ]
    },

    "w-end": {
      chapter: 5, when: "Summer 1877", place: "Pittsburgh, Pennsylvania",
      title: "The Same Army",
      img: "federal-troops-1877.jpg", caption: "Federal troops during the Great Strike, 1877",
      text: [
        "Three months earlier, President Hayes had ordered federal troops away from the statehouses of the South, ending Reconstruction.",
        "Now the army was guarding railroads in the North. Federal power hadn’t disappeared. It had changed direction.",
        "You survived the hard times. Across the North, millions like you spent these years worrying about wages and work, not about the South."
      ],
      end: true
    },

    "w-collapse": {
      chapter: 5, when: "The hard years", place: "Pittsburgh, Pennsylvania",
      title: "Worn Down",
      img: "hard-times.jpg", caption: "Unemployed workers in the 1870s",
      text: [
        "Injury, hunger and cold catch up with you. You can’t afford a doctor, and there is no public help.",
        "Thousands of working families were broken by the depression of the 1870s."
      ],
      end: true
    },

    /* ==================================================================
       HENRY LEWIS — THE FREEDMAN
       ================================================================== */

    "f-start": {
      chapter: 1, when: "April 1873", place: "Grant Parish, Louisiana",
      title: "Two Governments",
      img: "louisiana-farm.jpg", caption: "Cotton fields in Louisiana, 1870s",
      text: [
        "Last fall’s election for governor was so disputed that Louisiana now has **two governments**, one Republican and one Democratic.",
        "In the town of Colfax, Black Republicans have gathered at the courthouse to protect the officials they voted for. Armed white men are gathering too."
      ],
      choices: [
        { text: "Join the men defending the courthouse", to: "f-colfax" },
        { text: "Stay home to protect your family", to: "f-colfax-home" }
      ]
    },

    "f-colfax": {
      chapter: 1, when: "Easter Sunday, April 13, 1873", place: "Colfax, Louisiana",
      title: "The Courthouse",
      img: "colfax-1873.jpg", caption: "“The Louisiana Murders,” Harper’s Weekly, 1873",
      text: [
        "The white force attacks with rifles and a small cannon. The courthouse is set on fire.",
        "Men who surrender are taken prisoner, and many of them are killed."
      ],
      choices: [
        { text: "Run for the woods by the river",
          random: [
            { chance: 0.6, to: "f-after-colfax", effects: { health: -20 }, outcome: "You escape through the trees and hide until dark." },
            { chance: 0.4, to: "f-after-colfax", effects: { health: -50 }, outcome: "You are shot in the leg, but you crawl to safety." }
          ] }
      ]
    },

    "f-colfax-home": {
      chapter: 1, when: "Easter Sunday, April 13, 1873", place: "Grant Parish, Louisiana",
      title: "Gunfire",
      img: "cabin-night.jpg", caption: "A Louisiana cabin, 1870s",
      text: [
        "From your cabin you hear gunfire all afternoon.",
        "That night, neighbors arrive with terrible news from Colfax."
      ],
      choices: [ { text: "Listen", to: "f-after-colfax" } ]
    },

    "f-after-colfax": {
      chapter: 1, when: "Spring 1873", place: "Grant Parish, Louisiana",
      title: "The Colfax Massacre",
      img: "colfax-1873.jpg", caption: "“The Louisiana Murders,” Harper’s Weekly, 1873",
      text: [
        "Dozens of Black men were killed at Colfax. It was the bloodiest single act of racial violence of Reconstruction. Federal officials charge some of the attackers, but few will ever be punished.",
        "Your family must decide what to do with the little money you’ve saved."
      ],
      fact: "Historians estimate that between about 60 and 150 Black men died at Colfax.",
      choices: [
        { text: "Put $20 in the Freedman’s Savings Bank in New Orleans", to: "f-panic",
          effects: { money: -20, bank: 20 },
          outcome: "The bank was set up by Congress for formerly enslaved people. Your money should be safe there." },
        { text: "Buy a mule so you can farm more land", to: "f-panic", needs: { money: 25 },
          effects: { money: -25, mule: 1 },
          outcome: "With a mule, you can work more acres next season." },
        { text: "Hide your savings at home", to: "f-panic" }
      ]
    },

    "f-panic": {
      chapter: 2, when: "Autumn 1873", place: "Grant Parish, Louisiana",
      title: "Bad News from the North",
      img: "cotton.jpg", caption: "Picking cotton in the South, 1870s",
      text: [
        "News travels down the river: a great bank in the North called Jay Cooke & Company has failed, and the whole country is sliding into a depression.",
        "Cotton prices fall. The landowner says your share of the crop is worth far less than last year."
      ],
      enter: function (s) {
        if (s.mule) { s.money += 10; return "Your mule helped you plant more cotton. You earn an extra $10 despite the low prices."; }
      },
      choices: [
        { text: "Sell your cotton now, even at the low price", to: "f-bank", effects: { money: 5 },
          outcome: "You earn $5, barely enough for winter." },
        { text: "Hold your cotton and hope prices rise",
          random: [
            { chance: 0.4, to: "f-bank", effects: { money: 10 }, outcome: "Prices rise a little in the spring. You earn $10." },
            { chance: 0.6, to: "f-bank", effects: { money: 1 }, outcome: "Prices keep falling. You earn $1." }
          ] }
      ]
    },

    "f-bank": {
      chapter: 2, when: "June 1874", place: "New Orleans, Louisiana",
      title: "The Freedman’s Bank Closes",
      img: "freedmans-bank.jpg", caption: "The Freedman’s Savings Bank",
      text: [
        "The **Freedman’s Savings Bank** has shut its doors. Its managers had made risky loans, and the panic finished it off. Frederick Douglass, its president for only a few months, could not save it.",
        "More than 60,000 depositors, nearly all of them Black, lose money they had worked years to save."
      ],
      enter: function (s) {
        if (s.bank > 0) { var lost = s.bank; s.bank = 0; return "You lose the $" + lost + " you deposited."; }
        return "You didn’t have money in the bank, but many of your neighbors did.";
      },
      choices: [ { text: "Go on", to: "f-1874" } ]
    },

    "f-1874": {
      chapter: 3, when: "Autumn 1874", place: "Grant Parish, Louisiana",
      title: "The White League",
      img: "union-as-it-was.jpg", caption: "Thomas Nast, “The Union as It Was,” Harper’s Weekly, 1874",
      text: [
        "A new armed group, the **White League**, is driving Republicans out of office. In nearby Coushatta, they forced six Republican officials to resign, then killed them.",
        "In New Orleans, White Leaguers seized the statehouse until President Grant sent troops. Election Day is coming."
      ],
      choices: [
        { text: "Go and vote with your neighbors, in a group",
          random: [
            { chance: 0.7, to: "f-1875", outcome: "Armed men watch the polls, but your group votes together and gets home safely." },
            { chance: 0.3, to: "f-1875", effects: { health: -20 }, outcome: "On the way home, riders attack your group. You get away hurt." }
          ] },
        { text: "Stay home this time", to: "f-1875",
          outcome: "Many Black voters across the South stay home out of fear." }
      ],
      fact: "In the North, voters angry about hard times gave Democrats control of the U.S. House in 1874."
    },

    "f-1875": {
      chapter: 3, when: "1875", place: "Red River, Louisiana",
      title: "A New Law",
      img: "steamboat.jpg", caption: "A Mississippi River steamboat, 1870s",
      text: [
        "Congress passes the **Civil Rights Act of 1875**, banning racial discrimination in inns, theaters and transportation.",
        "You need to take the steamboat to New Orleans. Will you test the new law?"
      ],
      choices: [
        { text: "Buy a first-class cabin ticket", to: "f-1876", needs: { money: 5 },
          outcome: "The clerk refuses to sell it to you. No federal officer is anywhere near to enforce the law." },
        { text: "Ride on the open deck as usual", to: "f-1876" }
      ],
      fact: "That fall, Mississippi’s governor begged for federal troops to stop election violence. President Grant’s administration refused, saying Northerners were tired of these yearly outbreaks in the South."
    },

    "f-1876": {
      chapter: 4, when: "1876", place: "Grant Parish, Louisiana",
      title: "The Court Decides",
      img: "vote-1876.jpg", caption: "“Of Course He Wants to Vote the Democratic Ticket,” Harper’s Weekly, 1876",
      text: [
        "In *United States v. Cruikshank*, the Supreme Court throws out the convictions of the Colfax attackers. It rules that the 14th Amendment limits what *states* do, so the federal government cannot punish private mobs this way.",
        "In the fall election, Democrats use threats and violence across Louisiana to keep Black men from voting."
      ],
      choices: [
        { text: "Vote, no matter what",
          random: [
            { chance: 0.6, to: "f-1877", outcome: "You cast your ballot for the Republican ticket." },
            { chance: 0.4, to: "f-1877", effects: { health: -20 }, outcome: "You vote, but you’re beaten on the road home." }
          ] },
        { text: "Help organize neighbors to vote together", to: "f-1877", needs: { health: 40 }, effects: { health: -10 },
          outcome: "Your group votes, but you are threatened by name for organizing it." },
        { text: "Stay home", to: "f-1877" }
      ]
    },

    "f-1877": {
      chapter: 5, when: "April 1877", place: "New Orleans, Louisiana",
      title: "The Troops Leave",
      img: "statehouse.jpg", caption: "New Orleans, 1870s",
      text: [
        "The 1876 presidential election is disputed for months. Finally Republicans and Southern Democrats reach an understanding: **Rutherford B. Hayes** becomes president.",
        "In April, Hayes orders the federal troops guarding Louisiana’s statehouse back to their barracks. The Republican government collapses within days."
      ],
      fact: "This deal is known as the Compromise of 1877. It is usually seen as the end of Reconstruction.",
      choices: [
        { text: "Stay and keep farming in Grant Parish", to: "f-end-stay" },
        { text: "Move to New Orleans to look for work", to: "f-end-city" },
        { text: "Talk with neighbors about leaving the South", to: "f-end-west" }
      ]
    },

    "f-end-stay": {
      chapter: 5, when: "After 1877", place: "Grant Parish, Louisiana",
      title: "Redeemed",
      img: "louisiana-farm.jpg", caption: "Cotton fields in Louisiana, 1870s",
      text: [
        "You keep farming, but the men who attacked Colfax now run the parish, and no one in Washington is coming to help.",
        "Over the following decades, Black Southerners like you will lose the vote and face segregation laws. The rights promised in the 14th and 15th Amendments will not be enforced again until the civil rights movement of the 1950s and 1960s."
      ],
      end: true
    },
    "f-end-city": {
      chapter: 5, when: "After 1877", place: "New Orleans, Louisiana",
      title: "The City",
      img: "statehouse.jpg", caption: "New Orleans, 1870s",
      text: [
        "In New Orleans you find work on the docks. The city is safer than the countryside, but the new Democratic government is already pushing Black officials out.",
        "Over the following decades, Black Southerners will lose the vote and face segregation laws. The rights promised in the 14th and 15th Amendments will not be enforced again until the civil rights movement of the 1950s and 1960s."
      ],
      end: true
    },
    "f-end-west": {
      chapter: 5, when: "After 1877", place: "Grant Parish, Louisiana",
      title: "Leaving",
      img: "exodusters.jpg", caption: "Black families leaving the South, 1879",
      text: [
        "You aren’t alone. In 1879, thousands of Black Southerners, called **Exodusters**, will leave for Kansas looking for land and safety.",
        "For those who stay, the coming decades bring lost voting rights and segregation laws. The promises of Reconstruction will wait nearly a century."
      ],
      end: true
    },

    "f-collapse": {
      chapter: 5, when: "The violent years", place: "Grant Parish, Louisiana",
      title: "Your Story Ends Here",
      img: "cabin-night.jpg", caption: "A Louisiana cabin, 1870s",
      text: [
        "The violence of these years has taken too much from you.",
        "Henry is fictional, but many Black Southerners lost their lives defending their right to vote during Reconstruction. Federal protection, when it came at all, came too late."
      ],
      end: true
    }
  },

  /* ==================================================================
     THE BIG PICTURE — shown after either ending
     ================================================================== */
  bigPicture: {
    title: "Two Stories, One Ending",
    lede: "Will in Pittsburgh barely thought about Colfax. Henry in Louisiana felt the Panic only as falling cotton prices and a failed bank. But their stories are connected.",
    thesis: "The Panic of 1873 did not start the North’s retreat from Reconstruction, but it sped it up. Hard times turned Northern voters’ attention to their own survival, helped Democrats win the House in 1874, and made Republican leaders unwilling to keep protecting Black Southerners, ending in the Compromise of 1877.",
    causation: [
      "Depression pushed jobs, wages and money to the center of Northern politics.",
      "Angry voters gave Democrats the House in 1874, so no new Reconstruction laws could pass.",
      "By 1875, Republican leaders saw sending troops to the South as a way to lose Northern votes."
    ],
    complexity: [
      "The retreat began before the Panic. Colfax and the Supreme Court’s narrow *Slaughterhouse* ruling both came in April 1873.",
      "Scandals in Grant’s government made many Northerners distrust government action of every kind.",
      "Racism was strong in the North too, and many Northerners believed stories that Black-led Southern governments were corrupt.",
      "The Supreme Court (*Cruikshank*, 1876) and armed groups like the White League weakened Reconstruction no matter what the economy did.",
      "Some historians argue that Northerners began to see Black Southerners asking for protection the same way they saw strikers asking for help: as people demanding special favors."
    ],
    perspectives: [
      { who: "Northern workers", text: "Fought for jobs and wages. The South felt far away." },
      { who: "Freedpeople", text: "Voted and organized at great risk, and lost the most when federal protection ended." },
      { who: "Republicans", text: "Turned from Reconstruction toward business, “sound money” and sectional peace." },
      { who: "Democrats & Redeemers", text: "Used hard times, scandal and violence to win back the House and the South." }
    ],
    couldChange: "Whether you survived, what you saved, and what you stood up for.",
    couldNotChange: "The depression, the Supreme Court, Northern racism, the 1874 election, or the deal of 1877. The end of Reconstruction had causes bigger than any one person.",
    sources: [
      { text: "Encyclopaedia Britannica, “Reconstruction.”", url: "https://www.britannica.com/event/Reconstruction-United-States-history" },
      { text: "Encyclopaedia Britannica, “Panic of 1873.”", url: "https://www.britannica.com/topic/Panic-of-1873" },
      { text: "Encyclopaedia Britannica, “Great Railroad Strike of 1877.”", url: "https://www.britannica.com/topic/Great-Railroad-Strike-of-1877" }
    ]
  }
};
