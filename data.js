/* ==========================================================================
   FRONT PAGE, 1873–1877 — HISTORICAL CONTENT
   --------------------------------------------------------------------------
   Everything a player reads lives in this file. You can revise any text here
   without touching game.js.

   Formatting inside strings:
     *text*   -> italics (use for case names, book titles, newspapers)

   CARD FIELDS
     id         unique string
     kind       "south" | "courts" | "economy" | "labor" | "politics" | "press" | "nation"
                ("south" and "courts" count as Reconstruction news for the
                 Reader Fatigue rule in game.js)
     headline   short, newspaper style
     body       2–3 sentences of fact
     effects    { circulation, awareness, fatigue }  (before lead-story bonus)

   ROUND FIELDS
     slots      how many stories fit on the front page this edition
     drift      changes that happen no matter what you print ("forces beyond
                your desk"); note explains why
     happened   the "What Actually Happened" screen
   ========================================================================== */

window.GAME_DATA = {

  paperName: "The Northern Ledger",
  paperMotto: "A Fictional Daily Journal of News, Commerce & Politics",

  intro: {
    title: "Front Page, 1873–1877",
    subtitle: "The Panic of 1873 and the Death of Reconstruction",
    paragraphs: [
      "You are the editor of *The Northern Ledger*, a (fictional) daily paper in a Northern city. Over eight editions, from the spring of 1873 to the spring of 1877, real news arrives on your desk. Some of it is about money, jobs, and Washington. Some of it is about the South, where freedpeople and their Republican allies are fighting to keep the rights promised by the Fourteenth and Fifteenth Amendments.",
      "You cannot print everything. Each edition you choose which stories make the front page. Your choices move three meters: *Circulation* (how many people buy your paper), *Public Awareness of the South*, and *Reader Fatigue* with what Northern papers often called “Southern outrages.”",
      "After each edition you will see what actually happened. Watch closely: history only allows one ending. The question is why."
    ],
    disclaimer: "The newspaper and its editor are fictional. Every story, date, and quotation in the game is real. Quotations are short excerpts from public-domain sources and are attributed.",
    meterHelp: [
      { name: "Circulation", text: "Readers in hard times want news about jobs, banks, and money. Economic and scandal stories sell papers." },
      { name: "Public Awareness of the South", text: "How well your readers understand what is happening to Reconstruction. It fades on its own each edition unless you keep reporting." },
      { name: "Reader Fatigue", text: "Northern weariness with Southern news. High fatigue makes Southern stories less effective and costs you readers. It rises on its own over time." }
    ],
    glossary: [
      { term: "Reconstruction", text: "The period (1865–1877) when the federal government sought to rebuild the former Confederate states and secure the rights of four million freedpeople." },
      { term: "Redeemers", text: "Southern white Democrats who sought to “redeem” their states from Republican rule, often with the help of violence and intimidation." },
      { term: "White League", text: "A white paramilitary organization founded in Louisiana in 1874 that used force to drive Republicans from office." },
      { term: "Greenbacks", text: "Paper money first issued during the Civil War and not backed by gold. Debtors and many farmers wanted more of them; bankers and creditors wanted fewer." },
      { term: "Specie", text: "Gold or silver coin. “Resuming specie payments” meant making paper money exchangeable for gold." },
      { term: "Enforcement Acts", text: "Federal laws (1870–1871) that made it a federal crime to use force or intimidation to deny citizens their rights, including the right to vote." }
    ]
  },

  rounds: [

    /* ------------------------------------------------------------------ */
    {
      id: "r1",
      title: "Cracks Before the Crash",
      dates: "Spring – Summer 1873",
      slots: 3,
      briefing: [
        "Eight years after Appomattox, Republican governments elected with the votes of freedmen still hold power in much of the South. But support for Reconstruction is already fraying in the North.",
        "In 1872, a breakaway group of Liberal Republicans challenged President Grant, calling for an end to federal intervention in the South, and Congress passed an Amnesty Act restoring the right to hold office to most former Confederates. Grant won re-election easily, but his second term begins under a cloud of scandal."
      ],
      deskNote: "Your first edition. Choose three stories. The first story you pick becomes the lead and counts for half again as much.",
      cards: [
        {
          id: "colfax",
          kind: "south",
          headline: "MASSACRE AT COLFAX, LOUISIANA",
          body: "On Easter Sunday, April 13, armed white men attacked Black Republicans defending the Grant Parish courthouse during a bitter dispute over Louisiana’s contested 1872 election. Dozens of Black men were killed, many after they had surrendered. Historians’ estimates of the dead range from about sixty to more than one hundred and fifty.",
          effects: { circulation: 1, awareness: 12, fatigue: 6 }
        },
        {
          id: "slaughterhouse",
          kind: "courts",
          headline: "SUPREME COURT NARROWS THE FOURTEENTH AMENDMENT",
          body: "In the *Slaughterhouse Cases*, decided April 14, New Orleans butchers argued that a state-created slaughterhouse monopoly violated their rights under the new amendment. By a 5–4 vote, the Court ruled that the amendment’s “privileges or immunities” clause protects only a narrow set of rights of national citizenship, leaving most civil rights in the hands of the states.",
          effects: { circulation: -2, awareness: 7, fatigue: 2 }
        },
        {
          id: "creditmobilier",
          kind: "politics",
          headline: "CRÉDIT MOBILIER: CONGRESSMEN TOOK RAILROAD STOCK",
          body: "Congressional investigators have confirmed that Crédit Mobilier, the company that built the Union Pacific Railroad, placed shares with members of Congress at bargain prices to win friends in Washington. Outgoing Vice President Schuyler Colfax was among those whose reputations were damaged, and two congressmen were censured.",
          effects: { circulation: 7, awareness: 0, fatigue: 2 }
        },
        {
          id: "salarygrab",
          kind: "politics",
          headline: "CONGRESS VOTES ITSELF A RAISE — BACKDATED TWO YEARS",
          body: "On March 3, Congress passed a law raising federal salaries, including a 50 percent raise for its own members, applied retroactively to the start of the term. Newspapers and voters across the country denounced the “Salary Grab.”",
          effects: { circulation: 6, awareness: 0, fatigue: 1 }
        },
        {
          id: "coinage",
          kind: "economy",
          headline: "NEW COINAGE LAW DROPS THE SILVER DOLLAR",
          body: "The Coinage Act, signed in February, ended the minting of the standard silver dollar and moved the country toward a gold standard. Few people noticed at the time. Later, farmers and debtors who wanted more money in circulation would denounce it as the “Crime of ’73.”",
          effects: { circulation: 3, awareness: 0, fatigue: 0 }
        },
        {
          id: "northernpacific",
          kind: "economy",
          headline: "JAY COOKE’S RAILROAD BONDS SELL SLOWLY",
          body: "Financier Jay Cooke, famous for selling Union war bonds, has staked his banking house on building the Northern Pacific Railway west from Minnesota. Sales of the railroad’s bonds have been sluggish, and a stock-market crash in Vienna this May has made European investors cautious.",
          effects: { circulation: 5, awareness: 0, fatigue: 0 }
        }
      ],
      drift: {
        circulation: 0, awareness: -2, fatigue: 2,
        note: "Before the panic ever began, the 1872 campaign and the Amnesty Act had made “ending” Reconstruction a respectable position in Northern politics."
      },
      happened: {
        paragraphs: [
          "The Colfax Massacre was the bloodiest single act of racial violence of Reconstruction. Federal prosecutors charged dozens of the attackers under the Enforcement Act of 1870, but only a handful ever stood trial, and only three were convicted, in 1874. Those convictions would later be thrown out by the Supreme Court in *United States v. Cruikshank* (1876).",
          "The *Slaughterhouse* decision came the day after Colfax. The case was not about freedpeople at all, but by reading the Fourteenth Amendment narrowly, the Court weakened the tool that Black Southerners most needed to defend their rights in federal court.",
          "Meanwhile, Northern newspapers filled with the Crédit Mobilier and Salary Grab scandals. To many Northern readers, corruption in Washington and alleged corruption in Southern Republican governments began to blur into a single story: government that did too much and cost too much."
        ],
        response: [
          { label: "Congress", text: "Investigated Crédit Mobilier and censured two members. Facing public anger, it repealed its own pay raise in January 1874." },
          { label: "Courts", text: "*Slaughterhouse* (April 1873) narrowed the Fourteenth Amendment before the economy ever faltered." },
          { label: "Federal government", text: "Prosecuted some Colfax attackers, but federal enforcement in the South was thin and growing thinner." }
        ],
        perspectives: [
          { who: "Freedpeople", text: "Colfax showed that rights on paper meant little without protection on the ground. Black Louisianans had defended the courthouse because they believed the government they had voted for was legitimate." },
          { who: "Liberal Republicans & reformers", text: "Many educated Northerners now argued that “good government” meant ending federal intervention and letting the South govern itself." },
          { who: "Southern Democrats (Redeemers)", text: "Denounced Republican governments as illegitimate “carpetbag” rule, objected to Black men holding office, and treated armed resistance as justified." }
        ],
        argument: {
          type: "Complexity",
          text: "Notice the date: April 1873. Colfax, *Slaughterhouse*, and the scandals all came *before* the Panic of 1873. The North’s commitment to Reconstruction was already weakening. The depression would accelerate a retreat that had already begun; it did not start it."
        },
        sources: [
          {
            quote: "It is quite clear, then, that there is a citizenship of the United States, and a citizenship of a State, which are distinct from each other…",
            cite: "Justice Samuel F. Miller, majority opinion, *Slaughter-House Cases*, 83 U.S. 36 (1873)",
            context: "By separating national from state citizenship, the Court left most everyday rights under state control — and, in the South, under the control of whoever won power in the states."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r2",
      title: "The Panic",
      dates: "Autumn 1873",
      slots: 3,
      briefing: [
        "On September 18, 1873, the banking house of Jay Cooke & Company closed its doors. Cooke was the most famous financier in America, and his firm’s collapse set off a chain of failures on Wall Street.",
        "Within days the panic was national news. Your readers want to know one thing: is my bank safe, and is my job?"
      ],
      deskNote: "Panic sells newspapers. But the South has not gone quiet.",
      cards: [
        {
          id: "cooke",
          kind: "economy",
          headline: "JAY COOKE & CO. SUSPENDS!",
          body: "The firm that sold the Union’s Civil War bonds has failed, ruined by loans to the Northern Pacific Railway that it could not recover. In the days that followed, other banks and brokerage houses also suspended payments, and anxious depositors lined up to withdraw their money.",
          effects: { circulation: 10, awareness: 0, fatigue: 0 }
        },
        {
          id: "nyse",
          kind: "economy",
          headline: "STOCK EXCHANGE CLOSES ITS DOORS",
          body: "On September 20, the New York Stock Exchange stopped trading to halt the panic selling. It would stay closed for ten days.",
          effects: { circulation: 8, awareness: 0, fatigue: 0 }
        },
        {
          id: "grantny",
          kind: "politics",
          headline: "PRESIDENT GRANT HURRIES TO NEW YORK",
          body: "President Grant and Treasury Secretary William Richardson met with bankers and businessmen in New York. The Treasury used greenbacks to buy back government bonds, putting millions of dollars into circulation, but the panic kept spreading.",
          effects: { circulation: 6, awareness: 0, fatigue: 0 }
        },
        {
          id: "layoffs",
          kind: "labor",
          headline: "MILLS IDLE, RAILROAD WORK HALTED",
          body: "As credit dried up, railroad construction stopped and factories cut wages or closed. In cities such as New York, thousands of workers faced the coming winter without jobs, and private charities were overwhelmed.",
          effects: { circulation: 8, awareness: 0, fatigue: -1 }
        },
        {
          id: "mississippi73",
          kind: "south",
          headline: "MISSISSIPPI ELECTS AMES; BLACK MEN WIN STATE OFFICE",
          body: "In November, Mississippi voters elected Republican Adelbert Ames governor. Black Mississippians won several statewide offices, including lieutenant governor, and many seats in the legislature — proof that the Fifteenth Amendment was reshaping Southern politics.",
          effects: { circulation: 0, awareness: 9, fatigue: 4 }
        },
        {
          id: "texas73",
          kind: "south",
          headline: "TEXAS DEMOCRATS SWEEP STATE ELECTION",
          body: "In December, Democrat Richard Coke defeated Republican Governor Edmund J. Davis by a margin of roughly two to one. Davis is disputing the result.",
          effects: { circulation: 0, awareness: 9, fatigue: 5 }
        }
      ],
      drift: {
        circulation: -3, awareness: -2, fatigue: 2,
        note: "Hard times: some readers can no longer afford a daily paper, and every reader has new worries closer to home."
      },
      happened: {
        paragraphs: [
          "The Stock Exchange reopened on September 30, but the panic became the Long Depression. By most measures the economic contraction lasted until 1879, the longest in American history. Railroad building collapsed, thousands of businesses failed, and unemployment and wage cuts spread across Northern cities.",
          "The depression hit the South as well. Cotton prices fell, and Southern Republican governments — already in debt from aid to railroad construction — faced angry taxpayers and shrinking revenue. Democrats blamed Republican “extravagance.”",
          "In Texas, when Davis asked President Grant for help in January 1874, Grant declined to intervene. Texas passed into Democratic, or “Redeemer,” control. In Mississippi, by contrast, Black political power was at its height: in 1874 the legislature sent Blanche K. Bruce to the U.S. Senate."
        ],
        response: [
          { label: "President", text: "The Treasury released some greenbacks to ease the crisis, but Grant held to the era’s belief that the federal government should not provide relief to the unemployed." },
          { label: "Congress", text: "Convened in December and began a long fight over currency: more greenbacks to ease credit, or “sound money” backed by gold?" },
          { label: "Voters", text: "Texas voters ended Republican rule there. Northern voters would deliver their verdict on hard times in the 1874 midterm elections." }
        ],
        perspectives: [
          { who: "Northern workers", text: "Faced layoffs and wage cuts with no unemployment insurance and little public relief. Survival came first; Southern politics felt far away." },
          { who: "Business & bankers", text: "Wanted stability and “sound money,” and grew wary of costly government commitments, including in the South." },
          { who: "Freedpeople", text: "Were reaching new heights of political power in states like Mississippi, but that power depended on Washington’s willingness to protect it." }
        ],
        argument: {
          type: "Causation",
          text: "The panic didn’t change what was happening in the South, but it changed what Northerners paid attention to. Money, jobs, and currency now dominated Northern politics."
        },
        sources: [
          {
            quote: "The revenues have materially fallen off for the first five months of the present fiscal year from what they were expected to produce, owing to the general panic now prevailing, which commenced about the middle of September last.",
            cite: "President Ulysses S. Grant, Fifth Annual Message to Congress, December 1, 1873",
            context: "Grant’s annual message shows how quickly the panic became Washington’s central concern."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r3",
      title: "Hard Times",
      dates: "Winter – Summer 1874",
      slots: 3,
      briefing: [
        "The panic has become a depression. Factories run part-time or not at all, and the unemployed fill the streets of Northern cities.",
        "In Washington, Congress argues over money itself. In March, Charles Sumner of Massachusetts — the Senate’s great champion of racial equality — dies, his civil rights bill still unpassed. In Louisiana, a new organization called the White League is arming."
      ],
      deskNote: "Every story this edition is important. You only have room for three.",
      cards: [
        {
          id: "tompkins",
          kind: "labor",
          headline: "POLICE CLUB THE UNEMPLOYED AT TOMPKINS SQUARE",
          body: "On January 13, thousands of unemployed workers and their families gathered in New York’s Tompkins Square to demand public-works jobs and relief. Mounted police charged the crowd with clubs, injuring many. Much of the press blamed foreign radicals and “communists” rather than the police.",
          effects: { circulation: 8, awareness: 0, fatigue: 0 }
        },
        {
          id: "inflationveto",
          kind: "economy",
          headline: "GRANT VETOES THE “INFLATION BILL”",
          body: "Congress passed a bill to put more greenback paper money into circulation, hoping looser money would revive business. On April 22, President Grant vetoed it, siding with “sound money” advocates. Many Western and Southern farmers who needed cheaper credit were furious.",
          effects: { circulation: 7, awareness: 0, fatigue: 0 }
        },
        {
          id: "freedmansbank",
          kind: "south",
          headline: "FREEDMAN’S SAVINGS BANK FAILS",
          body: "Chartered by Congress in 1865 to serve formerly enslaved people, the bank collapsed in June after years of mismanagement and speculative loans by its managers, made worse by the panic. Frederick Douglass, named president only in March, put $10,000 of his own money into it trying to save it. More than 60,000 depositors were owed nearly $3 million.",
          effects: { circulation: 3, awareness: 10, fatigue: 3 }
        },
        {
          id: "sumner",
          kind: "politics",
          headline: "SENATOR SUMNER IS DEAD; HIS CIVIL RIGHTS BILL WAITS",
          body: "Charles Sumner died on March 11. For years he had pushed a bill banning racial discrimination in schools, juries, transportation, and public places such as inns and theaters. Friends at his bedside reported that he urged them not to let the bill fail.",
          effects: { circulation: 3, awareness: 7, fatigue: 2 }
        },
        {
          id: "pike",
          kind: "press",
          headline: "“THE PROSTRATE STATE”: A NORTHERN REPORTER ON SOUTH CAROLINA",
          body: "Journalist James S. Pike, long associated with the *New York Tribune*, published a widely read book portraying South Carolina’s Reconstruction legislature, where Black men held a majority of seats in the lower house, as corrupt and incompetent. Historians regard the book as shaped by racial prejudice, but it persuaded many Northern readers that Reconstruction had failed.",
          effects: { circulation: 6, awareness: -4, fatigue: 8 }
        },
        {
          id: "coushatta",
          kind: "south",
          headline: "REPUBLICAN OFFICIALS MURDERED IN RED RIVER PARISH",
          body: "In late August, members of the White League seized Republican officeholders in Coushatta, Louisiana. Six white Republican officials were killed after being forced to resign, along with several Black men. The White League openly aims to drive Republicans from power.",
          effects: { circulation: 1, awareness: 11, fatigue: 6 }
        }
      ],
      drift: {
        circulation: -4, awareness: -3, fatigue: 3,
        note: "With the depression deepening, Northern politics revolves around wages, prices, and currency."
      },
      happened: {
        paragraphs: [
          "The depression deepened through 1874. There was no federal relief for the unemployed; most Americans of the time, including most Republicans, did not believe that was the government’s job. Democrats campaigned on hard times and Republican corruption.",
          "The Senate passed Sumner’s civil rights bill in May 1874, but the House did not act on it before the fall elections.",
          "The collapse of the Freedman’s Bank wiped out savings that many Black families had built since emancipation, and it damaged trust in the institutions that had promised to help them. Over the following decades, depositors or their heirs recovered only part of what they had lost.",
          "In Louisiana, White League violence spread through the parishes. *The Prostrate State*, meanwhile, became one of the most influential accounts of Reconstruction in the North."
        ],
        response: [
          { label: "President", text: "Grant vetoed the Inflation Bill, keeping the government on a “sound money” course." },
          { label: "Congress", text: "Passed Sumner’s bill in the Senate but stalled in the House. It did not make the Freedman’s Bank depositors whole." },
          { label: "Voters", text: "Northern voters prepared to punish the party in power for hard times." }
        ],
        perspectives: [
          { who: "Northern workers", text: "Some demanded public works and relief. Most of the press and political leaders treated those demands as dangerous radicalism." },
          { who: "Freedpeople", text: "Lost savings in the Freedman’s Bank and faced rising violence. Many still voted, organized, and petitioned Washington for protection." },
          { who: "Northern Republicans", text: "Divided between those who still championed civil rights, like Sumner’s allies, and those who wanted to put Southern questions behind them." }
        ],
        argument: {
          type: "Complexity",
          text: "Some historians, notably Heather Cox Richardson, argue that Northerners began to see Black Southerners who asked for land, aid, and protection in the same way they saw striking workers: as people demanding special favors from government instead of earning their way. The treatment of the Tompkins Square crowd and of Reconstruction governments in books like Pike’s fit that pattern."
        },
        sources: [
          {
            quote: "The fact is, and all investigation shows it, that I was married to a corpse.",
            cite: "Frederick Douglass, *Life and Times of Frederick Douglass* (1881), on becoming president of the Freedman’s Savings and Trust Company",
            context: "Douglass took over the bank only months before it failed and discovered it could not be saved."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r4",
      title: "The White League and the Ballot Box",
      dates: "Autumn 1874 – Winter 1875",
      slots: 3,
      briefing: [
        "As the 1874 midterm elections approach, armed White Leaguers march openly in Louisiana, and similar groups organize in Mississippi and Alabama.",
        "In the North, a second winter of unemployment is coming, and voters are angry at the party in power."
      ],
      deskNote: "An election, a street battle, and a fight over money. Three slots.",
      cards: [
        {
          id: "libertyplace",
          kind: "south",
          headline: "WHITE LEAGUE SEIZES NEW ORLEANS",
          body: "On September 14, thousands of White League members fought the city’s integrated Metropolitan Police and state militia, commanded by former Confederate general James Longstreet, in the streets of New Orleans. The White League briefly took over the statehouse and city government, trying to install Democrat John McEnery as governor in place of Republican William P. Kellogg.",
          effects: { circulation: 3, awareness: 12, fatigue: 6 }
        },
        {
          id: "midterms74",
          kind: "politics",
          headline: "DEMOCRATIC LANDSLIDE: REPUBLICANS LOSE THE HOUSE",
          body: "In the November elections, voters punished Republicans for hard times and scandal. Democrats won control of the House of Representatives for the first time since before the Civil War, along with governorships and legislatures in Northern states.",
          effects: { circulation: 8, awareness: 2, fatigue: 1 }
        },
        {
          id: "vicksburg",
          kind: "south",
          headline: "BLOODSHED AT VICKSBURG",
          body: "In December, armed whites forced Peter Crosby, the Black sheriff of Warren County, Mississippi, from office. When Black residents gathered to support him, they were attacked, and dozens were killed in the following days.",
          effects: { circulation: 0, awareness: 11, fatigue: 6 }
        },
        {
          id: "greenbackers",
          kind: "economy",
          headline: "CHEAP-MONEY MEN FORM A NEW PARTY",
          body: "In November, farmers and reformers who wanted the government to issue more greenbacks met in Indianapolis to organize an independent party, soon called the Greenback Party. They blamed tight money and bankers for the depression.",
          effects: { circulation: 5, awareness: 0, fatigue: 0 }
        },
        {
          id: "resumption",
          kind: "economy",
          headline: "CONGRESS PASSES RESUMPTION ACT",
          body: "Before the new Democratic House takes its seats, the Republican Congress passed the Specie Resumption Act, signed January 14, 1875. It promised that, starting January 1, 1879, paper greenbacks could be exchanged for gold coin.",
          effects: { circulation: 6, awareness: 0, fatigue: 0 }
        },
        {
          id: "lalegislature",
          kind: "south",
          headline: "SOLDIERS REMOVE LEGISLATORS IN LOUISIANA",
          body: "On January 4, 1875, during a dispute over control of the Louisiana legislature, federal soldiers entered the statehouse and removed several Democratic members. General Philip Sheridan asked Washington to let him treat White League leaders as “banditti.” Protest meetings in Northern cities condemned the use of the army.",
          effects: { circulation: 4, awareness: 8, fatigue: 8 }
        }
      ],
      drift: {
        circulation: -4, awareness: -4, fatigue: 4,
        note: "The depression has turned the 1874 elections into a referendum on hard times, not on the South."
      },
      happened: {
        paragraphs: [
          "After the Battle of Liberty Place, President Grant sent federal troops to New Orleans, and Kellogg was restored to office within days. It was one of the last times the federal government acted decisively to uphold a Southern Republican government.",
          "The 1874 elections were a turning point. Democrats won control of the House of Representatives. Historians generally see the depression as the main cause, along with scandal and Northern weariness with Southern problems. Once the new House took its seats in December 1875, new Reconstruction legislation became nearly impossible.",
          "The Louisiana legislature incident of January 1875 caused an uproar in the North. Even many Republicans, and many readers who opposed the White League, were uncomfortable with soldiers removing elected lawmakers. In Vicksburg, Grant sent troops and Peter Crosby was eventually returned to office, but the violence had shown how easily Republican rule could be overturned."
        ],
        response: [
          { label: "President", text: "Sent troops to New Orleans after Liberty Place and to Vicksburg, but faced fierce Northern criticism over the Louisiana legislature." },
          { label: "Congress", text: "The outgoing Republican Congress passed the Resumption Act (January 1875) and prepared to act on civil rights before losing the House." },
          { label: "Voters", text: "Handed Democrats the House: the clearest sign that Northern voters cared more about hard times than about Southern Republicans." }
        ],
        perspectives: [
          { who: "Northern Democrats", text: "Campaigned on economic hardship and attacked “bayonet rule” in the South as a threat to self-government everywhere." },
          { who: "Southern Redeemers", text: "Learned that organized, armed political campaigns could topple Republican governments, and that the North was losing the will to stop them." },
          { who: "Black Southerners", text: "Defended their officials and their right to vote, often at great personal risk, and appealed to Washington for protection." }
        ],
        argument: {
          type: "Causation",
          text: "This is the clearest link between the panic and the end of Reconstruction: economic distress helped cost Republicans the House in 1874, and with it the power to pass new laws protecting Black Southerners."
        },
        sources: [
          {
            quote: "If Congress would pass a bill declaring them banditti, they could be tried by a military commission.",
            cite: "Gen. Philip H. Sheridan, telegram to Secretary of War William W. Belknap, January 1875 (widely reprinted in newspapers)",
            context: "Sheridan meant the leaders of the armed White Leagues. Many Northerners recoiled at the idea of military trials, a sign of how far Northern opinion had shifted."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r5",
      title: "A Law Without Teeth",
      dates: "Spring – Summer 1875",
      slots: 2,
      slotNote: "Paper is dear and advertisers are failing. From this edition on, the Ledger’s front page has room for only TWO news stories.",
      briefing: [
        "In its final weeks before Democrats take over the House, the Republican Congress passes one last major civil rights law.",
        "Meanwhile, the depression grinds on, and a new scandal reaches into the President’s own circle."
      ],
      deskNote: "Two slots. Choose carefully.",
      cards: [
        {
          id: "civilrightsact",
          kind: "south",
          headline: "CIVIL RIGHTS BILL BECOMES LAW",
          body: "On March 1, President Grant signed the Civil Rights Act of 1875, honoring the late Senator Sumner. It bans racial discrimination in inns, public transportation, theaters, and other public places, and in jury selection. Before passing it, Congress removed Sumner’s provision on integrated schools.",
          effects: { circulation: 2, awareness: 9, fatigue: 4 }
        },
        {
          id: "whiskeyring",
          kind: "politics",
          headline: "WHISKEY RING EXPOSED",
          body: "In May, Treasury Secretary Benjamin Bristow’s agents raided distilleries and offices in several cities, exposing a ring of distillers and federal officials who had stolen millions in liquor taxes. Investigators soon found evidence pointing toward the President’s own private secretary, Orville Babcock.",
          effects: { circulation: 9, awareness: 0, fatigue: 2 }
        },
        {
          id: "longstrike",
          kind: "labor",
          headline: "COAL MINERS’ “LONG STRIKE” BROKEN",
          body: "In Pennsylvania’s anthracite coal fields, miners struck for months against wage cuts. By June, hunger forced them back to work on the operators’ terms, and their union was broken.",
          effects: { circulation: 7, awareness: 0, fatigue: 0 }
        },
        {
          id: "whiteline",
          kind: "south",
          headline: "MISSISSIPPI DEMOCRATS DRAW THE “WHITE LINE”",
          body: "Mississippi Democrats are organizing to win the fall elections by uniting white voters and pressuring Black voters to stay home. Armed political clubs have begun appearing at Republican meetings.",
          effects: { circulation: 0, awareness: 10, fatigue: 5 }
        },
        {
          id: "unemployed75",
          kind: "economy",
          headline: "A SECOND YEAR OF HARD TIMES",
          body: "Business failures continue across the country, and railroads and factories have cut wages again. Newspapers increasingly write about “tramps,” jobless men who travel the roads looking for work.",
          effects: { circulation: 7, awareness: 0, fatigue: 0 }
        }
      ],
      drift: {
        circulation: -5, awareness: -6, fatigue: 4,
        note: "A Democratic House awaits, scandal surrounds the White House, and Northern patience with Southern questions is running out."
      },
      happened: {
        paragraphs: [
          "The Civil Rights Act of 1875 was the last major civil rights law Congress would pass until 1957. It was rarely enforced, and the Supreme Court struck down its public-accommodations provisions in the *Civil Rights Cases* of 1883.",
          "The Whiskey Ring investigation led to hundreds of indictments. Babcock was indicted later in 1875 and acquitted in 1876, helped by a deposition from President Grant. The scandal deepened Northern cynicism about government in general, including government efforts in the South.",
          "In Mississippi, Democrats prepared the campaign that would become known as the “Mississippi Plan.”"
        ],
        response: [
          { label: "Congress", text: "Passed the Civil Rights Act as a lame-duck Republican majority, then gave way to a Democratic House." },
          { label: "Courts", text: "The Act would be tested, and ultimately gutted, in the courts in 1883." },
          { label: "President", text: "Signed the Act but did little to enforce it, as scandals consumed his administration." }
        ],
        perspectives: [
          { who: "Freedpeople", text: "Some Black Southerners tested the law by seeking service in theaters, trains, and hotels, but few federal officials were willing to enforce it." },
          { who: "Northern workers", text: "Faced broken strikes and repeated wage cuts. Labor’s struggles, not the South’s, dominated their lives." },
          { who: "Northern Republicans", text: "Many saw the Act as the end of Reconstruction’s legislative work, not a new beginning." }
        ],
        argument: {
          type: "Complexity",
          text: "Northern commitment did not vanish overnight. Congress passed a strong-sounding civil rights law even after the 1874 defeat. But laws without enforcement, in a nation focused on its own hard times, could not protect Black Southerners."
        },
        sources: [
          {
            quote: "That all persons within the jurisdiction of the United States shall be entitled to the full and equal enjoyment of the accommodations, advantages, facilities, and privileges of inns, public conveyances on land or water, theaters, and other places of public amusement…",
            cite: "Civil Rights Act of 1875, Section 1 (signed March 1, 1875)",
            context: "The promise was sweeping. Enforcement was almost nonexistent."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r6",
      title: "The Mississippi Plan",
      dates: "Autumn 1875",
      slots: 2,
      briefing: [
        "Mississippi’s fall election campaign has turned violent. Armed Democratic clubs break up Republican rallies, and Governor Adelbert Ames, a Union veteran from Maine, is asking Washington for help.",
        "At the same time, Ohio Republicans are fighting a close race for governor that could shape the 1876 presidential election."
      ],
      deskNote: "Two slots. Mississippi needs the nation’s attention. So does everything else.",
      cards: [
        {
          id: "clinton",
          kind: "south",
          headline: "RIOT AT CLINTON, MISSISSIPPI",
          body: "On September 4, gunfire broke out at a Republican political rally in Clinton, Mississippi. In the days that followed, armed white men roamed the surrounding countryside, and many Black residents were killed. Similar violence spread to other counties.",
          effects: { circulation: 0, awareness: 12, fatigue: 6 }
        },
        {
          id: "amesrequest",
          kind: "south",
          headline: "GOVERNOR AMES ASKS FOR FEDERAL TROOPS",
          body: "Ames has asked President Grant for federal troops to protect voters, warning that the state cannot keep order on its own. He has few reliable forces at his command.",
          effects: { circulation: 1, awareness: 10, fatigue: 5 }
        },
        {
          id: "ohio75",
          kind: "politics",
          headline: "OHIO GOVERNOR’S RACE: HAYES vs. ALLEN",
          body: "Republican Rutherford B. Hayes is running for governor against Democratic Governor William Allen, who wants the government to issue more greenbacks. The campaign is a national test of “sound money” versus “soft money.”",
          effects: { circulation: 7, awareness: 0, fatigue: 1 }
        },
        {
          id: "babcock",
          kind: "politics",
          headline: "PRESIDENT’S SECRETARY INDICTED IN WHISKEY RING",
          body: "In December, a St. Louis grand jury indicted Orville Babcock, President Grant’s private secretary, for his part in the Whiskey Ring conspiracy.",
          effects: { circulation: 9, awareness: 0, fatigue: 2 }
        },
        {
          id: "tramps",
          kind: "labor",
          headline: "THE “TRAMP” QUESTION",
          body: "With jobs still scarce, newspapers and state lawmakers debate what to do about unemployed men traveling in search of work. Some states would soon pass laws punishing “tramps” for wandering without work.",
          effects: { circulation: 6, awareness: 0, fatigue: 0 }
        }
      ],
      drift: {
        circulation: -5, awareness: -8, fatigue: 5,
        note: "Republican leaders worry that another Southern intervention will cost them votes in the North."
      },
      happened: {
        paragraphs: [
          "Grant’s administration refused to send troops. Attorney General Edwards Pierrepont relayed the President’s view to Ames and told him to rely on his own state’s forces. Some Republican leaders feared that another intervention would hurt the party in Ohio’s close governor’s race that fall.",
          "Hayes narrowly won in Ohio, which made him a leading Republican candidate for president.",
          "In November, through violence, intimidation, and fraud, Democrats won control of Mississippi. In some counties with Black majorities, almost no Republican votes were counted. Facing impeachment by the new Democratic legislature, Ames resigned in 1876. Other Southern Democrats copied the “Mississippi Plan.”"
        ],
        response: [
          { label: "President", text: "Declined Ames’s request — a sharp contrast with his response to Liberty Place just a year earlier." },
          { label: "Congress", text: "In December the new Democratic House took its seats, ending any chance of new Reconstruction laws." },
          { label: "Voters", text: "Ohio voters narrowly chose Hayes and “sound money”; Mississippi’s election was decided largely by force." }
        ],
        perspectives: [
          { who: "Black Mississippians", text: "Faced armed intimidation at the polls. Many risked their lives to vote; many others were kept from voting." },
          { who: "Northern Republicans", text: "Calculated that defending Southern Republicans could cost them Northern votes they needed to win in 1876." },
          { who: "Southern Redeemers", text: "Proved that a determined campaign of violence would no longer be stopped by Washington." }
        ],
        argument: {
          type: "Causation + Complexity",
          text: "The refusal to send troops shows Northern politics deciding Southern outcomes. Hard times and scandal had weakened Republicans in the North, so party leaders saw protecting Black voters in Mississippi as a political risk they could not afford. But the attitude in Grant’s words below, that the public was “tired out,” had roots that went deeper than the depression."
        },
        sources: [
          {
            quote: "The whole public are tired out with these annual, autumnal outbreaks in the South…",
            cite: "President Ulysses S. Grant, as quoted by Attorney General Edwards Pierrepont in a letter to Gov. Adelbert Ames, September 1875",
            context: "Perhaps the most famous sentence of the retreat from Reconstruction: Northern “fatigue” stated as federal policy."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r7",
      title: "The Centennial Year",
      dates: "1876",
      slots: 2,
      briefing: [
        "The United States turns one hundred years old. In Philadelphia, a great exhibition celebrates American industry and invention.",
        "But the depression continues, another cabinet scandal breaks, and the Supreme Court is about to rule on the Colfax Massacre. Both parties prepare for the presidential election."
      ],
      deskNote: "Two slots. The whole country is celebrating. Is anyone still listening?",
      cards: [
        {
          id: "cruikshank",
          kind: "courts",
          headline: "COURT FREES COLFAX DEFENDANTS",
          body: "On March 27, in *United States v. Cruikshank*, the Supreme Court overturned the convictions of the men found guilty for their roles in the Colfax Massacre. The Court ruled that the Fourteenth Amendment limits only what *states* do, so the federal government could not prosecute these private individuals under the charges brought.",
          effects: { circulation: -1, awareness: 10, fatigue: 3 }
        },
        {
          id: "belknap",
          kind: "politics",
          headline: "SECRETARY OF WAR BELKNAP RESIGNS IN DISGRACE",
          body: "In March, the House voted to impeach Secretary of War William W. Belknap over payments connected to a lucrative Army trading post. Belknap resigned just before the vote, and the Senate later failed to convict him.",
          effects: { circulation: 8, awareness: 0, fatigue: 2 }
        },
        {
          id: "centennial",
          kind: "nation",
          headline: "CENTENNIAL EXHIBITION OPENS IN PHILADELPHIA",
          body: "On May 10, President Grant opened the Centennial Exhibition. Millions of visitors would come to see the giant Corliss steam engine, the new telephone, and displays of industry from around the world.",
          effects: { circulation: 8, awareness: -3, fatigue: 0 }
        },
        {
          id: "douglassrnc",
          kind: "south",
          headline: "DOUGLASS CHALLENGES REPUBLICANS AT CINCINNATI",
          body: "On June 14, Frederick Douglass addressed the Republican National Convention in Cincinnati, demanding that the party protect Black voters in the South. The convention went on to nominate Ohio Governor Rutherford B. Hayes for president.",
          effects: { circulation: 2, awareness: 10, fatigue: 4 }
        },
        {
          id: "bighorn",
          kind: "nation",
          headline: "CUSTER’S COMMAND DESTROYED AT THE LITTLE BIGHORN",
          body: "On June 25, Lakota and Cheyenne warriors defeated Lt. Col. George A. Custer’s 7th Cavalry in Montana Territory, killing Custer and more than 200 of his men. The news reached the East in early July, in the midst of Centennial celebrations.",
          effects: { circulation: 10, awareness: -2, fatigue: 0 }
        },
        {
          id: "hamburg",
          kind: "south",
          headline: "BLACK MILITIAMEN KILLED AT HAMBURG, SOUTH CAROLINA",
          body: "In July, after a confrontation in the small town of Hamburg, an armed white mob surrounded a Black militia company. Several militiamen were killed, some after being captured. The violence opened a campaign by armed “Red Shirts” for Democrat Wade Hampton.",
          effects: { circulation: 0, awareness: 11, fatigue: 6 }
        }
      ],
      drift: {
        circulation: -4, awareness: -9, fatigue: 5,
        note: "Centennial pride, frontier war, and the presidential race crowd out news from the South."
      },
      happened: {
        paragraphs: [
          "*Cruikshank* was a devastating blow. By ruling that the Fourteenth Amendment restricts only state governments, the Court left the federal government with little power to punish private violence against Black citizens. The same day, in *United States v. Reese*, it also narrowed federal power to protect voting rights. Groups like the White League now operated with little fear of federal prosecution.",
          "Democrats nominated New York Governor Samuel J. Tilden, a reformer. Republicans nominated Hayes. In South Carolina, Louisiana, and Florida, the last states with Republican governments, Democrats used violence and intimidation in the campaign.",
          "On Election Day, November 7, Tilden won the popular vote and appeared to be one electoral vote short of victory. But the returns from Florida, Louisiana, and South Carolina, plus one elector in Oregon, were disputed. Both parties claimed victory."
        ],
        response: [
          { label: "Courts", text: "*Cruikshank* and *Reese* stripped away much of the federal government’s power to enforce Reconstruction." },
          { label: "Parties", text: "Republicans spoke of protecting freedpeople but campaigned largely on reform and sound money; Democrats campaigned on reform and “home rule.”" },
          { label: "Voters", text: "Northern attention was divided among scandal, celebration, the frontier, and the economy." }
        ],
        perspectives: [
          { who: "Frederick Douglass", text: "Warned the Republican Party, in its own convention hall, that freedom without protection was empty." },
          { who: "Southern Redeemers", text: "Called for “home rule” and used Red Shirt campaigns in South Carolina to reclaim the last Republican states." },
          { who: "Many Northern voters", text: "Wanted honest government and economic recovery. The South had become one issue among many." }
        ],
        argument: {
          type: "Complexity",
          text: "The Supreme Court’s retreat (*Slaughterhouse*, then *Cruikshank*) did not come from depression-era politics. It reflected a long-standing belief in limited federal power and states’ authority. The panic redirected the North’s attention, but courts, racism, and constitutional ideas set the limits of what any government would do."
        },
        sources: [
          {
            quote: "What does it all amount to, if the black man, after having been made free by the letter of your law, is unable to exercise that freedom; and after having been freed from the slaveholders’ lash he is to be subject to the slaveholder’s shot-gun?",
            cite: "Frederick Douglass, address to the Republican National Convention, Cincinnati, June 14, 1876",
            context: "Douglass was speaking to the party that had passed the Reconstruction amendments."
          },
          {
            quote: "The fourteenth amendment prohibits a State from depriving any person of life, liberty, or property, without due process of law; but this adds nothing to the rights of one citizen as against another.",
            cite: "Chief Justice Morrison R. Waite, majority opinion, *United States v. Cruikshank*, 92 U.S. 542 (1876)",
            context: "In other words: the amendment restrains states, not mobs."
          }
        ]
      }
    },

    /* ------------------------------------------------------------------ */
    {
      id: "r8",
      title: "The Disputed Election",
      dates: "Winter 1876 – Spring 1877",
      slots: 2,
      briefing: [
        "For four months, the United States does not know who its next president will be. Rival governments claim power in South Carolina and Louisiana, each with its own governor and legislature.",
        "Some Democrats rally under the slogan “Tilden or Blood!” Many Northerners fear a new civil war. Others fear another winter without work."
      ],
      deskNote: "The final edition. Two slots.",
      cards: [
        {
          id: "disputed",
          kind: "politics",
          headline: "WHO WON? TWENTY ELECTORAL VOTES IN DISPUTE",
          body: "Tilden leads the popular vote and has 184 undisputed electoral votes, one short of a majority. Hayes has 165. Rival sets of election returns have arrived from Florida, Louisiana, and South Carolina, and one Oregon elector is challenged.",
          effects: { circulation: 9, awareness: 1, fatigue: 1 }
        },
        {
          id: "dualgovts",
          kind: "south",
          headline: "TWO GOVERNORS IN SOUTH CAROLINA AND LOUISIANA",
          body: "In South Carolina, Republican Daniel Chamberlain and Democrat Wade Hampton both claim the governorship. In Louisiana, Republican Stephen Packard and Democrat Francis Nicholls do the same. The Republican governments survive only with federal troops posted near their statehouses.",
          effects: { circulation: 2, awareness: 10, fatigue: 5 }
        },
        {
          id: "commission",
          kind: "politics",
          headline: "CONGRESS CREATES AN ELECTORAL COMMISSION",
          body: "In January, Congress created a fifteen-member Electoral Commission of senators, representatives, and Supreme Court justices to decide the disputed returns. It was designed to have seven Democrats, seven Republicans, and one independent justice, but Justice David Davis declined to serve, and a Republican justice, Joseph P. Bradley, took the deciding seat.",
          effects: { circulation: 8, awareness: 1, fatigue: 1 }
        },
        {
          id: "wormley",
          kind: "south",
          headline: "WHISPERS OF A BARGAIN AT THE WORMLEY HOTEL",
          body: "In late February, Hayes’s allies met with Southern Democrats at a Washington hotel. Reports spread that Hayes would withdraw federal support from the last Republican governments in the South if Southern Democrats accepted his election.",
          effects: { circulation: 6, awareness: 8, fatigue: 4 }
        },
        {
          id: "winter77",
          kind: "economy",
          headline: "FOURTH WINTER OF THE DEPRESSION",
          body: "Business remains depressed and railroads continue to cut costs and wages. Many Northern business leaders fear that a political crisis will make the economy even worse, and want the election settled peacefully.",
          effects: { circulation: 7, awareness: 0, fatigue: 0 }
        }
      ],
      drift: {
        circulation: -3, awareness: -10, fatigue: 6,
        note: "Most Northerners want peace, a settled election, and economic recovery, more than they want to keep defending Southern Republicans."
      },
      happened: {
        paragraphs: [
          "The Electoral Commission voted 8–7, along party lines, to give every disputed electoral vote to Hayes. Southern Democrats in Congress agreed not to block the result, and Hayes was declared the winner on March 2, 1877, just days before Inauguration Day.",
          "This informal understanding is known as the Compromise of 1877. In April, Hayes ordered the federal troops guarding the statehouses in Columbia and New Orleans back to their barracks. Without that protection, the Republican governments of South Carolina and Louisiana collapsed, and Democrats controlled every former Confederate state.",
          "Federal soldiers did not leave the South entirely, but they would no longer be used to uphold Republican governments or protect Black voters. Historians still debate how formal the “bargain” was — some argue the outcome was coming anyway — but all agree that 1877 marked the end of Reconstruction."
        ],
        response: [
          { label: "Congress", text: "Created the Electoral Commission and accepted its verdict." },
          { label: "President", text: "Hayes promised to protect Black Southerners’ rights while ending federal support for Republican state governments." },
          { label: "Southern Democrats", text: "Accepted Hayes in exchange for “home rule.” Promises to respect Black rights were soon broken." }
        ],
        perspectives: [
          { who: "Freedpeople", text: "Saw the federal protection they had depended on disappear. Black voting, officeholding, and civil rights would be steadily stripped away in the following decades." },
          { who: "Northern Republicans", text: "Many believed the South should now govern itself and that the party’s future lay with business and economic growth." },
          { who: "Southern Democrats", text: "Celebrated “redemption” and the end of what they called federal occupation." }
        ],
        argument: {
          type: "Causation",
          text: "The end came through Northern politics: a disputed election, a Democratic House elected in the depression, and a Northern public that wanted peace and prosperity more than it wanted to keep defending Black Southerners’ rights."
        },
        sources: [
          {
            quote: "…he serves his party best who serves the country best.",
            cite: "President Rutherford B. Hayes, Inaugural Address, March 5, 1877",
            context: "Hayes presented the end of federal intervention as national healing. For Black Southerners, it meant losing federal protection."
          }
        ]
      }
    }
  ],

  /* ------------------------------------------------------------------ */
  epilogue: {
    dates: "July 1877",
    extra: "EXTRA!",
    headline: "GREAT STRIKE ON THE RAILROADS — FEDERAL TROOPS CALLED OUT",
    paragraphs: [
      "Three months after Hayes ended federal support for the last Republican governments in the South, a new crisis exploded in the North. In mid-July 1877, railroad workers in Martinsburg, West Virginia, walked off the job after the Baltimore & Ohio Railroad cut their wages. The strike spread along the rail lines to Baltimore, Pittsburgh, Chicago, St. Louis, and beyond.",
      "State militias fired on crowds; in Pittsburgh, rioters burned railroad property. At governors’ requests, President Hayes sent federal troops to restore order and keep the trains running. By most estimates, about 100 people were killed before the strike was put down in early August.",
      "The federal army that would no longer protect Black voters in the South was now deployed against striking workers in the North. Federal power had not disappeared. It had been redirected, toward protecting property and order in an industrializing economy."
    ],
    source: {
      quote: "The strikes have been put down by force; but now for the real remedy.",
      cite: "President Rutherford B. Hayes, diary entry, August 5, 1877",
      context: "Hayes went on to wonder whether education of the strikers and “judicious control of the capitalists” might prevent future strikes."
    },
    question: "What does the Great Railroad Strike suggest about where Northern leaders’ priorities had moved by 1877?"
  },

  /* ------------------------------------------------------------------ */
  ending: {
    title: "The Verdict of History",
    thesis: "Although Northern commitment to Reconstruction was already eroding before 1873 — because of racism, political scandal, Southern violence, and narrow Supreme Court rulings — the Panic of 1873 and the long depression that followed accelerated the retreat. Hard times redirected Northern voters’ attention to their own economic survival, cost Republicans the House in 1874, and made party leaders unwilling to risk further intervention in the South, leading directly to the Compromise of 1877.",

    sameEnding: "However you ran the Ledger, the story ended the same way: Hayes took office, the troops guarding the last Republican statehouses returned to their barracks, and Reconstruction was over. That isn’t a flaw in the game. It is the argument.",

    causation: [
      "The panic shifted the center of Northern politics from the South to money: currency, wages, unemployment, and debt.",
      "The depression helped Democrats win the House in 1874, which made new Reconstruction laws nearly impossible after 1875.",
      "Economic distress weakened Southern Republican governments, which were already in debt and blamed for high taxes.",
      "By 1875, Republican leaders treated intervention in the South as a political liability in the North (Mississippi, 1875)."
    ],

    complexity: [
      "The retreat began before the panic: the Liberal Republican revolt (1872), the Amnesty Act (1872), Colfax and *Slaughterhouse* (April 1873).",
      "Scandals (Crédit Mobilier, Salary Grab, Whiskey Ring, Belknap) made many Northerners distrust activist government of every kind.",
      "Northern racism, spread by widely read accounts like Pike’s *The Prostrate State*, led many to believe Black Southerners were unfit for self-government.",
      "The Supreme Court (*Slaughterhouse*, *Cruikshank*, *Reese*) narrowed federal power for constitutional reasons that had little to do with the economy.",
      "Southern Democrats’ organized violence was the direct cause of Republican collapse in many states; Northern retreat meant no one stopped it.",
      "Some historians (Heather Cox Richardson) argue that Northerners came to see Black Southerners’ demands as similar to labor’s demands: requests for special favors from government. The depression made that comparison more powerful."
    ],

    perspectives: [
      { who: "Freedpeople", text: "Fought to keep their rights through voting, officeholding, self-defense, and petitions. Their losses were the steepest: savings, political power, and eventually the vote itself." },
      { who: "Northern workers", text: "Were consumed by unemployment and wage cuts. In 1877 they faced the same federal army that had once protected Southern Republicans." },
      { who: "Northern Republicans", text: "Moved from Reconstruction to “sound money,” business growth, and sectional peace." },
      { who: "Democrats and Redeemers", text: "Used the depression, scandal, and violence to win back the House and the South, calling it “home rule.”" }
    ],

    couldChange: [
      "What your own readers knew, and how they remembered the events.",
      "Whether the violence at Colfax, Coushatta, Vicksburg, Clinton, and Hamburg was recorded and condemned.",
      "Small shifts in public pressure. Newspapers did shape opinion: Pike’s book is an example of the press pushing the North *away* from Reconstruction."
    ],
    couldNotChange: [
      "A worldwide financial crisis and a depression that lasted for years.",
      "Supreme Court rulings that limited federal power.",
      "Deep-seated racism among many Northern as well as Southern whites.",
      "The 1874 election results, driven by hard times across millions of households.",
      "Organized paramilitary violence on the ground in the South.",
      "Party leaders’ calculations about how to win the next election."
    ],
    structuralPoint: "The retreat from Reconstruction had structural causes: economic collapse, constitutional interpretation, party politics, and racism. No single editor, and perhaps no single politician, could have reversed it alone. But structure is not destiny: individuals made choices at every step — Grant in 1875, the Court in 1876, Hayes in 1877 — and those choices had consequences that lasted nearly a century.",

    reflection: [
      "To what extent did the Panic of 1873 cause the end of Reconstruction? What else would you need to include in a complete answer?",
      "Grant intervened in Louisiana in 1874 but refused Mississippi in 1875. What changed in between?",
      "Why might Northerners in 1877 accept using federal troops against strikers but not to protect Black voters?",
      "Which perspective in this game do you think is most often left out of popular memory of Reconstruction? Why?"
    ],

    timeline: [
      { date: "Apr 1873", text: "Colfax Massacre; *Slaughterhouse Cases*" },
      { date: "Sept 1873", text: "Jay Cooke & Co. fails; Panic of 1873 begins" },
      { date: "June 1874", text: "Freedman’s Savings Bank closes" },
      { date: "Sept 1874", text: "Battle of Liberty Place, New Orleans" },
      { date: "Nov 1874", text: "Democrats win the House of Representatives" },
      { date: "Jan 1875", text: "Specie Resumption Act" },
      { date: "Mar 1875", text: "Civil Rights Act of 1875" },
      { date: "Sept 1875", text: "Grant declines to send troops to Mississippi" },
      { date: "Mar 1876", text: "*United States v. Cruikshank*" },
      { date: "Nov 1876", text: "Disputed Hayes–Tilden election" },
      { date: "Mar 1877", text: "Hayes declared winner; Compromise of 1877" },
      { date: "Apr 1877", text: "Troops withdrawn from statehouses in South Carolina and Louisiana" },
      { date: "July 1877", text: "Great Railroad Strike; federal troops used against strikers" }
    ],

    closingSource: {
      quote: "This association of poverty with progress is the great enigma of our times.",
      cite: "Henry George, *Progress and Poverty* (1879)",
      context: "Written as the Long Depression ended. The question of who would benefit from American progress replaced the question of Reconstruction in Northern politics."
    }
  },

  /* ------------------------------------------------------------------ */
  /* CITATIONS — shown on citations.html and summarized on the final screen.
     Style: Chicago Manual of Style (bibliography form), the usual style for
     history papers. Each item:
       cite  full bibliography entry (*italics* allowed)
       use   where/how the game uses it
       url   optional link to a free online copy (shown as a link)
     Sections marked onFinalScreen also appear on the game's final screen. */
  citations: {
    title: "Works Cited",
    intro: "Every story, date, and quotation in *Front Page, 1873–1877* comes from the sources below. Quotations are short excerpts from public-domain documents; an ellipsis (…) marks words left out. The newspaper (*The Northern Ledger*), its editor, and the meters are fictional game devices. Citations follow the *Chicago Manual of Style* bibliography format.",
    sections: [
      {
        heading: "Primary Sources Quoted in the Game",
        onFinalScreen: true,
        items: [
          {
            cite: "Douglass, Frederick. *Life and Times of Frederick Douglass.* Hartford, CT: Park Publishing Co., 1881.",
            use: "Edition 3 (“married to a corpse,” on the Freedman’s Savings Bank)."
          },
          {
            cite: "Douglass, Frederick. “Looking the Republican Party Squarely in the Face: An Address Delivered in Cincinnati, Ohio, on June 14, 1876.” Frederick Douglass Papers Project, digital edition.",
            use: "Edition 7 (“What does it all amount to…”).",
            url: "https://frederickdouglasspapersproject.com/s/digitaledition/item/17976"
          },
          {
            cite: "George, Henry. *Progress and Poverty.* San Francisco: Wm. M. Hinton & Co., 1879.",
            use: "Final screen (“This association of poverty with progress…”)."
          },
          {
            cite: "Grant, Ulysses S. “Fifth Annual Message,” December 1, 1873. The American Presidency Project, edited by Gerhard Peters and John T. Woolley.",
            use: "Edition 2 (revenues fell “owing to the general panic”).",
            url: "https://www.presidency.ucsb.edu/documents/fifth-annual-message-3"
          },
          {
            cite: "Hayes, Rutherford B. Diary entry, August 5, 1877. In *Diary and Letters of Rutherford Birchard Hayes*, edited by Charles Richard Williams. Vol. 3. Columbus: Ohio State Archaeological and Historical Society, 1924.",
            use: "Epilogue (“The strikes have been put down by force…”)."
          },
          {
            cite: "Hayes, Rutherford B. “Inaugural Address,” March 5, 1877. The American Presidency Project, edited by Gerhard Peters and John T. Woolley.",
            use: "Edition 8 (“he serves his party best who serves the country best”).",
            url: "https://www.presidency.ucsb.edu/documents/inaugural-address-38"
          },
          {
            cite: "Pierrepont, Edwards, to Adelbert Ames, September 14, 1875 (quoting President Ulysses S. Grant). Quoted in Eric Foner, *Reconstruction: America’s Unfinished Revolution, 1863–1877*. New York: Harper & Row, 1988.",
            use: "Edition 6 (“The whole public are tired out…”)."
          },
          {
            cite: "Sheridan, Philip H., to William W. Belknap, telegram, January 1875. Reprinted in newspapers nationwide, January 1875. Chronicling America: Historic American Newspapers, Library of Congress.",
            use: "Edition 4 (“If Congress would pass a bill declaring them banditti…”).",
            url: "https://chroniclingamerica.loc.gov/"
          },
          {
            cite: "*Slaughter-House Cases*, 83 U.S. 36 (1873).",
            use: "Edition 1 (Justice Miller on national vs. state citizenship)."
          },
          {
            cite: "*United States v. Cruikshank*, 92 U.S. 542 (1876).",
            use: "Edition 7 (Chief Justice Waite: the amendment “adds nothing to the rights of one citizen as against another”)."
          },
          {
            cite: "U.S. Congress. An Act to Protect All Citizens in Their Civil and Legal Rights (Civil Rights Act of 1875). Ch. 114, 18 Stat. 335 (1875).",
            use: "Edition 5 (text of Section 1)."
          }
        ]
      },
      {
        heading: "Other Primary Sources Referenced",
        items: [
          { cite: "Coinage Act of 1873. Ch. 131, 17 Stat. 424 (1873).", use: "Edition 1 story card." },
          { cite: "Enforcement Act of 1870. Ch. 114, 16 Stat. 140 (1870).", use: "Edition 1; glossary." },
          { cite: "Specie Payment Resumption Act. Ch. 15, 18 Stat. 296 (1875).", use: "Edition 4 story card." },
          { cite: "*United States v. Reese*, 92 U.S. 214 (1876).", use: "Edition 7, “What Actually Happened.”" },
          { cite: "*Civil Rights Cases*, 109 U.S. 3 (1883).", use: "Edition 5, “What Actually Happened.”" },
          { cite: "Pike, James S. *The Prostrate State: South Carolina under Negro Government.* New York: D. Appleton and Company, 1874.", use: "Edition 3 story card, cited as an example of Northern press bias. Not quoted." }
        ]
      },
      {
        heading: "Secondary Sources",
        onFinalScreen: true,
        items: [
          { cite: "Foner, Eric. *Reconstruction: America’s Unfinished Revolution, 1863–1877.* New York: Harper & Row, 1988.", use: "Overall narrative; causation and complexity argument; Mississippi 1875." },
          { cite: "Lane, Charles. *The Day Freedom Died: The Colfax Massacre, the Supreme Court, and the Betrayal of Reconstruction.* New York: Henry Holt, 2008.", use: "Colfax Massacre and *Cruikshank*." },
          { cite: "Lemann, Nicholas. *Redemption: The Last Battle of the Civil War.* New York: Farrar, Straus and Giroux, 2006.", use: "White League, Vicksburg, and the Mississippi Plan." },
          { cite: "Peskin, Allan. “Was There a Compromise of 1877?” *Journal of American History* 60, no. 1 (1973).", use: "Historians’ debate over the Compromise of 1877." },
          { cite: "Richardson, Heather Cox. *The Death of Reconstruction: Race, Labor, and Politics in the Post–Civil War North, 1865–1901.* Cambridge, MA: Harvard University Press, 2001.", use: "Argument linking Northern views of Black Southerners and striking workers." },
          { cite: "White, Richard. *The Republic for Which It Stands: The United States during Reconstruction and the Gilded Age, 1865–1896.* New York: Oxford University Press, 2017.", use: "Panic of 1873, Long Depression, and the Great Railroad Strike." },
          { cite: "Woodward, C. Vann. *Reunion and Reaction: The Compromise of 1877 and the End of Reconstruction.* Boston: Little, Brown, 1951.", use: "The Compromise of 1877." }
        ]
      },
      {
        heading: "Online Reference Sources",
        items: [
          { cite: "Federal Reserve Bank of New York. “Crisis Chronicles: The Long Depression and the Panic of 1873.” *Liberty Street Economics*, February 2016.", use: "Panic of 1873 and the Long Depression.", url: "https://libertystreeteconomics.newyorkfed.org/2016/02/crisis-chronicles-the-long-depression-and-the-panic-of-1873/" },
          { cite: "Office of the Comptroller of the Currency. “Freedman’s Savings Bank.” OCC history.", use: "Freedman’s Bank depositors and losses.", url: "https://occ.gov/about/what-we-do/history/freedman-savings-bank.html" },
          { cite: "U.S. Department of the Treasury. “Freedman’s Bank Demise.”", use: "Freedman’s Bank closing; Douglass’s role.", url: "https://home.treasury.gov/about/history/freedmans-bank-building/freedmans-bank-demise" },
          { cite: "Teaching American History. “United States v. Cruikshank.”", use: "Text of the *Cruikshank* opinion.", url: "https://teachingamericanhistory.org/document/united-states-v-cruikshank/" },
          { cite: "Teaching American History. “Annual Message to Congress (1873).”", use: "Text of Grant’s 1873 message.", url: "https://teachingamericanhistory.org/document/state-of-the-union-address-75/" },
          { cite: "Lawfare. “American Troops at the Polls: A History.”", use: "Grant administration’s refusal to send troops to Mississippi, 1875.", url: "https://www.lawfaremedia.org/article/american-troops-at-the-polls--a-history" }
        ]
      },
      {
        heading: "Fonts",
        items: [
          { cite: "Old Standard TT, Playfair Display, and UnifrakturMaguntia typefaces. Google Fonts. SIL Open Font License.", use: "Newspaper typography (optional; the game falls back to Georgia when offline).", url: "https://fonts.google.com/" }
        ]
      }
    ]
  },

  /* Editor profiles shown at the end, chosen by game.js from your choices. */
  profiles: {
    crusader: {
      title: "The Crusading Editor",
      text: "You kept the South on your front page even as your readers grew tired of it. Northern papers like yours existed, and they kept a record that historians still use. But your circulation suffered, and your readers were a minority."
    },
    business: {
      title: "The Business-Page Editor",
      text: "You gave your readers what hard times made them want: news about banks, wages, and scandal. Your paper thrived. In this you were like much of the Northern press, and like the Northern public, whose attention moved away from the South."
    },
    balanced: {
      title: "The Balancing Editor",
      text: "You tried to cover both the depression and the South. Like many Republican editors of the era, you found that a limited front page forced hard trade-offs, and that the trade-offs got harder every year."
    }
  }
};
