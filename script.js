/* Study Command Center — planner template and progress sync directly to Firebase Realtime Database. */
const $ = (id) => document.getElementById(id);
const DAY_MS = 86400000;
const SUBJECTS = {
  acc: {name:'Accountancy', short:'ACC', marks:'80 theory + 20 project', target:'75+/80 theory · 20/20 project', color:'silver'},
  eco: {name:'Economics', short:'ECO', marks:'80 theory + 20 project', target:'75+/80 theory · 20/20 project', color:'silver'},
  bst: {name:'Business Studies', short:'BST', marks:'80 theory + 20 project', target:'75+/80 theory · 20/20 project', color:'silver'}
};
const DEFAULT_START_DATE = '2026-12-07';
let ROADMAPS = {"acc":{"1":{"title":"Accounting Basics","detail":"Accounting equation, assets, liabilities, capital, drawings, income, expenses"},"2":{"title":"Debit and Credit","detail":"Golden rules, modern approach, journal entries, ledger posting"},"3":{"title":"Basic Accounts","detail":"Trial balance, Profit and Loss Account, Balance Sheet, capital account"},"4":{"title":"Foundation Practice","detail":"Basic journal questions, ledger, trial balance and error identification"},"5":{"title":"Partnership Basics","detail":"Meaning, features, Partnership Deed, Indian Partnership Act 1932, provisions in absence of deed"},"6":{"title":"Capital Accounts","detail":"Fixed Capital Method, Fluctuating Capital Method, Capital Account, Current Account"},"7":{"title":"Profit Appropriation","detail":"P&L Appropriation Account, interest on capital, drawings, partner salary, commission, interest on partner's loan, guarantee of profit"},"8":{"title":"Past Adjustments","detail":"Rectification of past adjustments, omitted items, adjustment journal entries, complete numerical practice"},"9":{"title":"Goodwill Basics","detail":"Meaning, nature, factors affecting goodwill, need for valuation"},"10":{"title":"Valuation Methods","detail":"Average Profit Method, Super Profit Method, Capitalisation Method"},"11":{"title":"Goodwill Practice","detail":"Adjusted profits, abnormal items, valuation numericals, adjustment through partners' capital/current accounts"},"12":{"title":"Ratio Calculation","detail":"Old ratio, new ratio, sacrificing ratio, gaining ratio"},"13":{"title":"Accounting Adjustments","detail":"Goodwill treatment, accumulated profits, reserves, accumulated losses"},"14":{"title":"Revaluation","detail":"Revaluation Account, reassessment of assets and liabilities, revised Balance Sheet, mixed numericals"},"15":{"title":"Admission Basics","detail":"New partner, new ratio, sacrificing ratio, goodwill adjustment"},"16":{"title":"Goodwill Treatment","detail":"Premium method, goodwill adjustments, hidden goodwill, relevant AS 26 treatment"},"17":{"title":"Revaluation","detail":"Increase/decrease in assets, liabilities, unrecorded assets and liabilities, Revaluation Account"},"18":{"title":"Reserves and Capital","detail":"Accumulated profits/losses, reserves, capital adjustment, cash brought in or withdrawn"},"19":{"title":"Final Accounts","detail":"Partners' capital/current accounts, Balance Sheet after admission, comprehensive questions"},"20":{"title":"Retirement Basics","detail":"New ratio, gaining ratio, goodwill treatment"},"21":{"title":"Adjustments","detail":"Revaluation of assets and liabilities, reserves, accumulated profits and losses"},"22":{"title":"Capital Settlement","detail":"Capital adjustment, retiring partner's loan account, payment and settlement"},"23":{"title":"Death of Partner","detail":"Deceased partner's share of profit till date of death, time basis, sales basis, capital account, executor's account"},"24":{"title":"Comprehensive Practice","detail":"Retirement and death combined questions, Balance Sheet, loan and executor accounts"},"25":{"title":"Dissolution Basics","detail":"Meaning, types, dissolution of partnership vs firm, Realisation Account format"},"26":{"title":"Realisation Account","detail":"Transfer of assets and liabilities, realisation of assets, settlement of liabilities"},"27":{"title":"Special Treatments","detail":"Unrecorded assets/liabilities, expenses, assets taken over by partners, liabilities taken over by partners"},"28":{"title":"Final Settlement","detail":"Partners' Capital Accounts, Cash/Bank Account, complete dissolution questions"},"29":{"title":"Share Capital Basics","detail":"Features and types of companies, meaning of shares, equity shares, preference shares, types of share capital, issue at par and premium"},"30":{"title":"Issue of Shares","detail":"Application, allotment, calls, oversubscription, undersubscription, pro-rata allotment"},"31":{"title":"Advanced Share Entries","detail":"Calls in advance, calls in arrears (excluding interest), issue for consideration other than cash"},"32":{"title":"Forfeiture and Reissue","detail":"Forfeiture, reissue, Capital Reserve, Balance Sheet disclosure, private placement, ESOP, sweat equity"},"33":{"title":"Debenture Basics","detail":"Meaning, types, issue at par, premium and discount, issue for consideration other than cash"},"34":{"title":"Advanced Treatment","detail":"Collateral security, interest on debentures, terms of redemption, writing off discount/loss on issue, Balance Sheet treatment"},"35":{"title":"Company Financial Statements","detail":"Meaning, nature, uses, Balance Sheet, Statement of Profit and Loss, Schedule III, major and minor headings"},"36":{"title":"Financial Statement Analysis","detail":"Meaning, objectives, importance, limitations, Comparative Statements, Common Size Statements, formats and calculations"},"37":{"title":"Ratio Fundamentals","detail":"Meaning, objectives, advantages, classification, formula notebook, Liquidity Ratios: Current Ratio and Quick Ratio"},"38":{"title":"Solvency Ratios","detail":"Debt-Equity Ratio, Total Assets to Debt Ratio, Proprietary Ratio, Interest Coverage Ratio, Debt to Capital Employed Ratio"},"39":{"title":"Activity Ratios","detail":"Inventory Turnover, Trade Receivables Turnover, Trade Payables Turnover, Fixed Asset Turnover, Net Asset Turnover, Working Capital Turnover"},"40":{"title":"Profitability Ratios","detail":"Gross Profit Ratio, Operating Ratio, Operating Profit Ratio, Net Profit Ratio, Return on Investment, interpretation and adjustment-based questions"},"41":{"title":"Introduction","detail":"Meaning, objectives, benefits, Cash and Cash Equivalents, Operating, Investing and Financing Activities"},"42":{"title":"Operating Activities","detail":"Indirect Method, profit before tax, non-cash items, non-operating items, working capital changes"},"43":{"title":"Investing and Financing","detail":"Purchase/sale of assets, investments, issue of shares/debentures, dividend, interest and tax adjustments"},"44":{"title":"Complete Cash Flow","detail":"Depreciation, profit/loss on sale, tax, dividend, working capital adjustments, complete Balance Sheet-based questions"},"45":{"title":"Project File and Viva","detail":"Project file: 12 marks. Viva voce: 8 marks. Complete/check the file, revise important concepts, prepare presentation and viva questions. If school project is already complete, use this day for additional numerical practice."},"46":{"title":"Partnership Fundamentals + Goodwill + Change in Ratio","detail":"Mixed numerical test"},"47":{"title":"Admission + Retirement + Death","detail":"Complete long questions"},"48":{"title":"Dissolution + Share Capital + Debentures","detail":"Journal entries and comprehensive questions"},"49":{"title":"Complete syllabus examination","detail":"Official 2026–27 Sample Paper, timed 3-hour attempt"},"50":{"title":"Sample Paper Analysis","detail":"Marking scheme, wrong answers, weak concepts, formulas, final corrections"}},"eco":{"1":{"title":"Introduction to Macroeconomics and Basic Concepts","detail":"Topics:\nMeaning of Macroeconomics.\nScope and importance of Macroeconomics.\nConsumption goods.\nCapital goods.\nFinal goods.\nIntermediate goods.\nConsumer goods vs capital goods.\nStock and Flow variables.\nGross Investment.\nDepreciation.\nNet Investment.\nSubtopic understanding:\nFinal goods aur intermediate goods mein difference.\nCapital goods aur consumer durable goods ka difference.\nStock aur flow variables with examples.\nGross investment aur net investment ka relationship.\nDepreciation ka meaning aur importance.\nPractice: 15–20 conceptual MCQs and classification-based questions."},"2":{"title":"Circular Flow of Income","detail":"Topics:\nMeaning of circular flow of income.\nTwo-sector economy.\nHouseholds.\nFirms.\nReal flow.\nMoney flow.\nFactor services.\nFactor payments.\nConsumption expenditure.\nProduction and income relationship.\nSubtopics:\nHouseholds provide land, labour, capital and entrepreneurship.\nFirms pay rent, wages, interest and profit.\nHouseholds purchase goods and services.\nFirms receive consumption expenditure.\nReal flow vs money flow.\nTwo-sector circular flow diagram.\nPractice: Draw and explain the complete circular flow diagram independently."},"3":{"title":"National Income Measurement: Value Added Method","detail":"Topics:\nProduction method.\nValue Added Method.\nGross Value Added.\nValue of Output.\nIntermediate Consumption.\nGross Value Added at Market Price.\nNet Value Added.\nSubtopics:\nCalculation of value of output.\nCalculation of intermediate consumption.\nGross Value Added.\nNet Value Added.\nPrecautions while calculating national income.\nTreatment of intermediate and final goods.\nAvoiding double counting.\nNumerical Practice: Minimum 8–10 questions, including adjustment-based questions."},"4":{"title":"Income Method","detail":"Topics:\nMeaning of Income Method.\nFactor incomes.\nCompensation of employees.\nRent.\nInterest.\nProfit.\nMixed income of self-employed.\nOperating surplus.\nNet factor income from abroad.\nSubtopics:\nComponents of factor income.\nInclusion and exclusion of transfer payments.\nDomestic income vs national income.\nFactor income vs non-factor income.\nPrecautions of Income Method.\nNumerical Practice: 8–10 questions with different missing components."},"5":{"title":"Expenditure Method","detail":"Topics:\nMeaning of Expenditure Method.\nPrivate Final Consumption Expenditure.\nGovernment Final Consumption Expenditure.\nGross Domestic Capital Formation.\nGross Fixed Capital Formation.\nChange in Stock.\nNet Exports.\nNet Investment.\nFinal Expenditure.\nSubtopics:\nClassification of expenditure.\nCalculation of GDP at Market Price.\nTreatment of exports and imports.\nTreatment of change in stocks.\nPrecautions of Expenditure Method.\nNumerical Practice: 8–10 questions."},"6":{"title":"National Income Aggregates and GDP","detail":"Topics:\nGDP.\nGNP.\nNDP.\nNNP.\nMarket Price.\nFactor Cost.\nNet Indirect Taxes.\nNet Factor Income from Abroad.\nNominal GDP.\nReal GDP.\nGDP Deflator.\nImportant subtopics:\nDomestic vs National.\nGross vs Net.\nMarket Price vs Factor Cost.\nReal GDP vs Nominal GDP.\nGDP Deflator calculation.\nConversion between different national income aggregates.\nFormula Notebook:\nAll formulas, conversions and adjustments ko ek jagah compile karna hai."},"7":{"title":"National Income Complete Revision","detail":"Topics:\nAll three methods.\nAll aggregates.\nGDP Deflator.\nGDP and Welfare.\nConceptual differences.\nPrecautions.\nMixed numerical questions.\nTest:\n15 MCQs.\n5 numerical questions.\n2 short-answer questions.\n1 long numerical question.\nCompletion target: National Income ke questions mein method identify karne aur correct adjustment lagane mein confidence hona chahiye.\nPHASE 2 – Money and Banking\nDays 8–10 | 3 Days | 6 Marks\nRe: Money creation flow charts\ngroups.google.com"},"8":{"title":"Money and Money Supply","detail":"Topics:\nMeaning of Money.\nFunctions of Money.\nMedium of Exchange.\nMeasure of Value.\nStore of Value.\nStandard of Deferred Payments.\nMoney Supply.\nCurrency held by the public.\nNet demand deposits held by commercial banks.\nSubtopics:\nBarter system.\nDouble coincidence of wants.\nDifficulties of barter system.\nHow money solves barter problems.\nFunctions of money with examples.\nComponents of money supply.\nPractice: Conceptual MCQs, assertion-reason and difference-based questions."},"9":{"title":"Money Creation by Commercial Banks","detail":"Topics:\nCommercial Banking System.\nPrimary Deposits.\nBank Reserves.\nCash Reserve Ratio.\nCredit Creation.\nMoney Multiplier.\nSubtopics:\nHow banks create credit.\nRole of reserves.\nRole of CRR.\nCredit creation mechanism.\nRelationship between CRR and credit creation.\nMoney multiplier calculations.\nNumerical Practice: 8–10 questions."},"10":{"title":"Central Bank and RBI","detail":"Topics:\nMeaning of Central Bank.\nReserve Bank of India.\nBank of Issue.\nGovernment's Bank.\nBanker's Bank.\nController of Credit.\nCredit Control Instruments:\nBank Rate.\nCash Reserve Ratio (CRR).\nStatutory Liquidity Ratio (SLR).\nRepo Rate.\nReverse Repo Rate.\nOpen Market Operations.\nMargin Requirement.\nSubtopics:\nQuantitative vs qualitative instruments.\nExpansionary monetary policy.\nContractionary monetary policy.\nImpact on money supply and credit.\nImpact of RBI action on aggregate demand.\nDay-end test: Money and Banking complete chapter test.\nPHASE 3 – Determination of Income and Employment\nDays 11–16 | 6 Days | 12 Marks\nWhat is effective demand? explain with the help of diagram how it is decided by the agreegate demand and - Brainly.in\nInvestment Multiplier | Working of Investment Multiplier - Khan Study\nWhat is Excess Demand? - GeeksforGeeks\n6\nYe Macroeconomics ka highest-weightage chapter hai. Isko sirf theory se nahi, numerical practice se prepare karna hai."},"11":{"title":"Aggregate Demand","detail":"Topics:\nMeaning of Aggregate Demand.\nAggregate Demand in a two-sector economy.\nConsumption.\nInvestment.\nComponents of AD.\nAutonomous Investment.\nInduced Consumption.\nRelationship between Income and AD.\nSubtopics:\nConsumption expenditure.\nInvestment expenditure.\nAD schedule.\nAD curve.\nMovement along AD curve.\nChanges in AD.\nPlanned and unplanned changes in inventories."},"12":{"title":"Consumption and Saving Functions","detail":"Topics:\nConsumption Function.\nSaving Function.\nAverage Propensity to Consume (APC).\nMarginal Propensity to Consume (MPC).\nAverage Propensity to Save (APS).\nMarginal Propensity to Save (MPS).\nSubtopics:\nAutonomous consumption.\nInduced consumption.\nConsumption function equation.\nSaving function equation.\nAPC and MPC calculations.\nAPS and MPS calculations.\nRelationships between APC, MPC, APS and MPS.\nImportant relationships:\nAPC + APS = 1.\nMPC + MPS = 1.\nPractice: 8–12 numericals and relationship-based questions."},"13":{"title":"Equilibrium Level of Income","detail":"Topics:\nEquilibrium Output.\nEquilibrium Income.\nAggregate Demand and Aggregate Supply.\nAD = AS approach.\nSaving-Investment approach.\nEx-Ante Saving.\nEx-Ante Investment.\nInventory Changes.\nSubtopics:\nEquilibrium determination.\nUnderemployment equilibrium.\nAdjustment mechanism.\nPlanned investment and actual investment.\nIncrease and decrease in equilibrium income.\nPractice: Graphical and numerical equilibrium questions."},"14":{"title":"Investment Multiplier","detail":"Topics:\nMeaning of Investment Multiplier.\nMultiplier Mechanism.\nRelationship between MPC and Multiplier.\nRelationship between MPS and Multiplier.\nChange in Investment.\nChange in Income.\nSubtopics:\nFormula of multiplier.\nCalculation using MPC.\nCalculation using MPS.\nChange in investment.\nChange in equilibrium income.\nMultiplier mechanism through successive rounds of expenditure.\nNumerical Practice: 10–12 questions."},"15":{"title":"Full Employment, Excess Demand and Deficient Demand","detail":"Topics:\nFull Employment.\nInvoluntary Unemployment.\nExcess Demand.\nDeficient Demand.\nInflationary Gap.\nDeflationary Gap.\nSubtopics:\nFull employment equilibrium.\nEquilibrium below full employment.\nCauses of excess demand.\nCauses of deficient demand.\nEffects on output.\nEffects on employment.\nEffects on general price level.\nDiagram-based interpretation."},"16":{"title":"Measures to Correct Excess and Deficient Demand","detail":"Topics:\nFiscal Measures.\nMonetary Measures.\nGovernment Expenditure.\nTaxation.\nMoney Supply.\nCredit Availability.\nRBI Policy.\nSubtopics:\nHow government spending corrects deficient demand.\nHow taxes affect aggregate demand.\nHow RBI changes money supply.\nHow credit control affects investment.\nCorrecting excess demand.\nCorrecting deficient demand.\nFinal Chapter Test:\n15 MCQs.\n5 numerical problems.\n2 diagram-based questions.\n2 application-based answers.\n1 complete case study.\nPHASE 4 – Government Budget and the Economy\nDays 17–19 | 3 Days | 6 Marks\nThe Government Budget and the Economy · Philoid\nphiloid.com"},"17":{"title":"Government Budget Basics","detail":"Topics:\nMeaning of Government Budget.\nObjectives of Government Budget.\nAllocation of Resources.\nRedistribution of Income.\nEconomic Stability.\nEconomic Growth.\nPublic Welfare.\nSubtopics:\nRevenue Receipts.\nCapital Receipts.\nTax Revenue.\nNon-Tax Revenue.\nBorrowings.\nRecovery of Loans.\nDisinvestment.\nPractice: Classification-based MCQs and short answers."},"18":{"title":"Government Expenditure and Budget Deficits","detail":"Topics:\nRevenue Expenditure.\nCapital Expenditure.\nBalanced Budget.\nSurplus Budget.\nDeficit Budget.\nRevenue Deficit.\nFiscal Deficit.\nPrimary Deficit.\nImportant formulas:\n\\[ Revenue\\ Deficit = RE - RR \\]\n\\[ Fiscal\\ Deficit = TE - (RR + NDCR) \\]\n\\[ Primary\\ Deficit = Fiscal\\ Deficit - Interest\\ Payments \\]\nWhere:\nRE = Revenue Expenditure\nRR = Revenue Receipts\nTE = Total Expenditure\nNDCR = Non-debt Creating Capital Receipts\nPractice: Formula-based numericals and receipt/expenditure classification."},"19":{"title":"Complete Budget Revision","detail":"Topics:\nComplete budget classification.\nRevenue and capital items.\nAll three deficits.\nNumerical questions.\nBudget objectives.\nCase-based questions.\nTest: 15 MCQs + 5 numericals + 3 written answers.\nPHASE 5 – Balance of Payments\nDays 20–22 | 3 Days | 6 Marks\nBalance of Payment (BOP) Meaning, Types, Formula, Surplus & Deficit\ntestbook.com"},"20":{"title":"Balance of Payments Account","detail":"Topics:\nMeaning of Balance of Payments.\nComponents of Balance of Payments.\nCurrent Account.\nCapital Account.\nBalance of Trade.\nBalance of Payments Surplus.\nBalance of Payments Deficit.\nSubtopics:\nExport of goods.\nImport of goods.\nServices.\nIncome receipts and payments.\nTransfers.\nForeign investments.\nLoans and borrowings.\nCredit items and debit items.\nPractice: Transaction classification and credit/debit questions."},"21":{"title":"Foreign Exchange Rate","detail":"Topics:\nMeaning of Foreign Exchange.\nForeign Exchange Market.\nDemand for Foreign Currency.\nSupply of Foreign Currency.\nExchange Rate.\nDetermination of Exchange Rate.\nSubtopics:\nDemand curve of foreign currency.\nSupply curve of foreign currency.\nEquilibrium exchange rate.\nEffect of changes in demand and supply.\nAppreciation and depreciation concepts."},"22":{"title":"Exchange Rate Systems","detail":"Topics:\nFixed Exchange Rate.\nFlexible Exchange Rate.\nManaged Floating Exchange Rate.\nSubtopics:\nMeaning of fixed exchange rate.\nMeaning of flexible exchange rate.\nMerits and demerits of both systems.\nDetermination under free market forces.\nRole of the Central Bank.\nManaged floating system.\nFinal Test: Complete Balance of Payments unit with diagrams, MCQs and application-based questions.\nPART B – INDIAN ECONOMIC DEVELOPMENT\n40 Marks | Days 23–44\nIs section mein conceptual clarity, NCERT reading, keywords, examples, comparisons aur answer-writing sab important hain.\nPHASE 6 – Development Experience (1947–90) and Economic Reforms Since 1991\nDays 23–28 | 6 Days | 12 Marks\nThe Planting & Manufacture of Indigo in India by French photographer Oscar Mallitte - Allahabad, 1877 - Old Indian Photos\nआधुनिक भारत के निर्माता पंडित नेहरू के वे 5 फैसले जिन्होंने बदल दी देश की तस्वीर\nNew Economic Policy 1991: Reforms & Impact\n9"},"23":{"title":"Indian Economy on the Eve of Independence","detail":"Topics:\nState of Indian Economy before Independence.\nColonial Rule.\nAgricultural Sector.\nIndustrial Sector.\nForeign Trade.\nInfrastructure.\nSubtopics:\nLow agricultural productivity.\nZamindari System.\nCommercialisation of Agriculture.\nDecline of handicrafts.\nLimited industrial development.\nColonial trade policies.\nDrain of wealth.\nRailways and infrastructure."},"24":{"title":"Demographic and Economic Conditions","detail":"Topics:\nDemographic Condition.\nOccupational Structure.\nInfrastructure.\nNational Income Condition.\nPer Capita Income.\nEconomic Backwardness.\nSubtopics:\nLow literacy.\nHigh mortality.\nLow life expectancy.\nUnequal occupational distribution.\nAgricultural dependence.\nInfrastructure under British rule.\nMain problems inherited at independence.\nPractice: Short answers, source-based MCQs and assertion-reason questions."},"25":{"title":"Indian Economic System and Five-Year Plans","detail":"Topics:\nIndian Economic System.\nPlanning.\nFive-Year Plans.\nCommon Goals of Five-Year Plans.\nFour important goals:\nGrowth.\nModernisation.\nSelf-Reliance.\nEquity.\nSubtopics:\nMeaning of economic planning.\nImportance of planning.\nRole of the state.\nGrowth vs equity.\nModernisation of production.\nSelf-reliance and reduced dependence on imports."},"26":{"title":"Agriculture During 1950–1990","detail":"Topics:\nAgriculture Policies.\nInstitutional Reforms.\nLand Reforms.\nNew Agricultural Strategy.\nGreen Revolution.\nSubtopics:\nAbolition of intermediaries.\nTenancy reforms.\nLand ceilings.\nConsolidation of land holdings.\nModern farming techniques.\nHYV seeds.\nIrrigation.\nChemical fertilisers.\nAgricultural productivity.\nBenefits and limitations of Green Revolution."},"27":{"title":"Industrial Development and Foreign Trade","detail":"Topics:\nIndustrial Policy Resolution 1956.\nPublic Sector.\nPrivate Sector.\nSmall Scale Industries.\nForeign Trade.\nImport Substitution.\nSubtopics:\nIndustrialisation after independence.\nRole of public sector.\nIPR 1956 classification.\nSSI – role and importance.\nSmall scale industries and employment.\nProtection of domestic industries.\nImport substitution policy.\nBenefits and problems of industrial policy."},"28":{"title":"Economic Reforms Since 1991","detail":"Very important\nTopics:\nEconomic Crisis of 1991.\nNew Economic Policy.\nLiberalisation.\nPrivatisation.\nGlobalisation.\nDemonetisation.\nGoods and Services Tax (GST).\nSubtopics:\nLiberalisation\nRemoving unnecessary restrictions.\nIndustrial deregulation.\nFinancial sector reforms.\nTax reforms.\nPrivatisation\nMeaning.\nDisinvestment.\nRole of private sector.\nAdvantages and limitations.\nGlobalisation\nIntegration of domestic economy with world economy.\nForeign trade.\nForeign investment.\nMultinational corporations.\nAppraisal of LPG Reforms\nPositive effects.\nNegative effects.\nImpact on agriculture.\nImpact on industry.\nImpact on employment.\nImpact on foreign trade.\nAdditional prescribed concepts:\nDemonetisation.\nGST.\nMeaning and economic implications.\nChapter Test: Entire Unit 6 with chronology, MCQs, differences and long answers.\nPHASE 7 – Human Capital Formation in India\nDays 29–31 | 3 Days\nInfographic Human Capital Formation in India - Economics Class 12 - Commerce\nedurev.in"},"29":{"title":"Human Capital Formation","detail":"Topics:\nMeaning of Human Capital.\nHuman Capital Formation.\nPeople as a Resource.\nHuman Capital vs Physical Capital.\nHuman Capital and Economic Growth.\nSubtopics:\nEducation and productivity.\nSkill development.\nHuman capabilities.\nContribution of educated workers.\nRole of human capital in economic development."},"30":{"title":"Role of Education in Economic Development","detail":"Topics:\nEducation Sector in India.\nImportance of Education.\nEconomic Returns from Education.\nSocial Benefits of Education.\nSubtopics:\nEducation and productivity.\nEducation and employment.\nEducation and innovation.\nEducation and economic growth.\nDevelopment of primary, secondary and higher education.\nGrowth of education sector in India.\nEducational opportunities and access."},"31":{"title":"Human Capital Complete Revision","detail":"Topics:\nHuman capital formation.\nRole in economic development.\nEducation sector growth.\nImportant definitions.\nConceptual differences.\nNCERT-based questions.\nPractice:\n15 MCQs.\n5 short answers.\n2 long answers.\n1 case-based question.\nPHASE 8 – Rural Development\nDays 32–34 | 3 Days\nSHGs show the way to bridge India’s learning divide | Hindustan Times\nAgriculture Infrastructure Fund (AIF) 2026 — ₹1 Lakh Crore, 3% Interest, CGTMSE | Ask Kisan\nGujarat Govt Plans to Push for Organic Farming through School Text-Books\n10"},"32":{"title":"Rural Credit and Agricultural Marketing","detail":"Topics:\nMeaning of Rural Development.\nRural Credit.\nInstitutional Sources of Credit.\nNon-Institutional Sources.\nAgricultural Marketing.\nSubtopics:\nRural finance.\nMoneylenders and traditional credit.\nCooperative credit.\nCommercial banks.\nRegional Rural Banks.\nSelf Help Groups.\nMarketing infrastructure.\nAgricultural marketing problems.\nRole of cooperatives."},"33":{"title":"Agricultural Diversification","detail":"Topics:\nMeaning of Diversification.\nCrop Diversification.\nNon-Farm Employment.\nAnimal Husbandry.\nFisheries.\nHorticulture.\nSubtopics:\nImportance of diversification.\nReducing dependence on agriculture.\nAlternative income sources.\nAllied agricultural activities.\nRural livelihood opportunities.\nBenefits of non-farm employment."},"34":{"title":"Organic Farming and Rural Development","detail":"Topics:\nMeaning of Organic Farming.\nFeatures of Organic Farming.\nBenefits.\nLimitations.\nSustainable Agricultural Practices.\nComplete Rural Development.\nSubtopics:\nOrganic inputs.\nChemical-free farming.\nSoil fertility.\nEnvironmental benefits.\nMarketing challenges.\nProductivity and income implications.\nRural credit and marketing revision.\nTest: Entire Rural Development chapter.\nPHASE 9 – Employment: Growth, Informalisation and Other Issues\nDays 35–38 | 4 Days\nIndia's Job Quality Crisis: UPSC Current Affairs\niasgyan.in"},"35":{"title":"Understanding Employment","detail":"Topics:\nMeaning of Employment.\nWorkers.\nWorkforce.\nLabour Force.\nWorker Population Ratio.\nWorkforce Participation.\nEmployment Growth.\nSubtopics:\nWho is a worker?\nSelf-employed persons.\nRegular salaried employees.\nCasual wage labourers.\nChanges in employment structure.\nWorkforce distribution."},"36":{"title":"Formal and Informal Sectors","detail":"Topics:\nFormal Sector.\nInformal Sector.\nFormal Employment.\nInformal Employment.\nOrganised and Unorganised Sector.\nSubtopics:\nCharacteristics of formal sector.\nCharacteristics of informal sector.\nEmployment security.\nSocial security benefits.\nWorking conditions.\nInformalisation of workforce.\nChanges in workforce participation."},"37":{"title":"Unemployment and Employment Problems","detail":"Topics:\nUnemployment.\nDisguised Unemployment.\nSeasonal Unemployment.\nEducated Unemployment.\nUnderemployment.\nJobless Growth.\nEmployment Challenges.\nSubtopics:\nUnemployment in rural areas.\nUnemployment in urban areas.\nAgricultural dependence.\nInformal employment.\nProblems of workers.\nGender differences in employment participation."},"38":{"title":"Employment Policies and Complete Revision","detail":"Topics:\nEmployment Generation.\nEmployment Policies.\nFormalisation.\nGovernment Initiatives.\nEmployment Growth.\nProblems and Solutions.\nSubtopics:\nImportance of job creation.\nEmployment opportunities.\nSkill development.\nOrganised employment.\nPolicies to improve employment.\nWorkforce participation and sector-wise changes.\nTest: MCQs + case studies + 3-mark and 6-mark answers.\nPHASE 10 – Sustainable Economic Development\nDays 39–41 | 3 Days\nGridbeat Solgenics - Solar Energy Solutions India\nGlobal Warming: Definition, Causes, Effects, Diagram\nIndian Tractor Industry Records 10.5% Growth in June, Moderate Expansion Expected | Autocar Professional\n10"},"39":{"title":"Environment and Economic Development","detail":"Topics:\nMeaning of Environment.\nEconomic Development.\nSustainable Development.\nEnvironment and Economy Relationship.\nSubtopics:\nEnvironment as a resource supplier.\nEnvironment as a waste assimilator.\nLife-support functions.\nAesthetic functions.\nCarrying capacity.\nResource depletion.\nEnvironmental sustainability."},"40":{"title":"Environmental Problems","detail":"Topics:\nEnvironmental Degradation.\nPollution.\nGlobal Warming.\nClimate Change.\nNatural Resource Depletion.\nDeforestation.\nSubtopics:\nCauses of environmental degradation.\nEffects of economic development on environment.\nGreenhouse effect.\nGlobal warming.\nResource overuse.\nEnvironmental consequences.\nSustainable economic choices."},"41":{"title":"Strategies for Sustainable Development","detail":"Topics:\nSustainable Development Strategies.\nRenewable Energy.\nSolar Energy.\nWind Energy.\nTraditional Knowledge.\nOrganic Farming.\nResource Conservation.\nSubtopics:\nNon-conventional energy sources.\nCleaner production technologies.\nWaste management.\nSustainable agriculture.\nConservation of natural resources.\nLong-term development.\nEconomic and environmental balance.\nFinal chapter test: Definitions, causes, consequences, strategies and case-based questions.\nPHASE 11 – Development Experience of India: A Comparison with Neighbours\nDays 42–44 | 3 Days | 8 Marks\n- YouTube\nyoutube.com"},"42":{"title":"India, China and Pakistan: Introduction","detail":"Topics:\nComparative Development.\nIndia.\nChina.\nPakistan.\nDevelopment Strategies.\nEconomic Growth.\nSubtopics:\nDevelopment path of India.\nDevelopment path of China.\nDevelopment path of Pakistan.\nMajor economic reforms.\nDifferent development strategies.\nHistorical background of their economies."},"43":{"title":"Population and Sectoral Development","detail":"Topics:\nPopulation.\nEconomic Growth.\nSectoral Contribution.\nHuman Development Indicators.\nSubtopics:\nPopulation growth.\nDemographic indicators.\nGDP growth trends.\nAgriculture.\nIndustry.\nService sector.\nStructural changes in economies.\nHuman Development Indicators."},"44":{"title":"Comparative Study and Complete Revision","detail":"Topics:\nIndia vs China.\nIndia vs Pakistan.\nEconomic Growth.\nHuman Development.\nPopulation.\nSectoral Development.\nSubtopics:\nStrengths and limitations of each economy.\nComparative economic performance.\nHuman development comparisons.\nMajor conclusions.\nImportant data and trends prescribed in NCERT.\nCase-based questions.\nComparison tables.\nCompletion target: Without opening NCERT, India, China aur Pakistan ke major comparative points explain kar paana.\n3. Economics Project Work – 20 Marks"},"45":{"title":"Project and Viva","detail":"Economics project ke official marking scheme ke according:\nComponent\nMarks\nRelevance of Topic\n3\nKnowledge Content / Research Work\n6\nPresentation Technique\n3\nViva Voce\n8\nTotal\n20\nProject requirements:\nOne project per academic session.\nApproximately 3,500–4,000 words, excluding diagrams and graphs.\nIndependent research.\nRelevant data and sources.\nAnalysis and conclusions.\nProper bibliography and references.\nSuggested Class XII Project Topics\nHuman Development Index.\nContemporary Employment Situation in India.\nGoods and Services Tax and Its Impact on GDP.\nGovernment Budget and Its Components.\nRole of RBI in Control of Credit.\nOrganic Farming.\nSustainable Development Goals.\nComparative Study of Economies.\nTrends in Credit Availability in India.\nMinimum Support Prices.\nOfficial CBSE project guidelines mein ye topics aur additional suggested topics diye gaye hain.\nImportant: 3,500–4,000 words ki project file ek din mein zero se complete karne ka target nahi hai. Agar project pending hai, toh Days 23–44 ke beech selected study sessions ke last 15–20 minutes project ko dene hain. Day 45 final checking aur viva ke liye hai.\n4. Final 5 Days – Complete Economics Revision\nDays 46–50\nAb koi naya chapter start nahi karna. Sirf revision, application, exam practice aur mistakes correction.\nDay\nRevision Area\nWork\n46\nComplete Macroeconomics\nNational Income, Money, Income Determination, Budget and BoP\n47\nComplete Indian Economic Development\nAll 5 chapters/units and NCERT revision\n48\nMixed Practice\nMCQs, assertion-reason, diagrams, numericals and case studies\n49\nFull Sample Paper\n80 marks, 3 hours, exam conditions\n50\nPaper Analysis and Final Revision\nWrong answers, weak topics, formulas, keywords and final recall"},"46":{"title":"Macroeconomics Revision","detail":"Special priority:\nNational Income: All three methods and conversion formulas.\nMoney: Money multiplier and RBI instruments.\nIncome Determination: AD, AS, APC, MPC, APS, MPS and multiplier.\nGovernment Budget: Three deficit formulas.\nBalance of Payments: Current account, capital account and exchange rates."},"47":{"title":"Indian Economic Development Revision","detail":"Special priority:\n1947–1990: Planning, agriculture and industrial policies.\n1991: LPG reforms and appraisal.\nHuman Capital: Education and economic development.\nRural Development: Credit, marketing, diversification and organic farming.\nEmployment: Formal/informal and employment problems.\nSustainable Development: Environmental problems and strategies.\nComparison: India, China and Pakistan."},"48":{"title":"Mixed Practice","detail":"20 MCQs.\n5 assertion-reason questions.\n5 numerical questions.\n4 case-based questions.\n4 descriptive answers.\n2 diagram-based questions."},"49":{"title":"Full CBSE Sample Paper","detail":"Official sample paper:\nCBSE Economics Sample Paper 2026–27\nConditions:\n3 hours.\n80 marks.\nNo mobile.\nNo notes.\nNo external help.\nProper answer-sheet presentation."},"50":{"title":"Final Analysis","detail":"Check your paper using official marking scheme.\nIdentify lost marks.\nRe-solve wrong numerical questions.\nRevise all formulas.\nRevise important definitions.\nRevise NCERT keywords.\nReview important diagrams.\nRevise weak topics only.\nOfficial marking scheme:\nCBSE Economics Marking Scheme 2026–27\n5. Daily 2-Hour Study System\nEconomics mein sirf NCERT reading karna sufficient nahi hai. Har session mein understanding, recall, application aur written practice honi chahiye.\n120-Minute Economics Learning Cycle\nPrevious revision\n10 min\nKal ke topics ko book band karke recall karo.\nNew topic learning\n35 min\nConcept, definitions, examples and subtopics.\nShort break\n10 min\nWalk, water and fresh air. No scrolling.\nIndependent practice\n40 min\nMacro: numericals and diagrams. IED: NCERT questions and written answers.\nAnswer writing\n20 min\n3-mark/4-mark/6-mark questions, depending on the chapter.\nFinal recall\n5 min\nAaj kya padha, bina dekhe summarize karo.\nJab 3 hours available hon\nExtra one hour ko in activities mein use karna:\nMacroeconomics ke additional numericals.\nIED ke NCERT-based long answers.\nCase-study questions.\nDiagrams and graph practice.\nPrevious mistakes ki correction.\nNaya chapter unnecessary speed se complete nahi karna hai.\n6. Revision and Memory Retention System\nEconomics mein revision ko chapter complete hone ke baad tak postpone nahi karna.\nRevision\nTiming\nMethod\nR1\nSame day\n10-minute closed-book recall\nR2\nNext day\nPrevious topic quick revision\nR3\n3 days later\nMCQs + conceptual questions\nR4\n7 days later\nWritten test\nR5\n14 days later\nMixed chapter practice\nDo separate notebooks maintain karni hain:\nNotebook 1 – Macroeconomics Formula Book\nNational Income formulas.\nGDP aggregates.\nAPC, MPC, APS, MPS.\nInvestment multiplier.\nCredit creation.\nBudget deficit formulas.\n…"}},"bst":{"1":{"title":"Management Basics","detail":"Management Basics: Meaning, concept, features, objectives, organisational objectives, social objectives, personal objectives, effectiveness and efficiency, importance of management"},"2":{"title":"Nature of Management","detail":"Nature of Management: Management as Science, Art and Profession; characteristics of science, art and profession; comparison; management as a combination"},"3":{"title":"Levels and Functions","detail":"Levels and Functions: Top, Middle and Operational Management; Planning, Organising, Staffing, Directing and Controlling; Coordination, characteristics and importance"},"4":{"title":"Management Principles","detail":"Management Principles: Meaning, concept, nature and significance; general guidelines; importance and application"},"5":{"title":"Fayol's Principles – Part 1","detail":"Fayol's Principles – Part 1: Division of Work, Authority and Responsibility, Discipline, Unity of Command, Unity of Direction, Subordination of Individual Interest, Remuneration"},"6":{"title":"Fayol's Principles – Part 2","detail":"Fayol's Principles – Part 2: Centralisation and Decentralisation, Scalar Chain, Order, Equity, Stability of Personnel, Initiative, Esprit de Corps"},"7":{"title":"Taylor's Scientific Management","detail":"Taylor's Scientific Management: Principles – Science not Rule of Thumb, Harmony not Discord, Cooperation not Individualism, Development of Each Person; Techniques – Functional Foremanship, Standardisation and Simplification, Method Study, Motion Study, Time Study, Fatigue Study, Differential Piece Wage System; Taylor vs Fayol"},"8":{"title":"Business Environment Basics","detail":"Business Environment Basics: Meaning, concept, features, importance, identification of opportunities, threats, resources, planning and performance"},"9":{"title":"Dimensions","detail":"Dimensions: Economic, Social, Technological, Political and Legal Environment; Demonetisation – meaning, concept, features and implications"},"10":{"title":"Planning Basics","detail":"Planning Basics: Meaning, concept, features, importance and limitations of planning"},"11":{"title":"Planning Process","detail":"Planning Process: Setting objectives, developing premises, identifying alternative courses, evaluating alternatives, selecting alternatives, implementing the plan and follow-up action"},"12":{"title":"Types of Plans","detail":"Types of Plans: Objectives, Strategy, Policy, Procedure, Method, Rule, Budget and Programme; Single-use and Standing Plans; differences and applications"},"13":{"title":"Organising Basics","detail":"Organising Basics: Meaning, importance, organising as a process, steps in organising – identification and division of work, departmentalisation, assignment of duties, establishing reporting relationships"},"14":{"title":"Organisation Structure","detail":"Organisation Structure: Functional Structure, Divisional Structure, features, advantages, disadvantages, suitability and differences"},"15":{"title":"Organisation Types and Authority","detail":"Organisation Types and Authority: Formal and Informal Organisation; Delegation – authority, responsibility, accountability and importance; Decentralisation – meaning and importance; Delegation vs Decentralisation"},"16":{"title":"Staffing Basics","detail":"Staffing Basics: Meaning, concept, importance, staffing as part of Human Resource Management, specialised HRM activities, staffing process"},"17":{"title":"Recruitment","detail":"Recruitment: Meaning, sources of recruitment, Internal Sources – transfer and promotion; External Sources – direct recruitment, advertisement, employment exchanges, placement agencies, campus recruitment, recommendations, labour contractors, web publishing; merits and demerits"},"18":{"title":"Selection","detail":"Selection: Meaning, selection process, preliminary screening, selection tests, employment interview, reference checks, selection decision, medical examination, job offer and employment contract"},"19":{"title":"Training and Development","detail":"Training and Development: Meaning, importance, difference; On-the-job training, off-the-job training, induction, apprenticeship, internship and vestibule training"},"20":{"title":"Directing Basics","detail":"Directing Basics: Meaning, concept, importance and elements of directing – Supervision, Motivation, Leadership and Communication"},"21":{"title":"Motivation","detail":"Motivation: Meaning, importance, Maslow's Hierarchy of Needs – Physiological, Safety, Social, Esteem and Self-actualisation Needs"},"22":{"title":"Incentives","detail":"Incentives: Financial Incentives – Pay and allowances, productivity-linked wages, bonus, profit sharing, co-partnership, retirement benefits and perquisites; Non-Financial Incentives – Status, career advancement, recognition, job security, employee participation, job enrichment"},"23":{"title":"Leadership and Communication","detail":"Leadership and Communication: Meaning of leadership, authoritative, democratic and laissez-faire styles; communication process, formal and informal communication, barriers to communication and measures to overcome them"},"24":{"title":"Controlling Basics","detail":"Controlling Basics: Meaning, concept, importance, relationship between Planning and Controlling"},"25":{"title":"Controlling Process","detail":"Controlling Process: Setting performance standards, measurement of actual performance, comparing actual performance with standards, analysing deviations, taking corrective action"},"26":{"title":"Financial Management Basics","detail":"Financial Management Basics: Meaning, concept, role, objectives, wealth maximisation and importance"},"27":{"title":"Financial Decisions","detail":"Financial Decisions: Investment Decision, Financing Decision, Dividend Decision; factors affecting investment, financing and dividend decisions"},"28":{"title":"Financial Planning and Capital","detail":"Financial Planning and Capital: Meaning and importance of financial planning; Capital Structure and factors affecting it; Fixed Capital and its requirements; Working Capital and factors affecting its requirements"},"29":{"title":"Financial Market Basics","detail":"Financial Market Basics: Meaning, concept, functions, Money Market, Capital Market, Primary Market and Secondary Market; Money Market vs Capital Market; Primary vs Secondary Market"},"30":{"title":"Stock Exchange and SEBI","detail":"Stock Exchange and SEBI: Meaning of Stock Exchange, functions, trading procedure, dematerialisation, trading account, Demat account, broker, Securities and Exchange Board of India (SEBI), objectives and functions"},"31":{"title":"Marketing Basics","detail":"Marketing Basics: Meaning, concept, features, importance and functions of marketing; Marketing Philosophies – Production, Product, Selling, Marketing and Societal Marketing Concepts"},"32":{"title":"Marketing Mix and Product","detail":"Marketing Mix and Product: Meaning of Marketing Mix, 4 Ps; Product concept, branding, labelling and packaging – meaning, functions and importance"},"33":{"title":"Price","detail":"Price: Meaning, factors determining price – product cost, utility and demand, competition, government regulations, pricing objectives and marketing methods; Physical Distribution – concept and components"},"34":{"title":"Physical Distribution","detail":"Physical Distribution: Transportation, warehousing, inventory control and order processing; channels of distribution – direct and indirect channels; selection and role of intermediaries"},"35":{"title":"Promotion","detail":"Promotion: Promotion Mix; Advertising, Personal Selling, Sales Promotion and Public Relations; meaning, features, advantages, limitations and sales promotion techniques"},"36":{"title":"Consumer Protection Basics","detail":"Consumer Protection Basics: Meaning, concept, importance, Consumer Protection Act 2019, meaning of consumer, goods and services, consumer protection"},"37":{"title":"Consumer Rights and Responsibilities","detail":"Consumer Rights and Responsibilities: Right to Safety, Information, Choice, Be Heard, Seek Redressal and Consumer Education; responsibilities; who can file a complaint and against whom"},"38":{"title":"Consumer Redressal","detail":"Consumer Redressal: District, State and National Consumer Commissions; Central Consumer Protection Authority (CCPA); remedies available; consumer organisations and NGOs; consumer awareness"},"39":{"title":"Project Research and Content","detail":"Research, information collection, observations, data and project content. Choose one prescribed project category: Elements of Business Environment, Principles of Management, Stock Exchange or Marketing, according to school/teacher instructions."},"40":{"title":"Project File, Presentation and Viva","detail":"Final file checking, presentation preparation and viva questions. BST project is 20 marks, including viva voce."},"41":{"title":"Chapters 1, 2, 3 – Management Fundamentals","detail":"Chapters 1, 2, 3 – Management Fundamentals"},"42":{"title":"Chapters 4, 5 – Planning and Organising","detail":"Chapters 4, 5 – Planning and Organising"},"43":{"title":"Chapter 6 – Staffing","detail":"Chapter 6 – Staffing"},"44":{"title":"Chapters 7, 8 – Directing and Controlling","detail":"Chapters 7, 8 – Directing and Controlling"},"45":{"title":"Chapters 9, 10 – Financial Management and Financial Markets","detail":"Chapters 9, 10 – Financial Management and Financial Markets"},"46":{"title":"Chapters 11, 12 – Marketing and Consumer Protection","detail":"Chapters 11, 12 – Marketing and Consumer Protection"},"47":{"title":"Complete case-study practice, MCQs, assertion-reason and chapter tests","detail":"Complete case-study practice, MCQs, assertion-reason and chapter tests"},"48":{"title":"Full 80-mark official CBSE Sample Paper – 3 hours","detail":"Full 80-mark official CBSE Sample Paper – 3 hours"},"49":{"title":"Answer checking, marking scheme, mistake analysis and weak topics","detail":"Answer checking, marking scheme, mistake analysis and weak topics"},"50":{"title":"Complete final revision: definitions, features, importance, differences, processes and keywords","detail":"Complete final revision: definitions, features, importance, differences, processes and keywords"}}};
// Firebase Web App + Realtime Database: time-tabel-f975f
const FIREBASE_CONFIG = Object.freeze({
  apiKey: 'AIzaSyBmeEY2poS6bKbNs1F2BiIoTFMbRD4o7Ak',
  authDomain: 'time-tabel-f975f.firebaseapp.com',
  databaseURL: 'https://time-tabel-f975f-default-rtdb.firebaseio.com',
  projectId: 'time-tabel-f975f',
  storageBucket: 'time-tabel-f975f.firebasestorage.app',
  messagingSenderId: '550793012506',
  appId: '1:550793012506:web:3dbdbb007ab5fef19ff8a3',
  measurementId: 'G-4MJXMDJFPQ'
});
const RTDB_ROOT = 'studyCommandCenter';
// A copy of the complete supplied routine + syllabus blueprint is stored in Realtime Database.
// Bump TEMPLATE_VERSION only when the bundled planner template itself changes.
const TEMPLATE_VERSION = 6;
const WEEKLY_ROUTINE_TEMPLATE = {
  common: {
    morningExercise: {endWindow:'05:40–06:00', exactStartProvided:false, schoolDayStudy:false},
    school: {start:'07:30', end:'15:30', usuallyFree:'16:00'},
    dinner: {start:'20:00', end:'20:30', usualDays:['Monday','Tuesday','Thursday','Saturday','Sunday']},
    sleepTarget:'21:00 (Wednesday/Friday immediately after tabla return)',
    holidayStartWindow:'10:00–11:00',
    holidayCoreStudy:'11:00–13:15',
    holidayTablaSelfPractice:'13:15–13:45',
    holidayExtraPractice:'14:30–15:30',
    tablaSelfPracticeTarget:'30–60 minutes',
    breakRule:'Short breaks: water, walk/stretch, fresh air; avoid phone scrolling.',
    snackRule:'After school / during longer gaps: water and a light snack if hungry.'
  },
  days: {
    monday:{school:true, studyBlocks:['16:15–16:55 Accountancy','17:05–17:45 Economics','18:45–19:25 Business Studies'], breaks:['16:55–17:05','17:45–18:00','18:30–18:45'], tablaSelfPractice:'18:00–18:30', recap:'19:25–19:40', dinner:'20:00–20:30', sleep:'21:00'},
    tuesday:{school:true, tablaSelfPractice:'16:00–16:30', tablaClass:'16:30–19:00', studyBlocks:['19:10–19:35 Accountancy','19:40–20:00 Economics','20:30–20:55 Business Studies'], dinner:'20:00–20:30', sleep:'21:00'},
    wednesday:{school:true, studyBlocks:['16:10–16:50 Accountancy','17:00–17:40 Economics','17:50–18:20 Business Studies'], tablaClass:'18:30–21:00', classPrep:'18:20–18:30', sleep:'after returning'},
    thursday:{school:true, transition:'16:00–16:30', tablaClass:'16:30–19:00', studyBlocks:['19:10–19:35 Accountancy','19:40–20:00 Economics','20:30–20:55 Business Studies'], dinner:'20:00–20:30', sleep:'21:00'},
    friday:{school:true, studyBlocks:['16:15–16:55 Accountancy','17:05–17:45 Economics','17:55–18:20 Business Studies'], tablaClass:'18:30–21:00', classPrep:'18:20–18:30', sleep:'after returning'},
    saturday:{school:'variable; user selects School day or Holiday',schoolStudyBlocks:['16:15–16:55 Accountancy','17:05–17:45 Economics','19:00–19:40 Business Studies'],schoolTablaSelfPractice:'18:15–18:45',holidayStartWindow:'10:00–11:00',holidayStudyBlocks:['11:00–11:40 Accountancy','11:50–12:30 Economics','12:40–13:10 Business Studies'],holidayTablaSelfPractice:'13:15–13:45',holidayExtraPractice:'14:30–15:30',dinner:'20:00–20:30',sleep:'21:00'},
    sunday:{school:false,holiday:true,holidayStartWindow:'10:00–11:00',studyBlocks:['11:00–11:40 Accountancy','11:50–12:30 Economics','12:40–13:10 Business Studies'],tablaSelfPractice:'13:15–13:45',lunchAndRest:'13:45–14:30',extraPractice:'14:30–15:30',flexibleTime:'15:45–19:45',dinner:'20:00–20:30',sleep:'21:00'}
  },
  studyBlockMethod: {
    standard40Min:'5 min recall · 25 min today’s roadmap topic · 10 min independent output/practice.',
    short25Min:'5 min recall · 15 min focus on the assigned subtopic · 5 min write/solve one output.',
    short20Min:'3 min recall · 12 min topic focus · 5 min write 3 key points or solve one quick question.',
    holidayExtra60Min:'10 min choose weakest topic · 40 min independent practice · 10 min check and correct.',
    closingRecall:'Only recall what was actually covered in today’s study blocks. School learning is not assumed.'
  },
  schedulingNotes:[
    'No morning study on school days; exercise ends around 05:40–06:00 and exact start was not supplied.',
    'Saturday is variable and must be explicitly marked School day or Holiday.',
    'Sunday is a compulsory holiday.',
    'Tabla classes remain fixed on Tuesday 16:30–19:00, Wednesday 18:30–21:00, Thursday 16:30–19:00 and Friday 18:30–21:00.',
    'Short school/class days retain shorter topic touchpoints; longer holiday practice is used for deeper questions, not to silently advance the roadmap.',
    'Holiday and Sunday study blocks are 11:00–13:15; tabla practice is 13:15–13:45; lunch/rest follows; extra practice is 14:30–15:30.',
    'Father’s work remains flexible; use Busy Block or the open-ended timer if it interrupts the displayed plan.'
  ]
};
function buildPlannerTemplate(){
  return {
    templateVersion:TEMPLATE_VERSION,
    appName:'Study Command Center',
    firebaseProjectId:FIREBASE_CONFIG.projectId,
    defaultStartDate:DEFAULT_START_DATE,
    subjects:SUBJECTS,
    roadmaps:ROADMAPS,
    weeklyRoutine:WEEKLY_ROUTINE_TEMPLATE,
    savedAtClient:Date.now()
  };
}
const DEFAULT_STATE = {
  startDate: DEFAULT_START_DATE,
  startDateManuallySet: false,
  startDateMigrated: false,
  tasks: {},
  subjectChanges: {},
  chapterCompletions: {},
  dayModes: {},
  busyBlocks: {},
  rescheduled: {},
  backlog: {},
  shiftEvents: [],
  alerts: [],
  activity: [],
  busyTimer: null,
  xp: 0,
  createdAt: Date.now()
};
let state = structuredCloneSafe(DEFAULT_STATE);
let db = null, cloudReady = false, saveTimer = null, activeView = 'home', activeSubject = 'acc';
let persistQueue = Promise.resolve();
let busyTimerActionInProgress = false;
let calendarCursor = new Date(); calendarCursor.setDate(1);
let selectedCalendarDate = localDateKey(new Date());

function structuredCloneSafe(v){ return JSON.parse(JSON.stringify(v)); }
function localDateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
function parseDate(s){const [y,m,d]=String(s).split('-').map(Number);return new Date(y,m-1,d,12,0,0,0);}
function addDays(s,n){const d=parseDate(s);d.setDate(d.getDate()+n);return localDateKey(d);}
function dayDiff(a,b){return Math.round((parseDate(b)-parseDate(a))/DAY_MS);}
function today(){return localDateKey(new Date());}
function fmtDate(s,opts={weekday:'short',day:'numeric',month:'short',year:'numeric'}){return parseDate(s).toLocaleDateString('en-IN',opts);}
function fmtTime(t){if(!t)return 'Flexible';const [h,m]=t.split(':').map(Number);return new Date(2000,0,1,h,m).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',hour12:true}).replace(' ','');}
function minOf(t){if(!t)return null;const [h,m]=t.split(':').map(Number);return h*60+m;}
function timeFromMin(v){return `${String(Math.floor(v/60)).padStart(2,'0')}:${String(v%60).padStart(2,'0')}`;}
function dateTimeMs(date,time){const [y,m,d]=date.split('-').map(Number),[h,mi]=time.split(':').map(Number);return new Date(y,m-1,d,h,mi,0,0).getTime();}
function escapeHTML(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.remove('hidden');clearTimeout(toast._timer);toast._timer=setTimeout(()=>el.classList.add('hidden'),2700);}
function showModal(title,body,actions=[]){$('modalTitle').textContent=title;$('modalBody').innerHTML=body;$('modalActions').innerHTML='';actions.forEach(a=>{const b=document.createElement('button');b.type='button';b.className=`button ${a.primary?'primary':''} ${a.danger?'danger':''}`;b.textContent=a.label;b.onclick=async()=>{try{await a.onClick?.();}catch(e){console.error(e);toast(e.message||'Action failed');}};$('modalActions').appendChild(b);});$('modalOverlay').classList.remove('hidden');}
function closeModal(){$('modalOverlay').classList.add('hidden');}
function showView(view){activeView=view;document.querySelectorAll('.nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===`view-${view}`));if(view==='calendar')renderCalendar();if(view==='roadmap')renderRoadmap();if(view==='backlog')renderBacklog();if(view==='history')renderHistory();if(view==='schedule')renderSchedule();window.scrollTo({top:0,behavior:'smooth'});}
function alertUser(title,message,meta={}){const item={id:`a_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,title,message,createdAt:Date.now(),read:false,...meta};state.alerts.unshift(item);state.alerts=state.alerts.slice(0,150);return item;}
function resolveTaskAlerts(taskId,resolution,message=''){
  if(!taskId)return;const now=Date.now();
  (state.alerts||[]).forEach(a=>{if(a.metaTaskId===taskId&&!a.resolved){a.read=true;a.resolved=resolution;a.resolvedAt=now;if(message)a.message=`${a.message||''} ${message}`.trim();}});
}
function markBacklogAlerts(taskId,resolution,message=''){
  (state.alerts||[]).forEach(a=>{if(a.metaTaskId===taskId&&a.actionType==='backlog-created'){a.read=true;a.resolved=resolution;a.backlogState=resolution;a.resolvedAt=Date.now();if(message)a.message=`${a.message||''} ${message}`.trim();}});
}
function repairLegacyWorkflowState(){
  let changed=false;
  // Legacy Undo Skip left an OPEN backlog card even though the same task was pending in its timetable slot.
  Object.values(state.backlog||{}).forEach(b=>{
    if(!b||b.state!=='open'||!b.id)return;
    const saved=state.tasks?.[b.id];
    const active=(b.date?scheduledStudyTasks(b.date):[]).find(t=>t.id===b.id);
    if(saved?.status==='pending'&&active?.status==='pending'){
      b.state='restored-to-timetable';b.decision='legacy-undo-skip-repaired';b.resolvedAt=Date.now();
      resolveTaskAlerts(b.id,'restored-to-timetable','This topic is back in its timetable slot; it is not backlog.');
      markBacklogAlerts(b.id,'restored-to-timetable','Topic restored to timetable; no backlog action is needed.');changed=true;
    }
  });
  // Any original core topic displaced by an active subject-change is automatically shifted, never backlog.
  Object.values(state.subjectChanges||{}).forEach(record=>{
    if(!record||!isCoreSubject(record.originalSubject)||!Number.isFinite(Number(record.originalPlanDay)))return;
    const originalId=`${record.date}_${record.originalSubject}_D${Number(record.originalPlanDay)}`;
    const displacedDate=record.nextStudyDate||(record.returnSlotKey?record.date:null);
    const back=state.backlog?.[originalId];
    if(back&&back.state==='open'){back.state='auto-rescheduled';back.decision='subject-change-auto-shift';back.rescheduledByChangeId=record.changeId;back.resolvedAt=Date.now();changed=true;}
    (state.alerts||[]).forEach(a=>{
      if(a.metaTaskId===originalId&&!a.resolved){
        a.read=true;a.resolved='auto-rescheduled';a.resolvedAt=Date.now();a.autoShiftChangeId=record.changeId;
        a.message=`${a.message||''} This topic is already automatically placed back into the timetable${displacedDate?` from ${fmtDate(displacedDate)}`:''}; it is not backlog. No Done / Skip action is needed.`.trim();
        changed=true;
      }
    });
  });
  // Migrate older backlog alerts: only a genuinely OPEN, skipped item gets backlog controls.
  (state.alerts||[]).forEach(a=>{
    if(!a.metaTaskId)return;
    const saved=state.tasks?.[a.metaTaskId],back=state.backlog?.[a.metaTaskId];
    if(back?.state==='open'&&saved?.status==='skipped'&&!a.resolved){
      if(a.actionType!=='backlog-created'||a.backlogState!=='open'){a.actionType='backlog-created';a.backlogState='open';changed=true;}
      return;
    }
    if(back&&back.state!=='open'&&!a.resolved){
      const resolution=({scheduled:'rescheduled',shifted:'shifted',completed:'completed','auto-rescheduled':'auto-rescheduled','restored-to-timetable':'restored-to-timetable'})[back.state]||'resolved';
      a.read=true;a.resolved=resolution;a.resolvedAt=Date.now();
      a.message=`${a.message||''} This backlog item is already ${back.state.replaceAll('-',' ')}; no further Done / Skip decision is needed.`.trim();changed=true;return;
    }
    if(!a.resolved&&(saved?.status==='done'||saved?.status==='skipped')){
      if(saved.status==='skipped'&&back?.state==='open'){a.actionType='backlog-created';a.backlogState='open';changed=true;return;}
      a.read=true;a.resolved=saved.status;a.resolvedAt=Date.now();changed=true;
    }
  });
  return changed;
}
function logActivity(type,detail,date=today(),meta={}){state.activity.unshift({id:`h_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,type,detail,date,at:Date.now(),...meta});state.activity=state.activity.slice(0,500);}
function mergeState(saved){const merged=structuredCloneSafe(DEFAULT_STATE);if(!saved||typeof saved!=='object')return merged;for(const [k,v] of Object.entries(saved)){if(v&&typeof v==='object'&&!Array.isArray(v)&&merged[k]&&typeof merged[k]==='object'&&!Array.isArray(merged[k]))merged[k]={...merged[k],...v};else merged[k]=v;}return merged;}
function migrateLegacyDefaultStartDate(){
  // Previous bundled/default plan used 10 Dec 2026. The user confirmed that
  // Day 1 should instead begin on 7 Dec 2026. Preserve any deliberately
  // changed start date saved through Settings.
  if(state.startDate==='2026-12-10' && state.startDateManuallySet!==true && state.startDateMigrated!==true){
    state.startDate=DEFAULT_START_DATE;
    state.startDateMigrated=true;
    logActivity('Plan start date adjusted','Day 1 moved from 10 Dec 2026 to 7 Dec 2026',today());
    return true;
  }
  return false;
}
function cloudStatus(label,mode='neutral'){
  $('cloudText').textContent=label;
  $('cloudDot').className='dot'+(mode==='ok'?' ok':mode==='bad'?' bad':'');
  $('firebaseStatusTag').textContent=mode==='ok'?'CONNECTED':mode==='bad'?'ERROR':'CONNECTING';
  $('firebaseDetail').textContent=label;
}
function showFirebaseError(error,phase='Connection'){
  const code=String(error?.code||'unknown');
  const raw=String(error?.message||error||'Unknown error');
  let hint='Check internet connection and try again.';
  if(/permission_denied|permission-denied|PERMISSION_DENIED/i.test(code+' '+raw)){
    hint='Realtime Database Rules ne request block ki. Database Rules check karo; public rules currently allow direct access, but secure rules require authentication.';
  }else if(/network|unavailable|disconnect|timed.?out/i.test(code+' '+raw)){
    hint='Network/CDN block ya database connection issue. Live Server/HTTPS par open karke retry karo.';
  }else if(/invalid_url|databaseURL|no_database/i.test(code+' '+raw)){
    hint='Realtime Database URL ya database instance check karo. Expected URL: '+FIREBASE_CONFIG.databaseURL;
  }else if(/sdk\/not-loaded/i.test(code)){
    hint='index.html mein Firebase App aur Realtime Database compat SDK scripts ka order check karo.';
  }
  const message=`Firebase ${phase} failed (${code}): ${raw}\n\n${hint}`;
  cloudReady=false;
  cloudStatus(`Not connected · ${code}`,'bad');
  $('firebaseNotice').textContent=message;
  $('firebaseNotice').className='notice red';
  console.error(`Realtime Database ${phase} failed`,{projectId:FIREBASE_CONFIG.projectId,databaseURL:FIREBASE_CONFIG.databaseURL,code,message:raw},error);
  toast(`Firebase ${phase.toLowerCase()} failed: ${code}`);
}
async function ensureTemplateStored(){
  const templateRef=db.ref(`${RTDB_ROOT}/template`);
  const current=await templateRef.once('value');
  const existing=current.val();
  if(!existing||existing.templateVersion!==TEMPLATE_VERSION){
    const template=buildPlannerTemplate();
    await templateRef.set({...template,updatedAt:firebase.database.ServerValue.TIMESTAMP});
  }
  const verified=await templateRef.once('value');
  const data=verified.val()||{};
  if(!verified.exists()||data.templateVersion!==TEMPLATE_VERSION||!data.roadmaps||!data.weeklyRoutine){
    throw Object.assign(new Error('Realtime Database template read-back did not contain the full roadmap and weekly routine.'),{code:'rtdb/template-verification-failed'});
  }
  ROADMAPS=data.roadmaps;
  return {ref:templateRef,version:data.templateVersion};
}
function waitForDatabaseConnection(timeoutMs=12000){
  return new Promise((resolve,reject)=>{
    const connectedRef=db.ref('.info/connected');
    let settled=false;
    const finish=(ok,value)=>{
      if(settled)return;
      settled=true;
      clearTimeout(timer);
      connectedRef.off('value',listener);
      ok?resolve(value):reject(value);
    };
    const listener=snapshot=>{if(snapshot.val()===true)finish(true,true);};
    const timer=setTimeout(()=>finish(false,Object.assign(new Error('Realtime Database server connection timed out.'),{code:'rtdb/connection-timeout'})),timeoutMs);
    connectedRef.on('value',listener,error=>finish(false,error));
  });
}
async function connectFirebase(){
  const retryButton=$('retryFirebaseBtn');
  if(retryButton){retryButton.disabled=true;retryButton.textContent='Connecting…';}
  cloudReady=false;
  window.__plannerRef=null;
  window.__plannerTemplateRef=null;
  let phase='Firebase SDK loading';
  try{
    if(typeof firebase==='undefined'||!firebase.initializeApp||!firebase.database){
      throw Object.assign(new Error('Firebase App or Realtime Database SDK did not load. Check the Firebase scripts in index.html and internet access.'),{code:'sdk/not-loaded'});
    }
    phase='Firebase app initialization';
    let app;
    if(firebase.apps.length){
      app=firebase.app();
      if(app.options.projectId!==FIREBASE_CONFIG.projectId){
        throw Object.assign(new Error(`Another Firebase project (${app.options.projectId}) is already initialized. Reload the page after replacing both files.`),{code:'app/project-mismatch'});
      }
    }else{
      app=firebase.initializeApp(FIREBASE_CONFIG);
    }
    phase='Realtime Database initialization';
    db=firebase.database();
    db.goOnline();
    cloudStatus('Connecting to Realtime Database…');
    phase='Realtime Database server connection';
    await waitForDatabaseConnection();

    phase='Full template save + read-back';
    cloudStatus('Saving complete 150-day template…');
    const templateInfo=await ensureTemplateStored();
    window.__plannerTemplateRef=templateInfo.ref;

    phase='Planner progress read';
    const ref=db.ref(`${RTDB_ROOT}/progress`);
    window.__plannerRef=ref;
    const snap=await ref.once('value');
    let migratedStartDate=false,workflowRepairNeeded=false,rewardRepairNeeded=false,backlogRepairNeeded=false,schemaRepairNeeded=false;
    if(snap.exists()){
      const data=snap.val()||{};
      schemaRepairNeeded=Number(data.schemaVersion||0)<8;
      state=mergeState(data.state||{});
      migratedStartDate=migrateLegacyDefaultStartDate();
      workflowRepairNeeded=repairLegacyWorkflowState();
      rewardRepairNeeded=reconcilePlanDayRewards();
      backlogRepairNeeded=reconcilePlanDayBacklogs();
    }else{
      await ref.set({
        state,
        schemaVersion:8,
        appName:'Study Command Center',
        firebaseProjectId:FIREBASE_CONFIG.projectId,
        createdAt:firebase.database.ServerValue.TIMESTAMP,
        updatedAt:firebase.database.ServerValue.TIMESTAMP
      });
    }
    if(migratedStartDate||workflowRepairNeeded||rewardRepairNeeded||backlogRepairNeeded||schemaRepairNeeded){
      await ref.update({state,schemaVersion:8,dataScope:'single-user-shared-planner',updatedAt:firebase.database.ServerValue.TIMESTAMP});
    }

    phase='Planner progress write + read-back verification';
    const verifiedAt=Date.now();
    await ref.update({
      connectionCheck:{projectId:FIREBASE_CONFIG.projectId,verifiedAt},
      updatedAt:firebase.database.ServerValue.TIMESTAMP
    });
    const verifySnap=await ref.once('value');
    const check=verifySnap.val()?.connectionCheck;
    if(!verifySnap.exists()||check?.projectId!==FIREBASE_CONFIG.projectId||check?.verifiedAt!==verifiedAt){
      throw Object.assign(new Error('Realtime Database write completed but read-back verification did not match.'),{code:'rtdb/verification-failed'});
    }

    cloudReady=true;
    cloudStatus('Connected · Realtime Database verified','ok');
    $('firebaseNotice').textContent=`Connected to ${FIREBASE_CONFIG.projectId}. Full template v${templateInfo.version} and planner progress are saved in Realtime Database.`;
    $('firebaseNotice').className='notice green';
    renderAll();

    if(window.__plannerUnsubscribe)window.__plannerRef.off('value',window.__plannerUnsubscribe);
    const listener=snapshot=>{
      if(!snapshot.exists()||!cloudReady)return;
      const remote=snapshot.val()?.state;
      if(remote&&Date.now()-(window.__lastLocalWrite||0)>1800){state=mergeState(remote);renderAll();}
    };
    ref.on('value',listener,error=>showFirebaseError(error,'live sync'));
    window.__plannerUnsubscribe=listener;
  }catch(error){
    showFirebaseError(error,phase);
    renderAll();
  }finally{
    if(retryButton){retryButton.disabled=false;retryButton.textContent='Retry Firebase connection';}
  }
}
async function persistNow(){
  if(!cloudReady||!window.__plannerRef){cloudStatus('Not saved · Realtime Database offline','bad');return false;}
  if(saveTimer){clearTimeout(saveTimer);saveTimer=null;}
  const ref=window.__plannerRef;
  // Snapshot at call-time; serialize writes so rapid actions cannot overtake one another.
  const stateSnapshot=structuredCloneSafe(state);
  const operation=async()=>{
    if(!cloudReady||ref!==window.__plannerRef)return false;
    try{
      window.__lastLocalWrite=Date.now();
      cloudStatus('Saving to Realtime Database…');
      await ref.set({
        state:stateSnapshot,
        schemaVersion:8,
        appName:'Study Command Center',
        firebaseProjectId:FIREBASE_CONFIG.projectId,
        dataScope:'single-user-shared-planner',
        updatedAt:firebase.database.ServerValue.TIMESTAMP
      });
      cloudStatus('Synced to Realtime Database','ok');
      $('firebaseNotice').textContent=`Connected to ${FIREBASE_CONFIG.projectId} · Single planner record saved successfully.`;
      $('firebaseNotice').className='notice green';
      return true;
    }catch(error){
      showFirebaseError(error,'save');
      return false;
    }
  };
  const pending=persistQueue.then(operation,operation);
  persistQueue=pending.then(()=>undefined,()=>undefined);
  return pending;
}
async function persistOrRollback(before,message='Save failed. Previous state restored; try again.') {
  const saved=await persistNow();
  if(!saved){state=before;renderAll();toast(message);return false;}
  return true;
}
function queueSave(){if(!cloudReady){cloudStatus('Not saved · Realtime Database offline','bad');return;}clearTimeout(saveTimer);cloudStatus('Saving…');saveTimer=setTimeout(()=>{saveTimer=null;persistNow();},350);}
function requireCloud(){if(!cloudReady){toast('Realtime Database connected nahi hai; action abhi save nahi hoga. Settings mein Retry Firebase connection dabao.');return false;}return true;}

function getMode(date){const wd=parseDate(date).getDay();if(wd===0)return 'holiday';if(state.dayModes[date]?.mode)return state.dayModes[date].mode;if(wd===6)return 'unset';return 'school';}
function modeLabel(mode){return mode==='school'?'School day':mode==='holiday'?'Holiday':mode==='missed'?'School missed':'Choose Saturday mode';}
function getStudyOrdinal(date){
  const diff=dayDiff(state.startDate,date);
  if(diff<0)return 0;
  let ordinal=0;
  for(let i=0;i<=diff;i++){
    const candidate=addDays(state.startDate,i);
    // Unselected Saturdays do not consume a roadmap day.
    if(getStudyProfile(candidate))ordinal++;
  }
  return ordinal;
}
function planDayWasCompletedBefore(subject,planDay,date){
  const cutoff=dateTimeMs(date,'00:00');
  const group=getChapterGroup(subject,Number(planDay));
  const full=getChapterCompletion(subject,group[0],group[1]);
  if(full?.completedAt&&Number(full.completedAt)<cutoff)return true;
  const priorDate=addDays(date,-1);
  return getPlanDayTaskRecords(subject,planDay).some(record=>taskStatusAsOf(record.id,priorDate,record.status||'upcoming')==='done');
}
function getPlanDay(subject,date){
  const raw=getStudyOrdinal(date);
  if(raw<1)return 0;
  const shiftUnits=(state.shiftEvents||[]).filter(x=>x.subject===subject&&x.effectiveDate<=date)
    .reduce((sum,x)=>sum+(Number.isFinite(Number(x.dayDelta))?Number(x.dayDelta):1),0);
  let planDay=Math.max(1,raw-shiftUnits),guard=0;
  // Keep today's assigned day stable after a same-day Done action. Completed days
  // only roll forward on later dates, so history and today's task IDs do not jump.
  while(planDay<=50&&planDayWasCompletedBefore(subject,planDay,date)&&guard++<50)planDay++;
  return planDay;
}
function getNextStudyDate(fromDate){
  for(let i=1;i<=21;i++){const candidate=addDays(fromDate,i);if(getStudyProfile(candidate))return candidate;}
  return addDays(fromDate,1);
}
function subjectChangeSlotKey(date,slotIndex){return `${date}__slot_${Number(slotIndex)}`;}
function isCoreSubject(subject){return Object.prototype.hasOwnProperty.call(SUBJECTS,subject);}
function isCoreStudyTask(task){return !!task&&isCoreSubject(task.subject)&&Number.isFinite(Number(task.planDay));}
function getPlanDayTaskRecords(subject,planDay,excludeTaskId=null){
  const records=new Map();
  const add=(id,record)=>{
    if(!record||id===excludeTaskId||record.subject!==subject||Number(record.planDay)!==Number(planDay)||!['study','rescheduled'].includes(record.kind))return;
    const prior=records.get(id);
    // state.tasks is the canonical status record; rescheduled/backlog are fallbacks.
    if(!prior||record===state.tasks?.[id])records.set(id,{...record,id});
  };
  Object.entries(state.rescheduled||{}).forEach(([id,record])=>add(id,record));
  Object.entries(state.backlog||{}).forEach(([id,record])=>add(id,record));
  Object.entries(state.tasks||{}).forEach(([id,record])=>add(id,record));
  return [...records.values()];
}
function taskHasPlanDayXP(record){
  if(!record||xpValueForTask(record)<=0)return false;
  if(record.xpAwarded===true)return true;
  // Legacy Done records without XP metadata had already received the original reward.
  return record.xpAwarded==null&&record.status==='done';
}
function setTaskRewardRecord(record,xpAwarded,value=0){
  if(!record?.id)return;
  const id=record.id;
  const base=state.tasks[id]||state.rescheduled[id]||state.backlog[id]||record;
  const updated={...base,xpAwarded:!!xpAwarded,xpAwardedValue:xpAwarded?Math.max(0,Number(value)||xpValueForTask(base)):0};
  state.tasks[id]=updated;
  if(state.rescheduled[id])state.rescheduled[id]={...state.rescheduled[id],xpAwarded:updated.xpAwarded,xpAwardedValue:updated.xpAwardedValue};
  if(state.backlog[id])state.backlog[id]={...state.backlog[id],xpAwarded:updated.xpAwarded,xpAwardedValue:updated.xpAwardedValue};
}
function getOtherPlanDayRewardOwner(task){
  if(!isCoreStudyTask(task))return null;
  return getPlanDayTaskRecords(task.subject,task.planDay,task.id).find(taskHasPlanDayXP)||null;
}
function reconcilePlanDayRewards(){
  const groups=new Map();let changed=false;
  Object.values({...(state.backlog||{}),...(state.rescheduled||{}),...(state.tasks||{})}).forEach(record=>{
    if(!isCoreStudyTask(record))return;
    const key=`${record.subject}:${Number(record.planDay)}`;
    if(!groups.has(key))groups.set(key,[]);
  });
  for(const [key] of groups){
    const [subject,dayText]=key.split(':');
    const records=getPlanDayTaskRecords(subject,Number(dayText));
    const owners=records.filter(taskHasPlanDayXP);
    if(owners.length<=1){
      const only=owners[0];
      if(only&&only.xpAwarded!==true){setTaskRewardRecord(only,true,Number(only.xpAwardedValue)||xpValueForTask(only));changed=true;}
      continue;
    }
    owners.sort((a,b)=>Number(a.completedAt||a.updatedAt||0)-Number(b.completedAt||b.updatedAt||0));
    const keep=owners[0];
    if(keep.xpAwarded!==true){setTaskRewardRecord(keep,true,Number(keep.xpAwardedValue)||xpValueForTask(keep));changed=true;}
    owners.slice(1).forEach(extra=>{
      const value=Number(extra.xpAwardedValue)||xpValueForTask(extra);
      state.xp=Math.max(0,Number(state.xp||0)-value);
      setTaskRewardRecord(extra,false,0);changed=true;
    });
  }
  return changed;
}
function resolvePlanDayBacklogs(subject,planDay,completedTaskId,now){
  const resolved=[];
  Object.entries(state.backlog||{}).forEach(([id,item])=>{
    if(id===completedTaskId||!item||item.subject!==subject||Number(item.planDay)!==Number(planDay)||!['open','scheduled'].includes(item.state))return;
    resolved.push({id,previousState:item.state,previousDecision:item.decision||null});
    item.state='completed';item.decision='plan-day-completed';item.completedAt=now;item.resolvedByTaskId=completedTaskId;
    markBacklogAlerts(id,'completed','Another saved session completed this Plan Day; duplicate backlog entry closed.');
  });
  return resolved;
}
function restorePlanDayBacklogs(task,entries){
  if(!isCoreStudyTask(task)||!Array.isArray(entries)||!entries.length)return;
  // If another copy of this Plan Day remains Done, its backlog stays resolved.
  if(statusForPlanDay(task.subject,Number(task.planDay))==='done')return;
  entries.forEach(saved=>{
    const item=state.backlog?.[saved.id];
    if(!item||item.resolvedByTaskId!==task.id)return;
    item.state=saved.previousState||'open';item.decision=saved.previousDecision||null;
    delete item.completedAt;delete item.resolvedByTaskId;
    state.alerts.filter(a=>a.metaTaskId===saved.id&&a.actionType==='backlog-created').forEach(a=>{
      a.read=false;a.resolved=null;a.resolvedAt=null;a.backlogState='open';
    });
  });
}
function transferPlanDayBacklogResolution(task,entries){
  if(!isCoreStudyTask(task)||!Array.isArray(entries)||!entries.length)return;
  if(statusForPlanDay(task.subject,Number(task.planDay))!=='done')return;
  const keeper=getPlanDayTaskRecords(task.subject,task.planDay,task.id).find(r=>r.status==='done');
  if(!keeper)return;
  const base=state.tasks[keeper.id]||state.rescheduled[keeper.id]||keeper;
  const merged=[...(base.resolvedPlanDayBacklogs||[])];
  const seen=new Set(merged.map(x=>x.id));
  entries.forEach(x=>{
    if(x?.id&&!seen.has(x.id)){merged.push(x);seen.add(x.id);}
    const item=state.backlog?.[x?.id];if(item)item.resolvedByTaskId=keeper.id;
  });
  state.tasks[keeper.id]={...base,resolvedPlanDayBacklogs:merged};
}
function reconcilePlanDayBacklogs(){
  let changed=false;const groups=new Map();
  Object.values(state.backlog||{}).forEach(item=>{
    if(!item||!['open','scheduled'].includes(item.state)||!isCoreStudyTask(item))return;
    const key=`${item.subject}:${Number(item.planDay)}`;
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(item);
  });
  for(const [key,items] of groups){
    const [subject,day]=key.split(':');
    if(statusForPlanDay(subject,Number(day))!=='done')continue;
    const doneRecord=getPlanDayTaskRecords(subject,Number(day)).find(r=>r.status==='done');
    if(!doneRecord)continue;
    const owner=state.tasks[doneRecord.id]||doneRecord;
    const resolved=[...(owner.resolvedPlanDayBacklogs||[])];const seen=new Set(resolved.map(x=>x.id));
    items.forEach(item=>{
      if(!seen.has(item.id)){resolved.push({id:item.id,previousState:item.state,previousDecision:item.decision||null});seen.add(item.id);}
      item.state='completed';item.decision='plan-day-completed';item.completedAt=Number(owner.completedAt||owner.updatedAt)||Date.now();item.resolvedByTaskId=doneRecord.id;
      markBacklogAlerts(item.id,'completed','This Plan Day is already completed by a saved session.');changed=true;
    });
    state.tasks[doneRecord.id]={...owner,resolvedPlanDayBacklogs:resolved};
  }
  return changed;
}
function taskSubjectName(task){
  if(!task)return 'Study';
  if(task.subject==='other')return task.customSubjectName||'Other';
  return SUBJECTS[task.subject]?.name||'Study';
}
function getSubjectPlanFinish(subject,extraShift=null){
  const prior=state.shiftEvents;
  if(extraShift)state.shiftEvents=[...prior,extraShift];
  let result=null;
  for(let i=0;i<220;i++){
    const date=addDays(state.startDate,i);
    if(getStudyProfile(date)&&getPlanDay(subject,date)>=50){result=date;break;}
  }
  if(extraShift)state.shiftEvents=prior;
  return result;
}
function getStudyProfile(date){
  const wd=parseDate(date).getDay(),mode=getMode(date),holiday=mode==='holiday'||mode==='missed';
  if(mode==='unset')return null;
  if(holiday){
    return {
      label:'Holiday study plan', focusMinutes:110,
      sessions:[
        {subject:'acc',start:'11:00',end:'11:40'},
        {subject:'eco',start:'11:50',end:'12:30'},
        {subject:'bst',start:'12:40',end:'13:10'}
      ],
      breaks:[
        {start:'11:40',end:'11:50',title:'10-minute water + movement break',detail:'Paani piyo, 2–3 minute walk/stretch karo. Phone scrolling nahi.'},
        {start:'12:30',end:'12:40',title:'10-minute reset break',detail:'Washroom, water, eyes rest. 12:40 PM par next block start karo.'}
      ],
      wrap:{start:'13:10',end:'13:15',title:'5-minute study recap',detail:'School ka recap nahi. Sirf aaj ke teen study blocks se ek-ek key point ya doubt likho.'},
      extra:{start:'14:30',end:'15:30'},
      note:'10–11 AM system setup; 11–1:15 three timed subject blocks; 1:15 tabla; lunch/rest; 2:30–3:30 extra practice.'
    };
  }
  const profiles={
    1:{label:'Monday school-day plan',focusMinutes:120,sessions:[{subject:'acc',start:'16:15',end:'16:55'},{subject:'eco',start:'17:05',end:'17:45'},{subject:'bst',start:'18:45',end:'19:25'}],breaks:[{start:'16:55',end:'17:05',title:'10-minute water break',detail:'Paani, stretch, aankhon ko rest; phone side mein.'},{start:'17:45',end:'18:00',title:'15-minute reset before tabla',detail:'Water, washroom, tabla setup. Self-practice 6 PM par start hogi.'},{start:'18:30',end:'18:45',title:'15-minute post-tabla recovery',detail:'Hands relax, water, freshen up; phir last study block.'}],wrap:{start:'19:25',end:'19:40',title:'15-minute study recap + doubt list',detail:'Aaj ke ACC/ECO/BST blocks se jo padha wahi recall karo. Jo nahi hua use completed mat mark karo.'},note:'School ke baad 3 timed study blocks, 30-minute tabla self-practice, recap and dinner.'},
    2:{label:'Tuesday tabla-class day',focusMinutes:70,sessions:[{subject:'acc',start:'19:10',end:'19:35'},{subject:'eco',start:'19:40',end:'20:00'},{subject:'bst',start:'20:30',end:'20:55'}],breaks:[{start:'19:35',end:'19:40',title:'5-minute reset',detail:'Water + short stretch. Next block 7:40 PM.'}],wrap:{start:'20:55',end:'21:00',title:'5-minute close + wind down',detail:'Aaj jo padha sirf uska quick recall; bag/books close karke sleep routine.'},note:'4 PM tabla self-practice, 4:30–7 PM class; short study touchpoints around dinner; 9 PM sleep.'},
    3:{label:'Wednesday tabla-class day',focusMinutes:110,sessions:[{subject:'acc',start:'16:15',end:'16:55'},{subject:'eco',start:'17:00',end:'17:40'},{subject:'bst',start:'17:50',end:'18:20'}],breaks:[{start:'16:55',end:'17:00',title:'5-minute water reset',detail:'Paani aur quick stretch. Phone scrolling nahi.'},{start:'17:40',end:'17:50',title:'10-minute reset',detail:'Water and get ready for the final short study block.'}],wrap:{start:'18:20',end:'18:25',title:'5-minute study recap',detail:'Aaj ke completed study blocks ka one-line recall; school recap assume nahi kiya gaya.'},note:'4:15–6:25 focused study in three blocks; 6:30–9 PM tabla class; class ke baad sleep.'},
    4:{label:'Thursday tabla-class day',focusMinutes:70,sessions:[{subject:'acc',start:'19:10',end:'19:35'},{subject:'eco',start:'19:40',end:'20:00'},{subject:'bst',start:'20:30',end:'20:55'}],breaks:[{start:'19:35',end:'19:40',title:'5-minute reset',detail:'Water + short stretch. Next block 7:40 PM.'}],wrap:{start:'20:55',end:'21:00',title:'5-minute close + wind down',detail:'Sirf aaj ke actual study blocks ka quick recall; phir day close.'},note:'4:30–7 PM tabla class; 7:10 PM se three short study touchpoints with dinner break; sleep 9 PM.'},
    5:{label:'Friday tabla-class day',focusMinutes:105,sessions:[{subject:'acc',start:'16:15',end:'16:55'},{subject:'eco',start:'17:05',end:'17:45'},{subject:'bst',start:'17:55',end:'18:20'}],breaks:[{start:'16:55',end:'17:05',title:'10-minute water break',detail:'Paani, walk/stretch; no phone scrolling.'},{start:'17:45',end:'17:55',title:'10-minute reset',detail:'Eyes rest, water, class ke liye prepare.'}],wrap:{start:'18:20',end:'18:25',title:'5-minute study recap',detail:'Aaj ke padhaye gaye points ka quick recall; phir tabla class ke liye ready.'},note:'4:15–6:25 three study blocks; 6:30–9 PM tabla class; class ke baad sleep.'},
    6:{label:'Saturday school-day plan',focusMinutes:120,sessions:[{subject:'acc',start:'16:15',end:'16:55'},{subject:'eco',start:'17:05',end:'17:45'},{subject:'bst',start:'19:00',end:'19:40'}],breaks:[{start:'16:55',end:'17:05',title:'10-minute water break',detail:'Paani, walk/stretch. No mobile scrolling.'},{start:'17:45',end:'18:15',title:'30-minute reset + tabla setup',detail:'Rest, water, tabla setup. Self-practice starts at 6:15 PM.'},{start:'18:45',end:'19:00',title:'15-minute post-tabla recovery',detail:'Hands relax, water, freshen up; then final study block.'}],wrap:{start:'19:40',end:'19:55',title:'15-minute study recap + doubt list',detail:'Teen study blocks mein jo actual mein padha, uska quick recall; school ka recap nahi.'},note:'Saturday school mode: school ke baad three study blocks, 30-minute tabla self-practice, then dinner.'}
  };
  const p=profiles[wd];
  if(!p)return null;
  // Class days use shorter blocks because fixed tabla commitments are not moved.
  if(wd===6)p.extra=null;
  return p;
}
function getStudyWindow(date){
  const p=getStudyProfile(date);
  if(!p)return null;
  const minutes=p.sessions.reduce((sum,x)=>sum+(minOf(x.end)-minOf(x.start)),0);
  const extraMinutes=p.extra?(minOf(p.extra.end)-minOf(p.extra.start)):0;
  return {start:p.sessions[0].start,end:p.sessions[p.sessions.length-1].end,minutes,extraMinutes,label:p.label};
}
function buildStudyGuide(subject,planDay,duration){
  const title=SUBJECTS[subject].name;
  if(duration>=35){
    const output=subject==='acc'?'1–2 journal entries ya aaj ke concept ka numerical independently solve karo.':subject==='eco'?'Ek diagram, formula-based numerical ya short answer solve karo.':'NCERT keywords ke saath ek short answer ya case-study identification karo.';
    return `Is ${duration}-minute block ko aise use karo: 5 min previous completed topic ka closed-book recall; 25 min ${title} Day ${planDay} ka aaj ka topic; last ${duration-30} min: ${output}`;
  }
  if(duration>=25){
    const output=subject==='acc'?'ek journal entry / numerical step independently likho.':subject==='eco'?'ek key formula, diagram ya short numerical attempt karo.':'3–4 NCERT keywords likho aur ek case point identify karo.';
    return `Short-day touchpoint (${duration} min): 5 min recall; 15 min aaj ke assigned subtopic par focus; last 5 min: ${output} Detailed practice ko next longer block / weekend practice lab mein continue karo.`;
  }
  return `Light touchpoint (${duration} min): 3 min key-point recall; 12 min aaj ke assigned subtopic ko samjho; last 5 min mein 3 key points likho. Isse complete chapter samajhkar mark mat karna; detailed practice longer study block mein continue hogi.`;
}

// Clear chapter mapping for the existing 50-day plans. This is presentation metadata only;
// it does not alter task IDs, completion state, schedule dates, or Firebase paths.
const CHAPTER_GROUPS = {
  acc: [
    [1,4,'Foundation bridge · Class XI basics'],
    [5,8,'Chapter 1 · Accounting for Partnership Firms – Fundamentals'],
    [9,11,'Chapter 2 · Goodwill – Nature and Valuation'],
    [12,14,'Chapter 3 · Change in Profit Sharing Ratio Among Existing Partners'],
    [15,19,'Chapter 4 · Admission of a Partner'],
    [20,24,'Chapter 5 · Retirement and Death of a Partner'],
    [25,28,'Chapter 6 · Dissolution of Partnership Firm'],
    [29,32,'Chapter 7 · Accounting for Share Capital'],
    [33,34,'Chapter 8 · Accounting for Debentures'],
    [35,36,'Chapter 9 · Financial Statements of a Company and Analysis'],
    [37,40,'Chapter 10 · Accounting Ratios'],
    [41,44,'Chapter 11 · Cash Flow Statement'],
    [45,45,'Project Work and Viva'],
    [46,50,'Final revision · Mixed practice and mock tests']
  ],
  eco: [
    [1,7,'Unit 1 · National Income and Related Aggregates'],
    [8,10,'Unit 2 · Money and Banking'],
    [11,16,'Unit 3 · Determination of Income and Employment'],
    [17,19,'Unit 4 · Government Budget and the Economy'],
    [20,22,'Unit 5 · Balance of Payments'],
    [23,28,'Unit 6 · Development Experience (1947–90) and Economic Reforms'],
    [29,31,'Unit 7 · Human Capital Formation'],
    [32,34,'Unit 8 · Rural Development'],
    [35,38,'Unit 9 · Employment: Growth, Informalisation and Other Issues'],
    [39,41,'Unit 10 · Sustainable Economic Development'],
    [42,44,'Unit 11 · Development Experience of India – Comparison with Neighbours'],
    [45,45,'Project Work and Viva'],
    [46,46,'Macroeconomics · Complete revision'],
    [47,47,'Indian Economic Development · Complete revision'],
    [48,48,'Mixed practice test'],
    [49,49,'Full sample paper'],
    [50,50,'Final analysis and correction']
  ],
  bst: [
    [1,3,'Chapter 1 · Nature and Significance of Management'],
    [4,7,'Chapter 2 · Principles of Management'],
    [8,9,'Chapter 3 · Business Environment'],
    [10,12,'Chapter 4 · Planning'],
    [13,15,'Chapter 5 · Organising'],
    [16,19,'Chapter 6 · Staffing'],
    [20,23,'Chapter 7 · Directing'],
    [24,25,'Chapter 8 · Controlling'],
    [26,28,'Chapter 9 · Financial Management'],
    [29,30,'Chapter 10 · Financial Markets'],
    [31,35,'Chapter 11 · Marketing Management'],
    [36,38,'Chapter 12 · Consumer Protection'],
    [39,40,'Project Work and Viva Preparation'],
    [41,50,'Complete revision · Case studies and tests']
  ]
};
function chapterForPlanDay(subject, day) {
  const group=(CHAPTER_GROUPS[subject]||[]).find(([from,to])=>day>=from&&day<=to);
  return group ? group[2] : 'Chapter details not mapped';
}
function cleanTopicLine(value) {
  return String(value||'').replace(/^[-•*\d.)\s]+/,'').replace(/[.;]+$/,'').trim();
}
function splitTopicText(value) {
  const text=cleanTopicLine(value);
  if(!text)return [];
  // In the Accountancy/BST plan, one line often contains a comma-separated topic list.
  return text.split(/,\s+/).map(cleanTopicLine).filter(Boolean);
}
function parseRoadmapDetail(detail, title='') {
  const sections={topics:[],subtopics:[],practice:[],other:[]};
  const headingMap={
    'topic':'topics','topics':'topics','subtopics':'subtopics','subtopic understanding':'subtopics',
    'important subtopics':'subtopics','practice':'practice','numerical practice':'practice',
    'test':'practice','final chapter test':'practice','completion target':'practice','target':'practice',
    'formula notebook':'other','special cbse points':'other','important practice areas':'practice',
    'revision':'other','important':'other'
  };
  let active='topics';
  let sawHeading=false;
  for(const rawLine of String(detail||'').split(/\r?\n/)){
    const line=rawLine.trim();
    if(!line)continue;
    const match=line.match(/^([^:]{2,55}):\s*(.*)$/);
    if(match){
      const key=match[1].trim().toLowerCase();
      if(headingMap[key]){
        active=headingMap[key];sawHeading=true;
        if(match[2].trim())sections[active].push(...splitTopicText(match[2]));
        continue;
      }
    }
    sections[active].push(...(line.includes(',')?splitTopicText(line):[cleanTopicLine(line)]));
  }
  for(const key of Object.keys(sections))sections[key]=[...new Set(sections[key].filter(Boolean))];
  if(!sawHeading){
    let plain=String(detail||'').trim();
    const colon=plain.indexOf(':');
    if(colon>0 && colon<70){
      const prefix=plain.slice(0,colon).trim().toLowerCase();
      const target=String(title||'').trim().toLowerCase();
      if(prefix===target || target.startsWith(prefix) || prefix.length<28)plain=plain.slice(colon+1).trim();
    }
    sections.topics=splitTopicText(plain.replace(/\n/g,', '));
  }
  if(!sections.topics.length && sections.subtopics.length){
    sections.topics=sections.subtopics.slice(0,4);
  }
  return sections;
}
function studyBlockMethod(task) {
  const d=Number(task.duration||0), subject=task.subject;
  const label=subject==='acc'?'numerical / journal entry':subject==='eco'?'diagram / numerical / short answer':'NCERT keywords / written answer';
  if(d>=35){
    const apply=subject==='acc'?10:subject==='eco'?10:8;
    const recall=5,check=5,learn=d-recall-apply-check;
    const action=subject==='acc'
      ?'Aaj ke concept se 1 similar journal entry ya numerical bina solution dekhe solve karo, phir working check karo.'
      :subject==='eco'
        ?'Aaj ke concept ka diagram ya formula-based numerical khud banao/solve karo; answer aur units check karo.'
        :'Aaj ke NCERT topic par 3–4 keywords ke saath ek short board-style answer ya case-study point likho.';
    return `TOTAL ${d} MIN FOCUSED STUDY — 5 min: pichhle completed topic ka recall (Day 1 ho toh key terms preview); ${learn} min: aaj ka exact topic NCERT/notes se samjho; ${apply} min: ${action} Last 5 min: answer check karo aur ek doubt/weak point note karo.`;
  }
  const recall=d>=30?3:3,check=3,apply=d>=30?7:6,learn=d-recall-apply-check;
  const action=subject==='acc'
    ?'1 journal entry ka main adjustment / numerical step khud likho.'
    :subject==='eco'
      ?'1 formula, diagram ya short numerical bina dekhe attempt karo.'
      :'3–4 NCERT keywords likho aur unse 2–3 line ka answer banao.';
  return `TOTAL ${d} MIN FOCUSED STUDY — ${recall} min: quick recall; ${learn} min: aaj ka exact topic samjho; ${apply} min: ${action} Last ${check} min: answer check karo aur doubt mark karo. Ye short touchpoint hai; full chapter completion nahi.`;
}
function renderStudyBreakdown(task, variant='timeline') {
  const day=Number(task.planDay||0), subj=SUBJECTS[task.subject];
  const chapter=chapterForPlanDay(task.subject,day);
  const item=ROADMAPS[task.subject]?.[String(day)];
  const parsed=parseRoadmapDetail(item?.detail||task.detail, item?.title||task.title);
  const shown=parsed.topics.slice(0,3);
  const remaining=Math.max(0,parsed.topics.length-shown.length);
  const chapterProgress=getChapterProgress(task.subject,day,task.date||null);
  const chapterStatus=chapterProgress.complete
    ? 'CHAPTER COMPLETE'
    : `${chapterProgress.done}/${chapterProgress.total} plan days done · ${chapterProgress.remaining} remaining`;
  const list=(arr)=>arr.length?`<ul>${arr.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>`:'<p class="study-empty-line">Is day ke source plan mein separate list nahi di gayi.</p>';
  const practice=parsed.practice.length?`<div class="study-detail-section"><span>Practice / output</span>${list(parsed.practice)}</div>`:'';
  const subtopics=parsed.subtopics.length?`<div class="study-detail-section"><span>Subtopics to understand</span>${list(parsed.subtopics)}</div>`:'';
  const other=parsed.other.length?`<div class="study-detail-section"><span>Extra notes</span>${list(parsed.other)}</div>`:'';
  const completionNote=task.chapterFullCompleted
    ? '<small class="chapter-coverage-note">This chapter was manually confirmed as fully covered. This task does not add study minutes or XP.</small>'
    : task.planDayCoveredByOther
      ? '<small class="chapter-coverage-note">This Plan Day is already completed in another saved / catch-up session. No duplicate XP or study minutes are added here.</small>'
      : '<small class="chapter-coverage-note">Done marks this Plan Day. The chapter completes only when every Plan Day in this chapter is Done.</small>';
  return `<div class="study-breakdown ${variant==='target'?'target-view':''}">
    <div class="study-id-row"><span class="tag">FOCUSED STUDY · ${Number(task.duration||0)} MIN</span>${variant==='target'?'':`<span class="study-subject-pill">${escapeHTML(subj?.name||'Study')}</span>`}<span class="study-day-pill">PLAN DAY ${day}</span></div>
    <div class="study-field"><span>CHAPTER / UNIT</span><strong>${escapeHTML(chapter)}</strong></div>
    <div class="chapter-progress-inline ${chapterProgress.complete?'complete':''}"><strong>${escapeHTML(chapterStatus)}</strong>${completionNote}</div>
    <div class="study-field focus"><span>TODAY'S EXACT TOPIC</span><strong>${escapeHTML(item?.title||task.title)}</strong></div>
    <div class="study-topic-preview"><span>TOPICS IN THIS SESSION</span>${shown.length?`<ul>${shown.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul>`:'<p>Open the full plan for topic details.</p>'}${remaining?`<small>+ ${remaining} more topic(s) inside details</small>`:''}</div>
    <details class="study-more"><summary>Open full subtopics + what to do in this block</summary>
      ${parsed.topics.length?`<div class="study-detail-section"><span>All topics</span>${list(parsed.topics)}</div>`:''}
      ${subtopics}${practice}${other}
      <div class="study-action-plan"><span>HOW TO USE THESE ${Number(task.duration||0)} MINUTES</span><p>${escapeHTML(studyBlockMethod(task))}</p></div>
    </details>
  </div>`;
}
function scheduledStudyTasks(date){
  const profile=getStudyProfile(date);
  if(!profile)return [];
  const tasks=[];
  const overrides=profile.sessions.map((session,slotIndex)=>({session,slotIndex,change:state.subjectChanges?.[subjectChangeSlotKey(date,slotIndex)]||null}));
  const consumedPlanDays=new Set(overrides.filter(x=>x.change&&isCoreSubject(x.change.subject)&&Number.isFinite(Number(x.change.planDay)))
    .map(x=>`${x.change.subject}:${Number(x.change.planDay)}`));
  overrides.forEach(({session,slotIndex,change})=>{
    const duration=minOf(session.end)-minOf(session.start);
    if(change){
      const saved=state.tasks[change.id];
      const day=Number(change.planDay);
      const chapterGroup=isCoreSubject(change.subject)&&Number.isFinite(day)?getChapterGroup(change.subject,day):null;
      const chapterRecord=chapterGroup?chapterCompletionAsOf(change.subject,chapterGroup[0],chapterGroup[1],date):null;
      const chapterFullCompleted=!!chapterRecord?.completedAt;
      const ownStatus=taskStatusAsOf(change.id,date,saved?.status||change.status||'pending');
      const planDayCoveredByOther=!chapterFullCompleted&&isCoreSubject(change.subject)&&Number.isFinite(day)&&
        statusForPlanDay(change.subject,day,date)==='done'&&ownStatus!=='done';
      const status=chapterFullCompleted||planDayCoveredByOther?'done':ownStatus;
      tasks.push({...change,date,start:session.start,end:session.end,slotIndex,duration,chapterFullCompleted,planDayCoveredByOther,
        manualChapterCoverage:chapterFullCompleted&&!saved?.actualMinutes,
        kind:change.subject==='other'?'otherStudy':'study',status,
        actualMinutes:saved?.actualMinutes??(chapterFullCompleted||planDayCoveredByOther?0:undefined)});
      return;
    }
    const sub=session.subject,planDay=getPlanDay(sub,date),item=ROADMAPS[sub]?.[String(planDay)];
    if(!item||consumedPlanDays.has(`${sub}:${planDay}`))return;
    const id=`${date}_${sub}_D${planDay}`;
    const chapterGroup=getChapterGroup(sub,planDay);
    const chapterRecord=chapterCompletionAsOf(sub,chapterGroup[0],chapterGroup[1],date);
    const chapterFullCompleted=!!chapterRecord?.completedAt;
    const saved=state.tasks[id];
    const ownStatus=taskStatusAsOf(id,date,saved?.status||'pending');
    const planDayCoveredByOther=!chapterFullCompleted&&statusForPlanDay(sub,planDay,date)==='done'&&ownStatus!=='done';
    const status=chapterFullCompleted||planDayCoveredByOther?'done':ownStatus;
    tasks.push({id,date,start:session.start,end:session.end,title:`${SUBJECTS[sub].short} · Day ${planDay} — ${item.title}`,
      detail:`${item.detail}\n\n${buildStudyGuide(sub,planDay,duration)}`,subject:sub,planDay,kind:'study',
      status,duration,source:'roadmap',slotIndex,chapterFullCompleted,planDayCoveredByOther,
      manualChapterCoverage:chapterFullCompleted&&!Number(saved?.actualMinutes),
      actualMinutes:saved?.actualMinutes??(chapterFullCompleted||planDayCoveredByOther?0:undefined)});
  });
  (profile.breaks||[]).forEach((b,i)=>tasks.push({id:`${date}_study_break_${i}`,date,start:b.start,end:b.end,title:b.title,detail:b.detail,kind:'break',status:'fixed'}));
  if(profile.wrap)tasks.push({id:`${date}_study_wrap`,date,start:profile.wrap.start,end:profile.wrap.end,title:profile.wrap.title,detail:profile.wrap.detail,kind:'break',status:'fixed'});
  if(profile.extra){
    const id=`${date}_extra_practice_lab`;
    tasks.push({id,date,start:profile.extra.start,end:profile.extra.end,title:'Extra practice lab · weakest topic',detail:'60-minute extension: 10 min choose today’s weakest topic from Accountancy / Economics / BST; 40 min solve independently (numericals, diagrams, case study or board question); 10 min check and correct mistakes. Ye next roadmap day nahi hai—sirf deeper practice hai.',kind:'practice',duration:60,status:taskStatusAsOf(id,date,state.tasks[id]?.status||'pending'),source:'extra-practice'});
  }
  return tasks;
}
function routineTasks(date){
  const wd=parseDate(date).getDay(),mode=getMode(date),holiday=mode==='holiday'||mode==='missed';
  const out=[];
  const add=(id,start,end,title,kind,detail='')=>{const taskId=`${date}_${id}`;out.push({id:taskId,date,start,end,title,kind,detail,status:taskStatusAsOf(taskId,date,state.tasks[taskId]?.status||'fixed')});};
  // Exercise timing was not supplied; retain it as an untimed morning anchor.
  const exerciseId=`${date}_exercise`;
  out.push({id:exerciseId,date,start:null,end:null,title:'Morning exercise / getting ready',kind:'anchor',detail:'Exercise ends around 5:40–6:00 AM. Exact start time was not specified; school mornings are not used for study.',status:taskStatusAsOf(exerciseId,date,state.tasks[exerciseId]?.status||'fixed')});

  if(holiday){
    add('system-start','10:00','11:00','Start day + system setup','anchor','10–11 AM: freshen up, breakfast / light snack, desk set-up, water bottle ready, open today’s roadmap. Study begins at 11 AM.');
    if(wd===0||wd===6){
      add('tabla-practice','13:15','13:45','Tabla self-practice · 30 min','tablaPractice','Fixed placement in the holiday routine. Extend toward 60 minutes only if the day allows.');
    }
    add('lunch-rest','13:45','14:30','Lunch + rest','anchor','Lunch, water and a proper rest. No study target during this break.');
    add('practice-lab-break','15:30','15:45','15-minute refresh break','break','Water, light snack if hungry, walk/stretch.');
    const flexEnds={0:'19:45',1:'18:00',2:'16:00',3:'18:25',4:'16:00',5:'18:25',6:'19:45'};
    const flexEnd=flexEnds[wd]||'19:45';
    if(minOf(flexEnd)>minOf('15:45'))add('personal-flex','15:45',flexEnd,'Personal / family work / free time','flex','Open buffer until the next fixed tabla commitment. Father’s work or other plans can fit here; add a Busy Block if a specific time becomes occupied.');
  }else if(wd!==0){
    add('school','07:30','15:30','School','school','School commitment. No study block is assumed during school. Usual return around 3:30 PM.');
    add('return-reset','15:30','16:00','Travel + reset after school','anchor','Reach home, change, wash up and reset before planned work.');
    if([1,3,5,6].includes(wd))add('after-school-snack','16:00','16:15','Water + light snack / settle down','anchor','Water and a light snack if hungry. Keep this 15-minute transition screen-light before the first focus block.');
  }

  // Fixed tabla commitments stay in place even when School / Missed day mode is selected.
  if(wd===1){
    add('tabla-practice','18:00','18:30','Tabla self-practice · 30 min','tablaPractice','Compulsory weekly self-practice target; extend toward 60 minutes when suitable.');
  }
  if(wd===2){
    add('tabla-practice','16:00','16:30','Tabla self-practice · 30 min','tablaPractice','Preferred Tuesday self-practice before class.');
    add('tabla-class','16:30','19:00','Tabla class','tablaClass','Fixed weekly class commitment.');
    add('post-class-reset','19:00','19:10','Return + refresh','anchor','Water, wash up and settle for the short evening study blocks.');
  }
  if(wd===3){
    add('pre-tabla','18:25','18:30','Get ready / leave for tabla','anchor','Keep this short transition clear before the fixed 6:30 PM class.');
    add('tabla-class','18:30','21:00','Tabla class','tablaClass','Fixed weekly class. Return around 9 PM; sleep after returning.');
  }
  if(wd===4){
    add('pre-tabla','16:00','16:30','Transition / get ready for tabla','anchor','Short transition before leaving for the 4:30 PM class.');
    add('tabla-class','16:30','19:00','Tabla class','tablaClass','Fixed weekly class commitment.');
    add('post-class-reset','19:00','19:10','Return + refresh','anchor','Water, wash up and settle for the short evening study blocks.');
  }
  if(wd===5){
    add('pre-tabla','18:25','18:30','Get ready / leave for tabla','anchor','Keep this short transition clear before the fixed 6:30 PM class.');
    add('tabla-class','18:30','21:00','Tabla class','tablaClass','Fixed weekly class. Return around 9 PM; sleep after returning.');
  }
  if(wd===6&&!holiday){
    add('tabla-practice','18:15','18:45','Tabla self-practice · 30 min','tablaPractice','Compulsory Saturday self-practice target; extend toward 60 minutes when suitable.');
  }

  if([0,1,2,4,6].includes(wd)){
    add('dinner','20:00','20:30','Dinner','anchor','Usual dinner window. Eat without rushing; no study scheduled here.');
    if(![2,4].includes(wd))add('wind-down','20:30','21:00','Wind down + prepare for sleep','anchor','Close books/screens, set tomorrow’s first task, relax and get ready for 9 PM sleep.');
    add('sleep','21:00','21:15','Sleep','anchor','Usual 9 PM sleep target.');
  }else if([3,5].includes(wd)){
    add('sleep-after-class','21:00','21:15','Return from tabla + sleep','anchor','Tabla class ends around 9 PM; return home and sleep. No study after class.');
  }
  return out;
}
function allTasksForDate(date){
  const tasks=[...routineTasks(date),...scheduledStudyTasks(date)];
  Object.values(state.busyBlocks).filter(b=>b.date===date).forEach(b=>tasks.push({id:b.id,date,start:b.start,end:b.end,title:b.name,kind:'busy',detail:b.reason||'Busy block',status:taskStatusAsOf(b.id,date,state.tasks[b.id]?.status||'fixed')}));
  Object.values(state.rescheduled).filter(x=>x.date===date).forEach(r=>{
    const savedStatus=taskStatusAsOf(r.id,date,state.tasks[r.id]?.status||r.status||'pending');
    if(!['pending','done','skipped'].includes(savedStatus))return;
    const core=isCoreSubject(r.subject)&&Number.isFinite(Number(r.planDay));
    // Hide only an unfinished duplicate when the Plan Day is already complete.
    // Keep a genuinely Done / Skipped catch-up visible in its own date's history.
    if(core&&savedStatus==='pending'&&statusForPlanDay(r.subject,Number(r.planDay),date)==='done')return;
    if(core&&savedStatus==='pending'){
      const [from,to]=getChapterGroup(r.subject,Number(r.planDay));
      if(chapterCompletionAsOf(r.subject,from,to,date)?.completedAt)return;
    }
    tasks.push({...r,kind:'rescheduled',title:`Catch-up · ${r.title}`,detail:r.detail||'Rescheduled backlog topic',status:savedStatus});
  });
  return tasks.sort((a,b)=>(a.start||'00:00').localeCompare(b.start||'00:00'));
}
function isOverdue(task,now=new Date()){if(task?.chapterFullCompleted||!task.start||!task.end||task.status!=='pending'||!['study','rescheduled','otherStudy'].includes(task.kind))return false;return dateTimeMs(task.date,task.end)<now.getTime();}
function statusLabel(task){if(task.chapterFullCompleted)return '<span class="tag good">Chapter covered</span>';if(task.planDayCoveredByOther)return '<span class="tag good">Done via saved / catch-up session</span>';if(task.status==='done')return '<span class="tag good">Done</span>';if(task.status==='skipped')return '<span class="tag late">Skipped</span>';if(isOverdue(task))return '<span class="tag late">Needs review</span>';if(task.kind==='study'||task.kind==='otherStudy')return '<span class="tag">Study</span>';if(task.kind==='practice')return '<span class="tag">Study extension</span>';if(task.kind==='break')return '<span class="tag">Break</span>';if(task.kind==='flex')return '<span class="tag">Flexible</span>';if(task.kind==='tablaClass')return '<span class="tag warn">Tabla class</span>';if(task.kind==='tablaPractice')return '<span class="tag warn">Tabla practice</span>';if(task.kind==='busy')return '<span class="tag warn">Busy</span>';if(task.kind==='rescheduled')return '<span class="tag warn">Catch-up</span>';return '<span class="tag">Routine</span>'; }
function taskHTML(t){
  const over=isOverdue(t),cls=['task',t.status==='done'?'done':'',over?'overdue':''].join(' ');
  const current=currentlyActiveTask(t);const time=t.start?`${fmtTime(t.start)}<small>${fmtTime(t.end)}</small>`:'<span class="muted">Morning</span>';
  const buttons=taskActionButtons(t);
  const study=['study','rescheduled'].includes(t.kind)&&isCoreStudyTask(t);
  const content=study?renderStudyBreakdown(t,'timeline'):`<div class="task-title">${escapeHTML(t.title)}</div><div class="task-detail">${escapeHTML(t.detail||t.kind||'')}</div>`;
  const changeButton=['study','otherStudy'].includes(t.kind)&&Number.isInteger(t.slotIndex)?`<button class="mini-button subject-change-btn" data-subject-change="1" data-task-id="${escapeHTML(t.id)}" data-task-date="${escapeHTML(t.date)}">Subject change</button>`:'';
  return `<div class="${cls}${current?' current':''}"><div class="task-time">${time}</div><div class="task-main-content">${content}<div style="margin-top:7px">${statusLabel(t)}</div></div><div class="task-actions">${buttons}${changeButton}</div></div>`;
}
function currentlyActiveTask(t){if(!t.start||!t.end||t.date!==today())return false;const m=new Date().getHours()*60+new Date().getMinutes();return minOf(t.start)<=m&&minOf(t.end)>m;}
function findTaskById(id,dateHint=null){if(state.rescheduled[id])return state.rescheduled[id];if(state.tasks[id])return state.tasks[id];if(dateHint){const t=allTasksForDate(dateHint).find(x=>x.id===id);if(t)return t;}for(let i=0;i<60;i++){const d=addDays(today(),-i);const t=allTasksForDate(d).find(x=>x.id===id);if(t)return t;}return null;}
function countOpenBacklog(){return Object.values(state.backlog).filter(b=>b.state==='open').length;}
function updateXP(){const xp=Number(state.xp||0),level=Math.floor(xp/100)+1,progress=xp%100;$('xpCount').textContent=xp;$('levelText').textContent=`Level ${level} · ${levelName(level)}`;$('levelBadge').textContent=`LEVEL ${level}`;$('xpProgress').style.width=`${progress}%`;$('xpToNext').textContent=`${progress} / 100 XP`;$('streakDetail').textContent=`${calculateStreak()} day streak · Keep the rhythm steady.`;$('streakChip').textContent=`${calculateStreak()} day streak`;}
function levelName(level){return level>=10?'Consistent achiever':level>=5?'Strong routine':level>=3?'Building momentum':'Getting started';}
function calculateStreak(){const doneDates=new Set(Object.values(state.tasks).filter(t=>t.status==='done'&&['study','rescheduled'].includes(t.kind)).map(t=>t.date));let d=today(),n=0;if(!doneDates.has(d))d=addDays(d,-1);for(let i=0;i<60&&doneDates.has(d);i++,d=addDays(d,-1))n++;return n;}
function checkOverdue(){const d=today(),now=new Date();allTasksForDate(d).filter(t=>isOverdue(t,now)).forEach(t=>{const exists=state.alerts.some(a=>a.metaTaskId===t.id&&!a.resolved);if(!exists)alertUser('Study task needs a decision',`${t.title} ka planned time nikal gaya. Abhi timetable mein active hai: Done mark karo ya Skip karke backlog mein bhejo.`,{date:d,metaTaskId:t.id,actionType:'task-needs-decision'});});}

function isFocusStudyTask(task){return ['study','rescheduled','practice','otherStudy'].includes(task?.kind);}
function xpValueForTask(task){if(['tablaPractice','tablaClass'].includes(task?.kind))return 5;if(isFocusStudyTask(task))return 10;return 0;}
function formatFocusMinutes(value){
  const mins=Math.max(0,Math.round(Number(value)||0)),hours=Math.floor(mins/60),rest=mins%60;
  return hours?`${hours}h ${rest}m`: `${rest}m`;
}
function completedFocusMinutes(subject=null){
  return Object.values(state.tasks).filter(t=>t.status==='done'&&isFocusStudyTask(t)&&(!subject||t.subject===subject))
    .reduce((sum,t)=>sum+Math.max(0,Number(t.actualMinutes??t.duration??0)),0);
}
function getDateFocusSummary(date){
  const all=allTasksForDate(date).filter(isFocusStudyTask);
  const isActuallyTimed=t=>!t.planDayCoveredByOther&&(!t.manualChapterCoverage || Number(t.actualMinutes??state.tasks[t.id]?.actualMinutes??0)>0);
  const core=all.filter(t=>t.kind!=='practice'&&isActuallyTimed(t));
  const extra=all.filter(t=>t.kind==='practice');
  const actualFor=t=>Math.max(0,Number(t.planDayCoveredByOther?0:(state.tasks[t.id]?.actualMinutes??t.actualMinutes??(t.manualChapterCoverage?0:(t.status==='done'?(state.tasks[t.id]?.duration??t.duration??0):0))))||0);
  const totals=list=>{
    const planned=list.reduce((s,t)=>s+Math.max(0,Number(t.duration)||0),0);
    const done=list.filter(t=>t.status==='done').reduce((s,t)=>s+actualFor(t),0);
    const skipped=list.filter(t=>t.status==='skipped').reduce((s,t)=>s+Math.max(0,Number(t.duration)||0),0);
    return {planned,done,skipped,pending:Math.max(0,planned-done-skipped)};
  };
  return {...totals(core),core,extra,extraTotals:totals(extra)};
}
function renderStudyHoursSummary(date=today()){
  const el=$('studyHoursSummary');if(!el)return;
  const report=getDateFocusSummary(date);
  const subjectRows=['acc','eco','bst'].map(sub=>{
    const row=report.core.filter(t=>t.subject===sub);
    if(!row.length)return '';
    const planned=row.reduce((s,t)=>s+(Number(t.duration)||0),0);
    const done=row.filter(t=>t.status==='done').reduce((s,t)=>s+(Number(state.tasks[t.id]?.actualMinutes??t.actualMinutes??(t.manualChapterCoverage?0:(state.tasks[t.id]?.duration??t.duration)))||0),0);
    const skipped=row.filter(t=>t.status==='skipped').reduce((s,t)=>s+(Number(t.duration)||0),0);
    return `<span><b>${escapeHTML(SUBJECTS[sub].short)}</b> ${formatFocusMinutes(done)} / ${formatFocusMinutes(planned)}${skipped?` · ${formatFocusMinutes(skipped)} skipped`:''}</span>`;
  }).filter(Boolean).join('');
  const extra=report.extraTotals;
  el.innerHTML=`<div class="study-hours-head"><strong>Core study time</strong><span>${formatFocusMinutes(report.done)} completed / ${formatFocusMinutes(report.planned)} planned</span></div><div class="study-hours-track"><i style="width:${report.planned?Math.min(100,report.done/report.planned*100):0}%"></i></div><div class="study-hours-meta"><span>${formatFocusMinutes(report.pending)} remaining</span><span>${formatFocusMinutes(report.skipped)} skipped</span></div><div class="study-hours-subjects">${subjectRows||'<span>No subject study blocks scheduled.</span>'}</div>${extra.planned?`<div class="study-hours-meta"><span>Optional extra practice: ${formatFocusMinutes(extra.done)} / ${formatFocusMinutes(extra.planned)} completed</span><span>${formatFocusMinutes(extra.pending)} remaining</span></div>`:''}<small>Done mark karne par block ke planned focus minutes log hote hain; ye stopwatch reading nahi hai.</small>`;
}
function taskActionButtons(task){
  if(task.chapterFullCompleted)return '<span class="tag good">Chapter fully completed · no further action</span>';
  if(task.planDayCoveredByOther)return '<span class="tag good">Plan Day completed in another session</span>';
  if(task.status==='done'||task.status==='skipped'){
    return `<button class="mini-button" data-task-action="reset" data-task-id="${escapeHTML(task.id)}" data-task-date="${escapeHTML(task.date)}">Undo ${task.status==='done'?'Done':'Skip'}</button>`;
  }
  return `<button class="mini-button" data-task-action="done" data-task-id="${escapeHTML(task.id)}" data-task-date="${escapeHTML(task.date)}">Done</button><button class="mini-button" data-task-action="skip" data-task-id="${escapeHTML(task.id)}" data-task-date="${escapeHTML(task.date)}">Skip</button>`;
}
async function changeTaskStatus(task,status){
  if(!task||!requireCloud())return;
  if(task.chapterFullCompleted){toast('Ye chapter already fully covered mark hai. Chapter ko reopen karne ke liye Roadmap mein Undo full completion use karo.');return;}
  const wasReset=status==='reset';
  if(wasReset)status='pending';
  if(!['done','skipped','pending'].includes(status))return;
  const before=structuredCloneSafe(state);
  const previousRecord=state.tasks[task.id]||state.rescheduled[task.id]||null;
  const previous=previousRecord?.status||task.status||'pending';
  if(previous===status&&!wasReset){toast(`Task already ${status}.`);return;}
  const now=Date.now(),xpValue=xpValueForTask(task);
  const backlogBefore=state.backlog?.[task.id]?structuredCloneSafe(state.backlog[task.id]):null;
  const alreadyRewarded=taskHasPlanDayXP(previousRecord||task);
  const otherRewardOwner=isCoreStudyTask(task)?getOtherPlanDayRewardOwner(task):null;
  const shouldAward=status==='done'&&xpValue>0&&!alreadyRewarded&&!otherRewardOwner;
  const saved={...task,...(previousRecord||{}),status,updatedAt:now};
  if(status==='done'){
    saved.completedAt=now;
    saved.actualMinutes=isFocusStudyTask(task)?Math.max(0,Number(task.duration)||0):0;
    saved.xpAwarded=alreadyRewarded||shouldAward;
    saved.xpAwardedValue=alreadyRewarded?(Number(previousRecord?.xpAwardedValue)||xpValue):(shouldAward?xpValue:0);
    delete saved.skippedAt;
    saved.resolvedPlanDayBacklogs=resolvePlanDayBacklogs(task.subject,Number(task.planDay),task.id,now);
  }else if(status==='skipped'){
    saved.skippedAt=now;saved.actualMinutes=0;saved.xpAwarded=false;saved.xpAwardedValue=0;delete saved.completedAt;
    saved.resolvedPlanDayBacklogs=previousRecord?.resolvedPlanDayBacklogs||task.resolvedPlanDayBacklogs||[];
  }else{
    saved.actualMinutes=0;saved.xpAwarded=false;saved.xpAwardedValue=0;delete saved.completedAt;delete saved.skippedAt;
    saved.resolvedPlanDayBacklogs=previousRecord?.resolvedPlanDayBacklogs||task.resolvedPlanDayBacklogs||[];
  }
  state.tasks[task.id]=saved;
  const changedRecord=Object.values(state.subjectChanges||{}).find(x=>x?.id===task.id);
  const changedAlert=changedRecord?state.alerts.find(a=>a.changeId===changedRecord.changeId):null;
  if(changedRecord){
    changedRecord.status=status;
    if(status==='done'){changedRecord.decision='completed';if(changedAlert){changedAlert.read=true;changedAlert.resolved='completed';changedAlert.resolvedAt=now;}}
    else if(status==='skipped'){changedRecord.decision='skipped';if(changedAlert){changedAlert.read=true;changedAlert.resolved='skipped';changedAlert.resolvedAt=now;}}
    else if(wasReset){changedRecord.decision='pending';if(changedAlert){changedAlert.read=true;changedAlert.resolved='reopened';changedAlert.resolvedAt=now;}}
  }

  if(status==='done'){
    if(shouldAward)state.xp=Number(state.xp||0)+xpValue;
    const note=isFocusStudyTask(task)?` · ${saved.actualMinutes} min focus logged`:'';
    if(previous!=='done')logActivity('Done',`${task.title}${note}`,task.date,{taskId:task.id,status:'done',subject:task.subject||null,planDay:task.planDay??null});
    if(state.backlog[task.id]){
      state.backlog[task.id].preCompletionState=state.backlog[task.id].state;
      state.backlog[task.id].state='completed';state.backlog[task.id].completedAt=now;
    }
    resolveTaskAlerts(task.id,'done','Task marked Done and saved in History.');
    if(task.kind==='rescheduled'&&state.rescheduled[task.id])state.rescheduled[task.id].status='done';
  }else if(status==='skipped'){
    if(previous==='done'&&alreadyRewarded){
      releasePlanDayReward(task,previousRecord,xpValue);
      transferPlanDayBacklogResolution(task,saved.resolvedPlanDayBacklogs);
    }
    if(previous!=='skipped')logActivity('Skipped',task.title,task.date,{taskId:task.id,status:'skipped',subject:task.subject||null,planDay:task.planDay??null});
    resolveTaskAlerts(task.id,'skipped','Task was explicitly marked Skip and moved to backlog.');
    const planDayAlreadyDone=isCoreStudyTask(task)&&statusForPlanDay(task.subject,Number(task.planDay))==='done';
    if((task.kind==='study'||task.kind==='rescheduled'||task.kind==='otherStudy')&&!planDayAlreadyDone){
      state.backlog[task.id]={...task,state:'open',skippedAt:now,decision:null,sourceTaskId:task.sourceTaskId||task.id};
      const backlogAlert=alertUser('Study topic moved to backlog',`${task.title} · This topic is genuinely skipped. You can undo Skip, put it in the next free slot, or open backlog.`,{date:task.date,metaTaskId:task.id,actionType:'backlog-created',backlogState:'open'});
      state.backlog[task.id].alertId=backlogAlert.id;
    }else if(planDayAlreadyDone&&state.backlog[task.id]){
      state.backlog[task.id].state='completed';state.backlog[task.id].decision='plan-day-already-completed';
    }
    if(task.kind==='rescheduled'&&state.rescheduled[task.id])state.rescheduled[task.id].status='skipped';
  }else{
    if(previous==='done'&&alreadyRewarded){
      releasePlanDayReward(task,previousRecord,xpValue);
      transferPlanDayBacklogResolution(task,saved.resolvedPlanDayBacklogs);
    }
    if(previous==='skipped'){
      delete state.backlog[task.id];
      if(task.kind==='rescheduled'&&state.rescheduled[task.id])state.rescheduled[task.id].status='pending';
      markBacklogAlerts(task.id,'restored-to-timetable','Skip was undone. This task is back in its original timetable slot.');
    }else if(previous==='done'&&backlogBefore){
      state.backlog[task.id]={...backlogBefore,state:backlogBefore.preCompletionState||'open'};
      delete state.backlog[task.id].preCompletionState;
    }
    restorePlanDayBacklogs(task,saved.resolvedPlanDayBacklogs);
    resolveTaskAlerts(task.id,previous==='skipped'?'restored-to-timetable':'reopened',previous==='skipped'?'Skip was undone; task is back in timetable.':'Done was undone; task is pending again.');
    if(task.kind==='rescheduled'&&state.rescheduled[task.id])state.rescheduled[task.id].status='pending';
    logActivity('Status reset',`${task.title} · reopened`,task.date,{taskId:task.id,status:'pending',previousStatus:previous,subject:task.subject||null,planDay:task.planDay??null});
  }

  const savedToCloud=await persistNow();
  if(!savedToCloud){state=before;renderAll();toast('Status / XP cloud mein save nahi hua. Previous data restore kar diya; dobara try karo.');return;}
  renderAll();
  if(status==='done'&&isCoreStudyTask(task)){
    const chapter=getChapterProgress(task.subject,Number(task.planDay));
    const chapterLabel=chapter.complete?' · CHAPTER COMPLETE':` · ${chapter.done}/${chapter.total} plan days done · ${chapter.remaining} left`;
    toast(`Plan Day ${task.planDay} Done${chapterLabel}${shouldAward?` · +${xpValue} XP`:otherRewardOwner?' · Plan Day XP already awarded':''}`);
  }else if(status==='done')toast(shouldAward?`Task complete · +${xpValue} XP`:'Task marked Done · recorded in history');
  else if(status==='skipped')toast('Task marked skipped · recorded in history');
  else toast(previous==='skipped'?'Skip undone · task restored to timetable, removed from backlog.':'Status reset · task reopened');
  if(status==='skipped'&&(task.kind==='study'||task.kind==='rescheduled'||task.kind==='otherStudy')&&state.backlog[task.id]?.state==='open')showSkipDecision(task);
  else if(status==='skipped'&&task.kind==='tablaClass')showTablaMakeup(task);
}
function releasePlanDayReward(task,previousRecord,xpValue){
  const value=Math.max(0,Number(previousRecord?.xpAwardedValue)||Number(xpValue)||0);
  if(!value)return;
  if(isCoreStudyTask(task)){
    const others=getPlanDayTaskRecords(task.subject,task.planDay,task.id);
    const existingOwner=others.find(taskHasPlanDayXP);
    if(existingOwner){state.xp=Math.max(0,Number(state.xp||0)-value);return;}
    const doneCopy=others.find(record=>record.status==='done');
    if(doneCopy){setTaskRewardRecord(doneCopy,true,value);return;}
  }
  state.xp=Math.max(0,Number(state.xp||0)-value);
}
function showSkipDecision(task){
  const custom=task.kind==='otherStudy'||task.subject==='other';
  const actions=[
    {label:'Keep in backlog',onClick:async()=>{
      const before=structuredCloneSafe(state),item=state.backlog[task.id];
      if(!item){toast('Backlog item already resolved.');closeModal();renderAll();return;}
      item.decision='keep';
      if(!await persistOrRollback(before,'Backlog decision save nahi hua. Previous state restore kiya.'))return;
      closeModal();renderAll();toast('Topic backlog mein safely saved hai.');
    }},
    {label:'Move to next free slot',primary:true,onClick:async()=>{
      const before=structuredCloneSafe(state);
      if(!rescheduleBacklog(task))return;
      if(!await persistOrRollback(before,'Reschedule cloud mein save nahi hua. Previous state restore kiya.'))return;
      closeModal();renderAll();toast('Topic next free slot par save ho gaya.');
    }}
  ];
  if(!custom)actions.push({label:'Shift later roadmap topics',onClick:async()=>{
    const before=structuredCloneSafe(state);
    const effectiveDate=getNextStudyDate(task.date),eventId=`shift_${Date.now()}_${Math.random().toString(36).slice(2,6)}`;
    state.shiftEvents.push({id:eventId,subject:task.subject,effectiveDate,fromDay:task.planDay,dayDelta:1,createdAt:Date.now(),source:'backlog-shift'});
    state.backlog[task.id].state='shifted';state.backlog[task.id].decision='shift';markBacklogAlerts(task.id,'shifted','Roadmap shift selected; this topic is no longer waiting for a backlog decision.');
    alertUser('Roadmap shifted',`${SUBJECTS[task.subject].name}: Day ${task.planDay} next study slot ${fmtDate(effectiveDate)} par repeat hoga; later topics one study day aage shift honge.`,{date:effectiveDate});
    logActivity('Roadmap shifted',`${task.title} · from ${fmtDate(effectiveDate)}`,task.date);
    if(!await persistOrRollback(before,'Roadmap shift save nahi hua. Previous state restore kiya.'))return;
    closeModal();renderAll();toast('Roadmap shift saved.');
  }});
  showModal(custom?'Custom subject topic missed':'How should this missed topic be handled?',
    `<p><strong>${escapeHTML(task.title)}</strong></p><p>Ye task delete nahi hua. Iska detail backlog mein preserve hai.</p><div class="notice">${custom?'English / Physical Education ke custom topic ko next free slot par move kar sakte ho. Isse ACC / ECO / BST roadmap day count change nahi hoga.':'Original chapter detail backlog mein preserve rahega. Roadmap tabhi shift hoga jab tum woh option choose karoge.'}</div>`,actions);
}
function getExtraCandidate(date,requiredMinutes=30){
  // Search visible open windows; never put a catch-up session over study, breaks, meals or tabla.
  const events=[...routineTasks(date),...scheduledStudyTasks(date),...Object.values(state.busyBlocks).filter(x=>x.date===date),...Object.values(state.rescheduled).filter(x=>x.date===date&&x.status==='pending')];
  for(let start=15*60+45;start+requiredMinutes<=19*60+45;start+=15){
    const end=start+requiredMinutes;
    const overlap=events.some(e=>e.kind!=='flex'&&e.start&&e.end&&start<minOf(e.end)&&end>minOf(e.start));
    if(!overlap)return {start:timeFromMin(start),end:timeFromMin(end)};
  }
  return null;
}
function slotIsFree(date,start,end){
  const a=minOf(start),b=minOf(end);
  const events=[...routineTasks(date),...scheduledStudyTasks(date),...Object.values(state.busyBlocks).filter(x=>x.date===date),...Object.values(state.rescheduled).filter(x=>x.date===date&&x.status==='pending')];
  return !events.some(e=>e.kind!=='flex'&&e.start&&e.end&&a<minOf(e.end)&&b>minOf(e.start));
}
function rescheduleBacklog(task){
  const b=state.backlog[task.id];if(!b)return false;
  const required=Math.max(20,Number(task.duration)||30);
  for(let i=1;i<=21;i++){
    const d=addDays(task.date,i),slot=getExtraCandidate(d,required);
    if(slot&&slotIsFree(d,slot.start,slot.end)){
      const id=`catchup_${Date.now()}_${Math.random().toString(36).slice(2,5)}`;
      state.rescheduled[id]={...task,id,date:d,start:slot.start,end:slot.end,status:'pending',kind:'rescheduled',sourceTaskId:task.id};
      b.state='scheduled';b.decision='next-free-slot';b.rescheduledId=id;
      markBacklogAlerts(task.id,'rescheduled',`Catch-up session scheduled for ${fmtDate(d)} at ${fmtTime(slot.start)}–${fmtTime(slot.end)}. No backlog decision remains.`);
      alertUser('Catch-up session scheduled',`${task.title} · ${fmtDate(d)} · ${fmtTime(slot.start)}–${fmtTime(slot.end)}`,{date:d});
      logActivity('Rescheduled',`${task.title} → ${fmtDate(d)} ${fmtTime(slot.start)}`,d,{taskId:id,status:'pending'});
      return true;
    }
  }
  toast('Agla free slot nahi mila. Backlog mein topic safe hai.');return false;
}
function showTablaMakeup(task){showModal('Tabla class miss hui',`<p>${escapeHTML(task.date)} ki tabla class skipped mark hui.</p><p>Self-practice karni hai? Slot choose karo:</p>`,[
  {label:'30 minutes practice',primary:true,onClick:async()=>{const before=structuredCloneSafe(state);addTablaMakeup(task.date,30,task);if(!await persistOrRollback(before,'Tabla make-up save nahi hui. Previous state restore kiya.'))return;closeModal();renderAll();}},
  {label:'1 hour practice',onClick:async()=>{const before=structuredCloneSafe(state);addTablaMakeup(task.date,60,task);if(!await persistOrRollback(before,'Tabla make-up save nahi hui. Previous state restore kiya.'))return;closeModal();renderAll();}},
  {label:'No make-up today',onClick:async()=>{const before=structuredCloneSafe(state);alertUser('Tabla make-up skipped','Self-practice nahi add ki gayi.',{date:task.date});if(!await persistOrRollback(before,'Tabla decision save nahi hua. Previous state restore kiya.'))return;closeModal();renderAll();}}
]);}
function addTablaMakeup(date,mins,sourceTask=null){let start=sourceTask?.start||getExtraCandidate(date)?.start||'14:00';let end=timeFromMin(minOf(start)+mins);const id=`${date}_tabla_makeup_${Date.now()}`;state.rescheduled[id]={id,date,start,end,title:`Tabla self-practice · ${mins} min`,detail:'Make-up practice placed inside the missed tabla-class window.',kind:'rescheduled',status:'pending',duration:mins,source:'tabla-makeup'};alertUser('Tabla self-practice added',`${mins} minute practice · ${fmtDate(date)} · ${fmtTime(start)}–${fmtTime(end)}`,{date});logActivity('Tabla practice added',`${mins} minutes`,date);}

function getChapterGroupIndex(subject,planDay){return (CHAPTER_GROUPS[subject]||[]).findIndex(([from,to])=>planDay>=from&&planDay<=to);}
function buildSubjectChangeAssignment(){
  const subject=$('swapSubject')?.value;
  if(!subject)throw new Error('Subject select karo.');
  if(subject==='other'){
    const customSubject=$('swapOtherType')?.value,chapter=$('swapOtherChapter')?.value.trim(),detail=$('swapOtherDetail')?.value.trim()||'';
    if(!customSubject||!chapter)throw new Error('English / Physical Education select karke chapter ka naam likho.');
    const name=customSubject==='english'?'English':'Physical Education';
    return {subject:'other',customSubjectName:name,chapterLabel:name,manualChapter:chapter,title:`${name} · ${chapter}`,detail:detail||'Self-selected topic. Study from your chosen textbook / notes and complete one written output.',kind:'otherStudy'};
  }
  const groupIndex=Number($('swapChapter')?.value),group=(CHAPTER_GROUPS[subject]||[])[groupIndex],planDay=Number($('swapPlanDay')?.value),item=ROADMAPS[subject]?.[String(planDay)];
  if(!group||!item||planDay<group[0]||planDay>group[1])throw new Error('Chapter aur exact topic dobara select karo.');
  return {subject,planDay,chapterLabel:group[2],title:`${SUBJECTS[subject].short} · ${group[2]} · Day ${planDay} — ${item.title}`,detail:item.detail,kind:'study'};
}
function fillSwapChapterOptions(subject,preferredPlanDay=null){
  const select=$('swapChapter'),topic=$('swapPlanDay');if(!select||!topic)return;
  const groups=CHAPTER_GROUPS[subject]||[];select.innerHTML=groups.map((g,i)=>`<option value="${i}">${escapeHTML(g[2])}</option>`).join('');
  const desired=Number(preferredPlanDay||getPlanDay(subject,$('swapTaskDate')?.value||today()));
  let groupIndex=groups.findIndex(([from,to])=>desired>=from&&desired<=to);
  if(groupIndex<0)groupIndex=groups.findIndex(([from,to])=>Array.from({length:to-from+1},(_,i)=>from+i).some(day=>statusForPlanDay(subject,day)!=='done'));
  if(groupIndex<0)groupIndex=0;
  select.value=String(Math.max(0,groupIndex));fillSwapTopicOptions(subject,groupIndex,desired);
}
function fillSwapTopicOptions(subject,groupIndex,preferredPlanDay=null){
  const topic=$('swapPlanDay'),group=(CHAPTER_GROUPS[subject]||[])[Number(groupIndex)];if(!topic||!group)return;
  const [from,to]=group;
  topic.innerHTML=Array.from({length:to-from+1},(_,i)=>from+i).map(day=>{
    const item=ROADMAPS[subject]?.[String(day)],status=statusForPlanDay(subject,day);
    const stateLabel=status==='done'?' · Completed':status==='skipped'?' · Skipped / backlog':'';
    return `<option value="${day}">Day ${day} · ${escapeHTML(item?.title||'Topic')}${stateLabel}</option>`;
  }).join('');
  let chosen=Number(preferredPlanDay);
  if(!(chosen>=from&&chosen<=to))chosen=Array.from({length:to-from+1},(_,i)=>from+i).find(day=>statusForPlanDay(subject,day)!=='done')||from;
  topic.value=String(chosen);renderSwapTopicDetail(subject,chosen);
}
function renderSwapTopicDetail(subject,day){
  const el=$('swapExactTopicDetail');if(!el)return;
  const item=ROADMAPS[subject]?.[String(day)];
  el.innerHTML=item?`<strong>Exact topic · Day ${Number(day)} — ${escapeHTML(item.title)}</strong><p>${escapeHTML(item.detail||'No detailed subtopics saved for this roadmap day.')}</p>`:'<span class="muted">Select a chapter and exact topic to preview its complete subtopics.</span>';
}
function scheduleHasSameTopic(date,subject,planDay,excludeId){
  return scheduledStudyTasks(date).some(t=>t.id!==excludeId&&t.subject===subject&&Number(t.planDay)===Number(planDay));
}
function findPendingPlanDaySlot(subject,planDay,excludeTask){
  // Locate the selected plan day in its original forward-looking timetable slot.
  for(let offset=Math.max(0,dayDiff(state.startDate,today()));offset<220;offset++){
    const date=addDays(state.startDate,offset);
    const match=scheduledStudyTasks(date).find(t=>t.id!==excludeTask?.id&&t.subject===subject&&Number(t.planDay)===Number(planDay)&&t.kind==='study');
    if(match&&match.status!=='done'&&match.status!=='skipped'&&!state.subjectChanges?.[subjectChangeSlotKey(match.date,match.slotIndex)])return match;
  }
  return null;
}
function assignmentFromTask(task){
  return {subject:task.subject,planDay:task.planDay??null,chapterLabel:task.chapterLabel||getChapterGroup(task.subject,Number(task.planDay))[2],customSubjectName:task.customSubjectName||'',manualChapter:task.manualChapter||'',title:task.title,detail:task.detail||'',kind:task.kind||'study'};
}
function refreshSubjectChangeFields(task){
  const subject=$('swapSubject')?.value,core=subject!=='other';
  $('swapCoreFields')?.classList.toggle('hidden',!core);$('swapOtherFields')?.classList.toggle('hidden',core);
  if(core&&subject){
    if(!$('swapChapter').options.length)fillSwapChapterOptions(subject);
    const group=(CHAPTER_GROUPS[subject]||[])[Number($('swapChapter').value)],day=Number($('swapPlanDay').value),item=ROADMAPS[subject]?.[String(day)];
    const sameDay=scheduleHasSameTopic(task.date,subject,day,task.id),next=isCoreStudyTask(task)?getNextStudyDate(task.date):null;
    let extension='';
    if(isCoreStudyTask(task)){
      const before=getSubjectPlanFinish(task.subject),after=getSubjectPlanFinish(task.subject,{subject:task.subject,effectiveDate:next,dayDelta:1});
      if(before&&after&&before!==after)extension=` Projected ${SUBJECTS[task.subject].short} Day 50 date ${fmtDate(before)} se ${fmtDate(after)} ho sakti hai.`;
    }
    renderSwapTopicDetail(subject,day);
    const sameSubjectSwap=isCoreStudyTask(task)&&task.subject===subject&&Number(task.planDay)!==day;
    $('swapPreview').textContent=`Replacement: ${SUBJECTS[subject].name} · ${group?.[2]||''} · Day ${day} — ${item?.title||''}. ${sameDay?'Same subject ka same Day aaj doosre slot mein bhi scheduled hai; duplicate slot auto-hide hoga.':sameSubjectSwap?'Same subject ka selected topic uske original timetable slot se swap hoga; current topic us original jagah par wapas jayega.':'Selected subject ka apna normal topic original schedule par rahega.'} ${next&&!sameSubjectSwap?`Replaced ${taskSubjectName(task)} topic next eligible study day ${fmtDate(next)} par usi slot mein wapas aayega.`:''}${extension} Core 50-day roadmap preserve rahega; projected finish date tabhi extend hogi jab actual topic delay hoga.`;
  }else if(subject==='other'){
    const otherName=$('swapOtherType')?.value==='english'?'English':'Physical Education';
    $('swapPreview').textContent=`Replacement: ${otherName} · chapter manually type hoga. ${isCoreStudyTask(task)?`Replaced ${taskSubjectName(task)} topic next eligible study day ${fmtDate(getNextStudyDate(task.date))} par usi timetable slot mein wapas aayega.`:'Current custom topic replace hoga.'} English / PE topic core 50-day roadmap ko consume nahi karega.`;
  }
}
function showSubjectChangeModal(task){
  if(!requireCloud())return;
  if(!task||!Number.isInteger(task.slotIndex)){toast('Is task ke liye fixed timetable slot nahi mila.');return;}
  if(task.status==='done'||task.status==='skipped'){toast('Done / Skipped task ko pehle Undo karo, phir subject change karo.');return;}
  const activeChange=state.subjectChanges?.[subjectChangeSlotKey(task.date,task.slotIndex)];
  if(activeChange?.id===task.id){toast('Is slot par pehle se subject change active hai. Notifications mein Undo / Disagree karke original timetable restore karo, phir naya chapter select karo.');return;}
  const defaultSubject=isCoreSubject(task.subject)?task.subject:'other',manual=task.manualChapter||'';
  showModal('Change this study slot',`
    <p>Ye timetable slot <strong>${escapeHTML(fmtDate(task.date,{weekday:'long',day:'numeric',month:'long'}))} · ${escapeHTML(fmtTime(task.start))}–${escapeHTML(fmtTime(task.end))}</strong> par rahega. Sirf subject / chapter badlega.</p>
    <div class="field"><label for="swapSubject">New subject</label><select id="swapSubject"><option value="acc">Accountancy</option><option value="bst">Business Studies</option><option value="eco">Economics</option><option value="other">Other</option></select></div>
    <div id="swapCoreFields"><div class="field"><label for="swapChapter">Chapter / Unit</label><select id="swapChapter"></select></div><div class="field"><label for="swapPlanDay">Exact topic from that chapter</label><select id="swapPlanDay"></select></div><div id="swapExactTopicDetail" class="swap-exact-detail" aria-live="polite"></div></div>
    <div id="swapOtherFields" class="hidden"><div class="field"><label for="swapOtherType">Other subject</label><select id="swapOtherType"><option value="english">English</option><option value="pe">Physical Education</option></select></div><div class="field"><label for="swapOtherChapter">Chapter / topic name</label><input id="swapOtherChapter" placeholder="Type the chapter you are studying" value="${escapeHTML(manual)}"></div><div class="field"><label for="swapOtherDetail">What will you cover? (optional)</label><textarea id="swapOtherDetail" placeholder="Poem, prose, writing skills, PE unit / practical topic..."></textarea></div></div>
    <input id="swapTaskDate" type="hidden" value="${escapeHTML(task.date)}">
    <div class="subject-change-preview"><strong>Smart schedule preview</strong><p id="swapPreview">Checking the selected chapter and its effect on your schedule…</p></div>
    <div class="notice">Rule: same subject ka different chapter choose karoge toh dono topics apni original roadmap positions swap karenge. Different subject choose karoge toh displaced core topic next eligible study day par same slot mein shift hoga. Saturday unset ho toh roadmap day count nahi hoga.</div>`,[
      {label:'Cancel',onClick:closeModal},
      {label:'Mark full chapter completed',onClick:async()=>{try{const subject=$('swapSubject').value;if(subject==='other')throw new Error('English / PE ke liye pehle exact topic type karke us timetable task ko Done mark karo.');const group=(CHAPTER_GROUPS[subject]||[])[Number($('swapChapter').value)];if(!group)throw new Error('Chapter select karo.');const key=chapterCompletionKey(subject,group[0],group[1]);if(state.chapterCompletions?.[key]?.completedAt)throw new Error('Ye chapter already completed hai.');showModal('Confirm full chapter completion',`<p><strong>${escapeHTML(SUBJECTS[subject].name)} · ${escapeHTML(group[2])}</strong></p><p>Days ${group[0]}–${group[1]} ke saare roadmap topics completed mark honge. Is action se fake study minutes ya XP add nahi honge. Skipped backlog topics bhi resolved honge.</p>`,[{label:'Cancel',onClick:closeModal},{label:'Confirm full completion',primary:true,onClick:async()=>markChapterComplete(subject,group[0],group[1],group[2],today())}]);}catch(error){toast(error.message||'Chapter completion failed');}}},
      {label:'Apply subject change',primary:true,onClick:async()=>{try{const assignment=buildSubjectChangeAssignment();await applySubjectChangeToTask(task,assignment);}catch(error){toast(error.message||'Subject change failed');}}}
    ]);
  $('swapSubject').value=defaultSubject;$('swapOtherType').value=task.customSubjectName==='Physical Education'?'pe':'english';$('swapOtherChapter').value=manual;
  if(defaultSubject!=='other')fillSwapChapterOptions(defaultSubject,task.planDay||null);else fillSwapChapterOptions('acc');
  const refresh=()=>{const sub=$('swapSubject').value;if(sub==='other')refreshSubjectChangeFields(task);else{fillSwapChapterOptions(sub);refreshSubjectChangeFields(task);}};
  $('swapSubject').onchange=refresh;
  $('swapChapter').onchange=()=>{fillSwapTopicOptions($('swapSubject').value,Number($('swapChapter').value));refreshSubjectChangeFields(task);};
  $('swapPlanDay').onchange=()=>{renderSwapTopicDetail($('swapSubject').value,Number($('swapPlanDay').value));refreshSubjectChangeFields(task);};$('swapOtherType').onchange=()=>refreshSubjectChangeFields(task);$('swapOtherChapter').oninput=()=>refreshSubjectChangeFields(task);
  refreshSubjectChangeFields(task);
}
async function applySubjectChangeToTask(task,assignment){
  if(!requireCloud())return false;
  const before=structuredCloneSafe(state);
  try{return await applySubjectChangeToTaskInternal(task,assignment);}
  catch(error){state=before;renderAll();throw error;}
}
async function applySubjectChangeToTaskInternal(task,assignment){
  if(!requireCloud())return false;
  if(!task||!Number.isInteger(task.slotIndex))throw new Error('Timetable slot missing hai.');
  const slotKey=subjectChangeSlotKey(task.date,task.slotIndex),previousChange=state.subjectChanges?.[slotKey]||null;
  if(isCoreSubject(task.subject)&&assignment.subject===task.subject&&Number(task.planDay)===Number(assignment.planDay))throw new Error('Ye exact subject aur topic already isi slot mein assigned hai.');
  const changeId=`chg_${Date.now()}_${Math.random().toString(36).slice(2,7)}`,taskId=`${changeId}_topic`;
  const duplicate=isCoreSubject(assignment.subject)&&scheduleHasSameTopic(task.date,assignment.subject,assignment.planDay,task.id);
  let shiftEventId=null,nextStudyDate=null,displacedBacklogId=null,returnSlotKey=null,returnTaskId=null,swapOrigin=null;

  const sameSubjectSwap=isCoreStudyTask(task)&&isCoreSubject(assignment.subject)&&task.subject===assignment.subject&&Number(task.planDay)!==Number(assignment.planDay)&&!previousChange;
  if(sameSubjectSwap){
    swapOrigin=findPendingPlanDaySlot(assignment.subject,assignment.planDay,task);
    if(swapOrigin){
      returnSlotKey=subjectChangeSlotKey(swapOrigin.date,swapOrigin.slotIndex);
      returnTaskId=`${changeId}_return`;
    }
  }

  if(isCoreStudyTask(task)&&!swapOrigin){
    nextStudyDate=getNextStudyDate(task.date);shiftEventId=`${changeId}_shift`;
    state.shiftEvents.push({id:shiftEventId,subject:task.subject,effectiveDate:nextStudyDate,fromDay:task.planDay,dayDelta:1,createdAt:Date.now(),source:'subject-change'});
  }else if(task.kind==='otherStudy'){
    displacedBacklogId=`displaced_${changeId}`;
    state.backlog[displacedBacklogId]={...structuredCloneSafe(task),id:displacedBacklogId,sourceTaskId:task.id,state:'open',decision:'displaced-by-subject-change',date:task.date};
  }

  const duration=Math.max(0,minOf(task.end)-minOf(task.start));
  const record={id:taskId,changeId,slotKey,date:task.date,slotIndex:task.slotIndex,start:task.start,end:task.end,duration,
    subject:assignment.subject,planDay:assignment.planDay??null,chapterLabel:assignment.chapterLabel||'',customSubjectName:assignment.customSubjectName||'',manualChapter:assignment.manualChapter||'',
    title:assignment.title,detail:assignment.detail||'',kind:assignment.kind||'study',source:'subject-change',originalTaskTitle:task.title,originalSubject:task.subject,originalPlanDay:task.planDay??null,
    nextStudyDate,shiftEventId,displacedBacklogId,returnSlotKey,returnTaskId,previousChange:previousChange?structuredCloneSafe(previousChange):null,assignment:structuredCloneSafe(assignment),decision:'pending',status:'pending',createdAt:Date.now()};
  state.subjectChanges[slotKey]=record;

  if(isCoreStudyTask(task)){
    const oldBacklog=state.backlog?.[task.id];
    if(oldBacklog&&oldBacklog.state==='open'){
      oldBacklog.state='auto-rescheduled';oldBacklog.decision='subject-change-auto-shift';
      oldBacklog.rescheduledByChangeId=changeId;oldBacklog.resolvedAt=Date.now();
    }
    const destination=swapOrigin?`its original slot on ${fmtDate(swapOrigin.date)}`:`the next eligible study day ${fmtDate(nextStudyDate)}`;
    resolveTaskAlerts(task.id,'auto-rescheduled',`This roadmap topic is already automatically placed back into ${destination}. It is NOT backlog; do not mark Done / Skip again.`);
    (state.alerts||[]).forEach(a=>{if(a.metaTaskId===task.id&&a.resolved==='auto-rescheduled')a.autoShiftChangeId=changeId;});
    markBacklogAlerts(task.id,'auto-rescheduled',`Subject change automatically placed this topic back into ${destination}. No backlog action is needed.`);
    // Remove any stale pending status snapshot for the displaced old task. It will regenerate from the roadmap.
    if(state.tasks[task.id]?.status==='pending')delete state.tasks[task.id];
  }else if(task.kind==='otherStudy'){
    resolveTaskAlerts(task.id,'moved-to-backlog','This manually entered English / PE topic was preserved as a genuine custom backlog item because it has no automatic 50-day roadmap.');
    if(state.tasks[task.id]?.status==='pending')delete state.tasks[task.id];
  }

  if(swapOrigin&&returnSlotKey){
    const originalAssignment=assignmentFromTask(task);
    const returnRecord={id:returnTaskId,changeId,slotKey:returnSlotKey,date:swapOrigin.date,slotIndex:swapOrigin.slotIndex,start:swapOrigin.start,end:swapOrigin.end,
      duration:Math.max(0,minOf(swapOrigin.end)-minOf(swapOrigin.start)),subject:originalAssignment.subject,planDay:originalAssignment.planDay,chapterLabel:originalAssignment.chapterLabel,
      customSubjectName:'',manualChapter:'',title:originalAssignment.title,detail:originalAssignment.detail,kind:'study',source:'subject-swap-return',
      originalTaskTitle:swapOrigin.title,originalSubject:swapOrigin.subject,originalPlanDay:swapOrigin.planDay,assignment:originalAssignment,
      pairedWith:slotKey,decision:'pending',status:'pending',createdAt:Date.now()};
    state.subjectChanges[returnSlotKey]=returnRecord;
  }

  const details=[`Replaced: ${task.title}`,`Now scheduled: ${assignment.title}`,`Time kept: ${fmtTime(task.start)}–${fmtTime(task.end)}`];
  if(swapOrigin)details.push(`${assignment.title} apni original date ${fmtDate(swapOrigin.date)} se yahan aaya; ${task.title} usi original slot par wapas bhej diya gaya. Dono roadmap topics ki order/position preserve hai.`);
  else if(nextStudyDate)details.push(`Displaced topic next eligible study day ${fmtDate(nextStudyDate)} par same slot mein wapas aayega.`);
  if(displacedBacklogId)details.push('Previous manually typed topic delete nahi hua; Backlog mein preserve hai.');
  if(duplicate)details.push('Selected subject ka same Plan Day aaj doosre slot mein tha; duplicate auto-hide hoga.');
  if(isCoreStudyTask(task)&&!swapOrigin){const finish=getSubjectPlanFinish(task.subject);details.push(`Projected ${SUBJECTS[task.subject].short} plan finish: ${finish?fmtDate(finish):'50-day target not currently estimable'}.`);}
  details.push(swapOrigin?'No backlog action needed: the displaced roadmap topic is already back in its original slot.':nextStudyDate?'No backlog action needed: the displaced roadmap topic is automatically shifted to the next eligible study day.':task.kind==='otherStudy'?'The previous manually entered English / PE topic is preserved as a custom backlog item.':'The displaced topic is preserved safely.');
  alertUser('Subject change applied · auto-rescheduled',details.join(' '),{date:task.date,actionType:'subject-change',changeId,slotKey,read:false,resolved:'auto-applied'});
  logActivity(swapOrigin?'Chapter topic swapped':'Subject changed',`${task.title} → ${assignment.title}${swapOrigin?` · ${task.title} returned to ${fmtDate(swapOrigin.date)}`:nextStudyDate?` · displaced topic resumes ${fmtDate(nextStudyDate)}`:''}`,task.date,{taskId, status:'pending'});
  if(swapOrigin)logActivity('Original chapter topic restored',`${task.title} placed back in its original ${fmtDate(swapOrigin.date)} slot`,swapOrigin.date);
  const saved=await persistNow();
  if(!saved)throw new Error('Subject change Realtime Database mein save nahi hua. Original timetable restore kiya.');
  closeModal();renderAll();toast(swapOrigin?'Chapter topic swapped · original roadmap order preserved.':'Subject changed · displaced topic automatically rescheduled.');return true;
}
function findSubjectChange(changeId){for(const [slotKey,record] of Object.entries(state.subjectChanges||{}))if(record?.changeId===changeId)return {slotKey,record};return null;}
async function undoSubjectChange(changeId){
  if(!requireCloud())return;const found=findSubjectChange(changeId);if(!found){toast('Ye subject change ab active nahi hai.');return;}
  const {slotKey,record}=found,taskStatus=state.tasks[record.id]?.status;
  if(taskStatus==='done'||taskStatus==='skipped'){toast('Pehle changed topic ka Done / Skip status Undo karo.');return;}
  const before=structuredCloneSafe(state);
  if(record.shiftEventId)state.shiftEvents=state.shiftEvents.filter(x=>x.id!==record.shiftEventId);
  if(record.displacedBacklogId)delete state.backlog[record.displacedBacklogId];
  if(record.returnSlotKey){const paired=state.subjectChanges[record.returnSlotKey];if(paired?.changeId===changeId){if(paired.status==='done'||paired.status==='skipped'){toast('Paired original topic ka status pehle Undo karo.');return;}delete state.subjectChanges[record.returnSlotKey];delete state.tasks[paired.id];}}
  if(record.previousChange)state.subjectChanges[slotKey]=record.previousChange;else delete state.subjectChanges[slotKey];
  delete state.tasks[record.id];const alert=state.alerts.find(a=>a.changeId===changeId);if(alert){alert.read=true;alert.resolved='disagreed';alert.resolvedAt=Date.now();}
  (state.alerts||[]).forEach(a=>{if(a.autoShiftChangeId===changeId){a.read=true;a.resolved='restored-to-timetable';a.resolvedAt=Date.now();a.message=`${a.message||''} The subject change was undone; the original topic is restored to its original timetable slot.`.trim();}});
  logActivity('Subject change disagreed / reverted',`${record.title} · original slot restored`,record.date);
  const saved=await persistNow();
  if(!saved){state=before;renderAll();toast('Subject change undo save nahi hua. Original state restore kiya.');return false;}
  renderAll();toast('Subject change reverted. Original timetable restored.');return true;
}
function showMoveSubjectChangeModal(changeId){
  const found=findSubjectChange(changeId);if(!found){toast('Subject change active nahi hai.');return;}const {record}=found;
  if(record.previousChange){toast('Is slot par multiple changes hain. Date move karne se pehle latest change Disagree karke chain simplify karo.');return;}
  if(record.returnSlotKey){toast('Ye same-subject chapter swap pair hai. Dono original positions ko safe rakhne ke liye pehle Disagree karo, phir desired date par subject change dobara apply karo.');return;}
  const saved=state.tasks[record.id];if(saved?.status==='done'||saved?.status==='skipped'){toast('Done / Skipped topic ki date move karne se pehle status Undo karo.');return;}
  const minDate=today();
  showModal('Move this topic to another date',`<p><strong>${escapeHTML(record.title)}</strong></p><p>Same weekly timetable position (slot ${record.slotIndex+1}) rakhi jayegi. Us date ke actual school / holiday timings automatically apply honge.</p><div class="field"><label for="changeNewDate">New date (aage ya peeche)</label><input type="date" id="changeNewDate" min="${minDate}" value="${record.date<minDate?minDate:record.date}"></div><div class="notice">Chosen date par Saturday mode select na hua ho toh pehle timetable mein School day / Holiday choose karo. Past dates par pending task shift nahi hoga.</div>`,[
    {label:'Cancel',onClick:closeModal},{label:'Move date',primary:true,onClick:async()=>{const target=$('changeNewDate').value;await moveSubjectChangeDate(changeId,target);}}
  ]);
}
async function moveSubjectChangeDate(changeId,newDate){
  if(!requireCloud())return;
  const before=structuredCloneSafe(state);
  try{return await moveSubjectChangeDateInternal(changeId,newDate);}
  catch(error){state=before;renderAll();throw error;}
}
async function moveSubjectChangeDateInternal(changeId,newDate){
  if(!requireCloud())return;const found=findSubjectChange(changeId);if(!found)throw new Error('Subject change active nahi hai.');
  const {slotKey,record}=found;if(record.previousChange)throw new Error('Multiple changes in this slot hain. Pehle latest change Disagree karo.');
  if(!newDate||newDate<today())throw new Error('Aaj ya future date select karo.');if(newDate===record.date){toast('Topic already isi date par hai.');return;}
  const profile=getStudyProfile(newDate);if(!profile||!profile.sessions?.[record.slotIndex])throw new Error('Is date par study slot configured nahi hai. Saturday mode select karo ya doosri date choose karo.');
  const newKey=subjectChangeSlotKey(newDate,record.slotIndex);if(state.subjectChanges[newKey])throw new Error('Selected date ke is slot par already subject change saved hai.');
  const oldStatus=state.tasks[record.id]?.status;if(oldStatus==='done'||oldStatus==='skipped')throw new Error('Done / Skipped topic move nahi hoga. Pehle Undo karo.');
  const assignment=structuredCloneSafe(record.assignment),backupShift=structuredCloneSafe(state.shiftEvents),backupRecord=structuredCloneSafe(record),backupTask=state.tasks[record.id]?structuredCloneSafe(state.tasks[record.id]):null;
  delete state.subjectChanges[slotKey];
  if(record.shiftEventId)state.shiftEvents=state.shiftEvents.filter(x=>x.id!==record.shiftEventId);
  delete state.tasks[record.id];
  if(record.displacedBacklogId)delete state.backlog[record.displacedBacklogId];
  const targetTask=scheduledStudyTasks(newDate).find(t=>t.slotIndex===record.slotIndex);
  if(!targetTask){state.subjectChanges[slotKey]=backupRecord;state.shiftEvents=backupShift;if(backupTask)state.tasks[record.id]=backupTask;throw new Error('Target date ka original study topic generate nahi hua. Original change restore kar diya.');}
  const oldAlert=state.alerts.find(a=>a.changeId===changeId);if(oldAlert){oldAlert.read=true;oldAlert.resolved='moved';}
  logActivity('Subject change date moved',`${record.title} · ${fmtDate(record.date)} → ${fmtDate(newDate)}`,newDate);closeModal();await applySubjectChangeToTask(targetTask,assignment);
}
async function handleAlertAction(alertId,action){
  const alert=state.alerts.find(a=>a.id===alertId);if(!alert)return;
  if(action==='review-backlog'){showView('backlog');return;}
  if(action==='undo-skip'||action==='reschedule-backlog'){
    if(!requireCloud())return;
    const taskId=alert.metaTaskId,task=taskId?findTaskById(taskId,alert.date):null,b=taskId?state.backlog[taskId]:null;
    if(!task||!b||b.state!=='open'){
      const before=structuredCloneSafe(state);alert.read=true;alert.resolved='already-resolved';
      if(!await persistOrRollback(before,'Alert update save nahi hua. Previous state restore kiya.'))return;
      renderAll();toast('Ye topic ab open backlog mein nahi hai.');return;
    }
    if(action==='undo-skip'){
      if((state.tasks[taskId]?.status||task.status)!=='skipped'){toast('Is topic ka Skip state active nahi hai.');return;}
      await changeTaskStatus(task,'reset');return;
    }
    const before=structuredCloneSafe(state),ok=rescheduleBacklog(b);
    if(ok){if(!await persistOrRollback(before,'Backlog reschedule save nahi hua. Previous state restore kiya.'))return;renderAll();}return;
  }
  if(action==='task-done'||action==='task-skip'){
    const task=allTasksForDate(alert.date||today()).find(t=>t.id===alert.metaTaskId&&t.status==='pending');
    if(!task){const before=structuredCloneSafe(state);alert.read=true;alert.resolved='auto-rescheduled';alert.resolvedAt=Date.now();alert.message=`${alert.message||''} This task is no longer in this timetable slot; it has been moved / replaced, so no Done or Skip action is required.`;if(!await persistOrRollback(before,'Alert update save nahi hua. Previous state restore kiya.'))return;renderAll();return;}
    await changeTaskStatus(task,action==='task-done'?'done':'skipped');return;
  }
  if(action==='disagree'){await undoSubjectChange(alert.changeId);return;}
  if(action==='undo-chapter'){await undoChapterCompletion(alert.chapterKey);return;}
  if(action==='move'){showMoveSubjectChangeModal(alert.changeId);return;}
}
function modeButtonsHTML(){return '';}
async function setDayMode(date,mode){if(!requireCloud())return;if(parseDate(date).getDay()===0&&mode!=='holiday'){toast('Sunday compulsory holiday hai.');return;}const before=structuredCloneSafe(state);state.dayModes[date]={mode,updatedAt:Date.now()};logActivity('Day mode',`${fmtDate(date)} · ${modeLabel(mode)}`,date);alertUser('Day routine updated',`${fmtDate(date)} ko ${modeLabel(mode)} set kiya gaya. Tabla class apne usual day/time par rahegi.`,{date});if(!await persistOrRollback(before,'Day mode save nahi hua. Previous schedule restore kiya.'))return;renderAll();}
function modeButtonMarkup(date){const mode=getMode(date);return `<div class="mode-row"><button class="button ${mode==='school'?'active':''}" data-mode="school" data-mode-date="${date}">School day</button><button class="button ${mode==='holiday'?'active':''}" data-mode="holiday" data-mode-date="${date}">Holiday</button><button class="button ${mode==='missed'?'active':''}" data-mode="missed" data-mode-date="${date}">Missed school</button></div>`;}

function showBusyModal(date=today()){
  showModal('Add a busy block',`<p>Busy time add karne se pehle affected study slots detect honge. Aage ka plan bina tumhari choice ke change nahi hoga.</p><div class="form-grid"><div class="field"><label>Reason / task name</label><input id="busyName" placeholder="e.g. Family work"></div><div class="field"><label>Date</label><input id="busyDate" type="date" value="${date}"></div><div class="field"><label>From</label><input id="busyStart" type="time" value="10:00"></div><div class="field"><label>Until</label><input id="busyEnd" type="time" value="13:00"></div></div><div class="field"><label>Extra note (optional)</label><input id="busyReason" placeholder="Any context"></div>`,[
    {label:'Save busy block',primary:true,onClick:async()=>{const name=$('busyName').value.trim()||'Busy';const d=$('busyDate').value,s=$('busyStart').value,e=$('busyEnd').value;if(!d||!s||!e||minOf(e)<=minOf(s)){toast('Valid date aur end time select karo.');return;}const before=structuredCloneSafe(state),id=`busy_${Date.now()}`;state.busyBlocks[id]={id,date:d,start:s,end:e,name,reason:$('busyReason').value.trim(),createdAt:Date.now()};logActivity('Busy block added',`${name} · ${fmtTime(s)}–${fmtTime(e)}`,d);const affected=allTasksForDate(d).filter(t=>['study','otherStudy'].includes(t.kind)&&t.start&&minOf(t.start)<minOf(e)&&minOf(t.end)>minOf(s));if(!await persistOrRollback(before,'Busy block save nahi hua. Previous state restore kiya.'))return;closeModal();renderAll();if(affected.length)showBusyImpact(affected,`${name} overlaps ${affected.length} study task(s).`);else toast('Busy block saved. No study overlap detected.');}}
  ]);
}
function showBusyImpact(affected,intro){
  const subjects=[...new Set(affected.map(t=>t.subject).filter(Boolean))];
  showModal('Busy block affects your plan',`<p>${escapeHTML(intro)}</p><div class="notice red">${affected.map(t=>`• ${escapeHTML(t.title)} · ${escapeHTML(fmtTime(t.start))}–${escapeHTML(fmtTime(t.end))}`).join('<br>')}</div><p>Original roadmap ko change karna hai ya sirf affected tasks move karne hain?</p>`,[
    {label:'Keep original plan',primary:true,onClick:async()=>{const before=structuredCloneSafe(state);logActivity('Busy overlap decision','Kept original schedule');if(!await persistOrRollback(before,'Busy decision save nahi hua. Previous state restore kiya.'))return;closeModal();}},
    {label:'Move affected tasks to next free slot',onClick:async()=>{const before=structuredCloneSafe(state);affected.forEach(t=>{state.backlog[t.id]={...t,state:'open',decision:'busy-overlap'};rescheduleBacklog(t);});if(!await persistOrRollback(before,'Busy reschedule save nahi hua. Previous state restore kiya.'))return;closeModal();renderAll();}},
    {label:'Shift affected subject roadmaps',onClick:async()=>{const before=structuredCloneSafe(state);subjects.forEach(sub=>state.shiftEvents.push({subject:sub,effectiveDate:addDays(affected[0].date,1),fromDay:affected.find(t=>t.subject===sub)?.planDay||null,createdAt:Date.now()}));affected.forEach(t=>{state.backlog[t.id]={...t,state:'shifted',decision:'busy-shift'};});if(!await persistOrRollback(before,'Busy shift save nahi hua. Previous state restore kiya.'))return;closeModal();renderAll();}}
  ]);
}
function formatRunningTimer(ms){
  const totalSeconds=Math.max(0,Math.floor(ms/1000));
  const hours=Math.floor(totalSeconds/3600),minutes=Math.floor((totalSeconds%3600)/60),seconds=totalSeconds%60;
  if(hours)return `${hours}h ${minutes}m`;
  if(minutes)return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}
function renderBusyTimerButtons(){
  const active=!!state.busyTimer;
  const elapsed=active?formatRunningTimer(Date.now()-Number(state.busyTimer.startAt||Date.now())):'';
  const label=active?`Stop open-ended timer · ${elapsed} running`:'Start open-ended busy timer';
  ['busyTimerBtn','scheduleStartTimer'].forEach(id=>{
    const button=$(id);if(!button)return;
    button.textContent=label;
    button.title=active?`One shared timer is running: ${state.busyTimer.name||'Busy task'} · click to stop and save`:'Start one open-ended timer shared by Today and Timetable';
    button.setAttribute('aria-label',label);
    button.classList.toggle('danger',active);
  });
}
function buildBusyTimerSegments(timer,endAt,elapsedMinutes){
  const startAt=Number(timer.startAt),startDate=localDateKey(new Date(startAt)),endDate=localDateKey(new Date(endAt));
  const days=dayDiff(startDate,endDate);
  if(days<0||days>366)throw Object.assign(new Error('Busy timer duration is outside the supported 366-day range. Stop and review the device clock.'),{code:'busy-timer/invalid-range'});
  const timerId=timer.id||`busy_timer_${startAt}`;
  const segments=[];
  for(let i=0;i<=days;i++){
    const date=addDays(startDate,i);
    const dayStart=dateTimeMs(date,'00:00'),nextDayStart=dateTimeMs(date,'24:00');
    const segmentStart=Math.max(startAt,dayStart),segmentEnd=Math.min(endAt,nextDayStart);
    if(segmentEnd<=segmentStart)continue;
    const start=new Date(segmentStart).toTimeString().slice(0,5);
    const end=segmentEnd>=nextDayStart?'24:00':new Date(segmentEnd).toTimeString().slice(0,5);
    const id=`${timerId}_${date}`;
    const segment={id,timerId,date,start,end,name:timer.name||'Busy task',reason:`Open-ended timer · total ${elapsedMinutes} min · segment ${i+1}/${days+1}`,createdAt:endAt,elapsedMinutes:Math.max(0,Math.round((segmentEnd-segmentStart)/60000)),source:'open-ended-timer'};
    state.busyBlocks[id]=segment;
    segments.push(segment);
  }
  return segments;
}
function findBusyTimerAffectedTasks(timer,endAt){
  const startAt=Number(timer.startAt),startDate=localDateKey(new Date(startAt)),endDate=localDateKey(new Date(endAt));
  const days=Math.min(366,Math.max(0,dayDiff(startDate,endDate)));
  const affected=[],seen=new Set();
  for(let i=0;i<=days;i++){
    const date=addDays(startDate,i);
    allTasksForDate(date).forEach(task=>{
      if(!task.start||!task.end||!['study','otherStudy','rescheduled'].includes(task.kind)||task.status!=='pending'||seen.has(task.id))return;
      const taskStart=dateTimeMs(date,task.start),taskEnd=dateTimeMs(date,task.end);
      if(taskStart<endAt&&taskEnd>startAt){seen.add(task.id);affected.push({...task,date});}
    });
  }
  return affected;
}
function toggleBusyTimer(){
  if(!requireCloud())return;
  if(busyTimerActionInProgress){toast('Busy timer action already being saved.');return;}
  if(state.busyTimer){stopBusyTimer();return;}
  showModal('Start open-ended busy timer',`<p>Timer abhi se start hoga aur fixed duration nahi hogi. Refresh ya browser reopen karne par bhi same timer Firebase se continue hoga. Stop karne par elapsed time aur affected study blocks isi planner record mein save honge.</p><div class="field"><label>What are you busy with?</label><input id="timerName" placeholder="e.g. Unexpected work"></div>`,[
    {label:'Start timer now',primary:true,onClick:async()=>{
      if(busyTimerActionInProgress)return;
      busyTimerActionInProgress=true;
      const before=structuredCloneSafe(state),startedAt=Date.now(),name=$('timerName').value.trim()||'Busy task';
      try{
        state.busyTimer={id:`busy_timer_${startedAt}`,name,startAt:startedAt,startDate:localDateKey(new Date(startedAt)),status:'running'};
        logActivity('Busy timer started',name,today(),{busyTimerId:state.busyTimer.id});
        alertUser('Busy timer started',`${name} · ${fmtTime(new Date(startedAt).toTimeString().slice(0,5))}`,{date:today(),actionType:'busy-timer-started',busyTimerId:state.busyTimer.id});
        const saved=await persistNow();
        if(!saved){state=before;renderAll();toast('Timer start Firebase mein save nahi hua. Timer start nahi kiya gaya; connection retry karo.');return;}
        closeModal();renderAll();toast('Open-ended timer started and saved to your single planner record.');
      }catch(error){state=before;renderAll();console.error('Busy timer start failed',error);toast(error.message||'Busy timer start nahi ho paya.');}
      finally{busyTimerActionInProgress=false;renderBusyTimerButtons();}
    }}
  ]);
}
async function stopBusyTimer(){
  if(!requireCloud()||!state.busyTimer||busyTimerActionInProgress)return;
  busyTimerActionInProgress=true;
  const before=structuredCloneSafe(state),timer=structuredCloneSafe(state.busyTimer);
  try{
    const startAt=Number(timer.startAt),endAt=Math.max(Date.now(),startAt+1000);
    if(!Number.isFinite(startAt)||startAt<=0)throw Object.assign(new Error('Saved timer start time is invalid. Timer record was not cleared.'),{code:'busy-timer/invalid-start'});
    const elapsedMinutes=Math.max(1,Math.round((endAt-startAt)/60000));
    const affected=findBusyTimerAffectedTasks(timer,endAt);
    const segments=buildBusyTimerSegments(timer,endAt,elapsedMinutes);
    state.busyTimer=null;
    const endDate=localDateKey(new Date(endAt));
    logActivity('Busy timer stopped',`${timer.name||'Busy task'} · ${elapsedMinutes} minutes · ${segments.length} date segment(s)`,endDate,{busyTimerId:timer.id||`busy_timer_${startAt}`,elapsedMinutes,segmentCount:segments.length});
    alertUser('Busy timer stopped',`${timer.name||'Busy task'} · ${elapsedMinutes} minutes. ${affected.length} study task(s) checked.`,{date:endDate,actionType:'busy-timer-stopped',busyTimerId:timer.id||`busy_timer_${startAt}`});
    const saved=await persistNow();
    if(!saved){state=before;renderAll();toast('Timer stop cloud mein save nahi hua. Timer ko running state mein rakha hai; reconnect karke phir Stop karo.');return;}
    renderAll();
    const elapsedLabel=formatFocusMinutes(elapsedMinutes);
    if(affected.length)showBusyImpact(affected,`Busy timer ${elapsedLabel} chala. ${segments.length} calendar date segment(s) save hue. Neeche affected topics hain.`);
    else showModal('Busy timer saved',`<p>${escapeHTML(timer.name||'Busy task')} · <strong>${elapsedLabel}</strong></p><p>Timer start aur stop, poora elapsed interval (${segments.length} date segment(s)) aur history same Realtime Database planner record mein save ho gaye.</p><p>Koi pending study session overlap detect nahi hua.</p>`,[{label:'Done',primary:true,onClick:closeModal}]);
    toast(`Timer stopped · ${elapsedLabel} saved.`);
  }catch(error){
    state=before;renderAll();console.error('Busy timer stop failed',error);toast(error.message||'Busy timer stop nahi ho paya.');
  }finally{
    busyTimerActionInProgress=false;
    renderBusyTimerButtons();
  }
}

function overdueCount(date=today()){return allTasksForDate(date).filter(isOverdue).length;}
function renderHero(){const d=today(),tasks=allTasksForDate(d),now=new Date(),mins=now.getHours()*60+now.getMinutes();const current=tasks.find(t=>t.start&&minOf(t.start)<=mins&&minOf(t.end)>mins);const next=tasks.find(t=>t.start&&minOf(t.start)>mins&&t.status!=='done'&&t.status!=='skipped');const planNo=Math.max(getPlanDay('acc',d),getPlanDay('eco',d),getPlanDay('bst',d));const mode=getMode(d);
  $('heroEyebrow').textContent=`${fmtDate(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · Current activity`;
  $('heroTitle').textContent=current?current.title:(overdueCount(d)?'A study task needs your decision':'You are in flexible time');
  $('heroDesc').textContent=current?(current.detail||'Current scheduled activity.'):overdueCount(d)?'Planned study time nikal gaya. Pending topic ko Done ya Skip mark karo.':'Abhi koi fixed activity nahi chal rahi. Recovery, personal time ya next planned task ke liye available ho.';
  $('dayChip').textContent=planNo>=1&&planNo<=50?`Study Day ${planNo} / 50`:planNo>50?'Plan extension / completed':'Before Day 1';$('routineChip').textContent=modeLabel(mode);$('nextTitle').textContent=next?.title||'No upcoming activity';$('nextDesc').textContent=next?.detail||'Aage ka koi pending fixed task nahi.';$('nextTime').textContent=next?`${fmtTime(next.start)} – ${fmtTime(next.end)}`:'Flexible time';
}
function renderStats(){const d=today(),tasks=allTasksForDate(d),done=tasks.filter(t=>t.status==='done').length,pending=tasks.filter(t=>(t.status==='pending'||isOverdue(t))&&['study','rescheduled','otherStudy'].includes(t.kind)).length;$('doneCount').textContent=done;$('pendingCount').textContent=pending;$('backlogCount').textContent=countOpenBacklog();$('navBacklogCount').textContent=countOpenBacklog()?`(${countOpenBacklog()})`:'';updateXP();}
function renderToday(){
  const d=today(),mode=getMode(d),tasks=allTasksForDate(d);
  $('todaySub').textContent=`${fmtDate(d)} · ${modeLabel(mode)}`;
  $('todayTimeline').innerHTML=tasks.length?tasks.map(taskHTML).join(''):'<div class="empty">Saturday ka school/holiday mode choose karo; uske baad exact routine dikhega.</div>';
  const study=tasks.filter(t=>['study','otherStudy'].includes(t.kind));
  const w=getStudyWindow(d),report=getDateFocusSummary(d);
  $('studyCapacityTag').textContent=w?`${formatFocusMinutes(report.done)} / ${formatFocusMinutes(report.planned)} core study`: 'Saturday mode pending';
  $('todaySubjects').innerHTML=study.length?study.map(t=>{const core=isCoreStudyTask(t);const content=core?renderStudyBreakdown(t,'target'):`<div class="task-title">${escapeHTML(t.title)}</div><div class="task-detail">${escapeHTML(t.detail||'')}</div>`;return `<div class="subject-card"><div class="subject-top"><strong>${escapeHTML(taskSubjectName(t))}</strong>${statusLabel(t)}</div>${content}<div class="kpi-inline" style="margin-top:8px"><span>${fmtTime(t.start)}–${fmtTime(t.end)}</span><span>·</span><span>${t.duration} min planned focus</span>${t.status==='done'?`<span>· ${Number(state.tasks[t.id]?.actualMinutes??t.duration)} min logged</span>`:''}</div><div class="action-row">${taskActionButtons(t)}${Number.isInteger(t.slotIndex)?`<button class="mini-button subject-change-btn" data-subject-change="1" data-task-id="${escapeHTML(t.id)}" data-task-date="${escapeHTML(t.date)}">Subject change</button>`:''}${core?`<button class="mini-button" data-go-roadmap="${t.subject}">Full roadmap</button>`:''}</div></div>`;}).join(''):'<div class="empty">Aaj koi study slot nahi hai, ya Saturday mode select nahi hua. Day 1 date Settings mein check karo.</div>';
  renderStudyHoursSummary(d);
  const modeBtns=$('dayModeButtons');modeBtns.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  $('modeNote').textContent=mode==='unset'?'Saturday variable hai — aaj School day ya Holiday choose karo.':mode==='holiday'?'School nahi hai; 10–11 AM system start aur 11 AM–1 PM study window. Tabla class apne fixed time par rahegi.':mode==='missed'?'School attend nahi kiya; schedule holiday-style flexible mode mein hai. Tabla class phir bhi apne fixed time par rahegi.':'School 7:30 AM–3:30 PM; usually 4 PM tak free. No morning study.';
  const back=Object.values(state.backlog).filter(b=>b.state==='open').slice(0,3);
  $('homeBacklog').innerHTML=back.length?back.map(b=>`<div class="backlog-item"><div><strong>${escapeHTML(b.title)}</strong><p>${escapeHTML(b.subject==='other'?(b.customSubjectName||'Other'):(SUBJECTS[b.subject]?.name||'Study'))} · missed ${fmtDate(b.date)}</p></div><button class="mini-button" data-backlog-review="${escapeHTML(b.id)}">Review</button></div>`).join(''):'<div class="empty">No open backlog. Good.</div>';
  renderBusyTimerButtons();
  $('doneCurrentBtn').disabled=!tasks.some(t=>currentlyActiveTask(t)&&!['anchor','break','busy','flex'].includes(t.kind));
}
function renderAll(){if(!$('app')||$('app').classList.contains('hidden'))return;checkOverdue();renderHero();renderStats();renderToday();if(activeView==='schedule')renderSchedule();if(activeView==='roadmap')renderRoadmap();if(activeView==='calendar')renderCalendar();if(activeView==='backlog')renderBacklog();if(activeView==='history')renderHistory();renderNotifications();renderBusyTimerButtons();}

function renderSchedule(){
  renderBusyTimerButtons();
  const d=$('scheduleDate').value||today();
  if(!$('scheduleDate').value)$('scheduleDate').value=d;
  const mode=getMode(d),profile=getStudyProfile(d);
  $('scheduleDayTitle').textContent=`${fmtDate(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})} · ${modeLabel(mode)}`;
  const windowInfo=getStudyWindow(d);
  const planNo=Math.max(getPlanDay('acc',d),getPlanDay('eco',d),getPlanDay('bst',d));
  $('scheduleDayDesc').textContent=`Study Day ${planNo||'—'} · ${windowInfo?`${windowInfo.minutes} min focused subject study${windowInfo.extraMinutes?` + ${windowInfo.extraMinutes} min optional practice`:''}`:'No study blocks configured'} · Breaks are separate, not study time.`;
  $('scheduleModeNotice').textContent=profile?profile.note:(mode==='unset'?'Saturday variable hai. School day ya Holiday select karo; exact matching study blocks phir show honge.':'Is date ke liye koi study block configured nahi hai.');
  $('scheduleModeButtons').querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));
  $('scheduleTimeline').innerHTML=allTasksForDate(d).map(taskHTML).join('')||'<div class="empty">No schedule data.</div>';
  renderWeeklyAnchors();
}
function renderWeeklyAnchors(){
  const items=[
    ['Monday','4:00–4:15 settle + snack · 4:15–4:55 ACC · 5:05–5:45 ECO · 6:00–6:30 tabla practice · 6:45–7:25 BST · 7:25–7:40 study recap · Dinner 8 PM · Sleep 9 PM.'],
    ['Tuesday','4:00–4:30 tabla self-practice · 4:30–7:00 tabla class · 7:10–7:35 ACC · 7:40–8:00 ECO · Dinner 8–8:30 · 8:30–8:55 BST · Sleep 9 PM.'],
    ['Wednesday','4:00–4:10 settle · 4:10–4:50 ACC · 5:00–5:40 ECO · 5:50–6:20 BST · 6:30–9:00 tabla class · Return and sleep.'],
    ['Thursday','4:30–7:00 tabla class · 7:10–7:35 ACC · 7:40–8:00 ECO · Dinner 8–8:30 · 8:30–8:55 BST · Sleep 9 PM.'],
    ['Friday','4:00–4:15 settle + snack · 4:15–4:55 ACC · 5:05–5:45 ECO · 5:55–6:20 BST · 6:30–9:00 tabla class · Return and sleep.'],
    ['Saturday · School','4:15–4:55 ACC · 5:05–5:45 ECO · 6:15–6:45 tabla self-practice · 7:00–7:40 BST · 7:40–7:55 study recap · Dinner 8 PM · Sleep 9 PM.'],
    ['Saturday · Holiday / Sunday','10–11 system start · 11–11:40 ACC · 11:50–12:30 ECO · 12:40–1:10 BST · 1:15–1:45 tabla · 1:45–2:30 lunch/rest · 2:30–3:30 extra practice · 3:45–7:45 flexible/family time · Dinner 8 PM · Sleep 9 PM.']
  ];
  $('weeklyAnchors').innerHTML=items.map(([d,t])=>`<div class="routine-card"><strong>${d}</strong><p>${escapeHTML(t)}</p></div>`).join('');
}
function chapterCompletionKey(subject,from,to){return `${subject}__${from}_${to}`;}
function getChapterCompletion(subject,from,to){return state.chapterCompletions?.[chapterCompletionKey(subject,from,to)]||null;}
function chapterCompletionAsOf(subject,from,to,asOfDate=null){
  const key=chapterCompletionKey(subject,from,to),current=getChapterCompletion(subject,from,to);
  if(!asOfDate)return current?.completedAt?current:null;
  const cutoff=dateTimeMs(asOfDate,'23:59')+59999;
  const events=(state.activity||[]).filter(a=>a&&a.chapterKey===key&&['completed','undone'].includes(a.chapterAction)&&Number(a.at||0)<=cutoff)
    .sort((a,b)=>Number(a.at||0)-Number(b.at||0));
  if(events.length){
    const latest=events[events.length-1];
    if(latest.chapterAction==='completed')return {key,subject,from,to,label:latest.chapterLabel||latest.detail||getChapterGroup(subject,from)[2],completedAt:latest.at,completionDate:latest.date,source:'history'};
    return null;
  }
  return current?.completedAt&&Number(current.completedAt)<=cutoff?current:null;
}
function taskStatusAsOf(taskId,date,fallback='pending'){
  const cutoff=dateTimeMs(date,'23:59')+59999;
  const events=(state.activity||[]).filter(a=>a&&a.taskId===taskId&&Number(a.at||0)<=cutoff&&['done','skipped','pending'].includes(String(a.status||'')))
    .sort((a,b)=>Number(a.at||0)-Number(b.at||0));
  if(events.length)return String(events[events.length-1].status);
  const saved=state.tasks?.[taskId]||state.rescheduled?.[taskId]||state.backlog?.[taskId];
  if(saved){
    const taskDate=String(saved.date||'');
    if(taskDate&&taskDate>date)return 'upcoming';
    const stamp=Number(saved.updatedAt||saved.completedAt||saved.skippedAt||0);
    if(stamp&&stamp<=cutoff)return saved.status||fallback;
    // Current status was changed after the historical date. In the absence of
    // an earlier event the scheduled task was still pending on that date.
    if(stamp&&stamp>cutoff)return taskDate&&taskDate<=date?'pending':'upcoming';
    if(!stamp&&taskDate&&taskDate<=date)return saved.status||fallback;
  }
  return fallback;
}
function statusForPlanDay(subject,n,asOfDate=null){
  const day=Number(n),group=getChapterGroup(subject,day);
  const full=chapterCompletionAsOf(subject,group[0],group[1],asOfDate);
  if(full?.completedAt)return 'done';
  const records=getPlanDayTaskRecords(subject,day);
  if(!records.length)return 'upcoming';
  const statuses=records.map(record=>{
    const status=asOfDate?taskStatusAsOf(record.id,asOfDate,record.status||'upcoming'):(record.status||'upcoming');
    return status;
  });
  // A Plan Day may have its original slot plus one or more catch-up copies.
  // Any genuinely completed copy completes the single Plan Day; a duplicate Skip
  // cannot overwrite a completed copy and make the chapter appear pending again.
  if(statuses.includes('done'))return 'done';
  if(statuses.includes('pending'))return 'pending';
  if(statuses.includes('skipped'))return 'skipped';
  return 'upcoming';
}
function getChapterGroup(subject,n){return (CHAPTER_GROUPS[subject]||[]).find(([from,to])=>n>=from&&n<=to)||[n,n,'Chapter details not mapped'];}
function getChapterProgress(subject,n,asOfDate=null){
  const [from,to,label]=getChapterGroup(subject,n),full=chapterCompletionAsOf(subject,from,to,asOfDate);
  let done=0,skipped=0;
  for(let d=from;d<=to;d++){const st=statusForPlanDay(subject,d,asOfDate);if(st==='done')done++;if(st==='skipped')skipped++;}
  const total=to-from+1,remaining=Math.max(0,total-done);
  return {from,to,label,done,skipped,total,remaining,complete:!!full?.completedAt||done===total,fullCompleted:!!full?.completedAt};
}
function resolveChapterTaskAlerts(subject,from,to){
  const now=Date.now();
  Object.values(state.alerts||{}).forEach(a=>{
    if(!a||a.resolved||!a.metaTaskId)return;
    const task=state.tasks?.[a.metaTaskId]||state.backlog?.[a.metaTaskId]||state.rescheduled?.[a.metaTaskId];
    let match=task?.subject===subject&&Number(task?.planDay)>=from&&Number(task?.planDay)<=to;
    if(!match){
      const suffix=String(a.metaTaskId).match(/_(acc|eco|bst)_D(\d+)$/);
      match=!!suffix&&suffix[1]===subject&&Number(suffix[2])>=from&&Number(suffix[2])<=to;
    }
    if(match){a.read=true;a.resolved='chapter-completed';a.resolvedAt=now;}
  });
}
async function markChapterComplete(subject,from,to,label,date=today()){
  if(!requireCloud())return false;
  const key=chapterCompletionKey(subject,from,to);
  if(state.chapterCompletions?.[key]?.completedAt){toast('Ye chapter already fully complete marked hai.');return false;}
  const before=structuredCloneSafe(state),now=Date.now();
  state.chapterCompletions=state.chapterCompletions||{};
  const resolvedBacklog=[];
  state.chapterCompletions[key]={key,subject,from,to,label,completedAt:now,completionDate:date,source:'manual-full-chapter-completion',resolvedBacklog};
  Object.values(state.backlog||{}).forEach(item=>{
    if(item.subject===subject&&Number(item.planDay)>=from&&Number(item.planDay)<=to&&item.state==='open'){
      resolvedBacklog.push({id:item.id,previousState:item.state,previousDecision:item.decision||null});
      item.state='completed';item.decision='full-chapter-completed';item.completedAt=now;
      markBacklogAlerts(item.id,'completed','The complete chapter was confirmed as covered.');
    }
  });
  resolveChapterTaskAlerts(subject,from,to);
  const msg=`${SUBJECTS[subject].name} · ${label} · roadmap days ${from}–${to} marked fully covered. No individual study minutes or XP were fabricated.`;
  logActivity('Full chapter completed',msg,date,{subject,chapterFrom:from,chapterTo:to,chapterKey:key,chapterAction:'completed',chapterLabel:label});
  alertUser('Full chapter marked completed',msg,{date,actionType:'chapter-completion',chapterKey:key});
  const saved=await persistNow();
  if(!saved){state=before;renderAll();toast('Chapter completion cloud mein save nahi hui. Previous chapter status restore kiya.');return false;}
  closeModal();renderAll();toast('Chapter complete · timetable, roadmap, calendar and backlog synchronized.');return true;
}
async function undoChapterCompletion(key){
  if(!requireCloud())return false;
  const record=state.chapterCompletions?.[key];if(!record){toast('Chapter completion record nahi mila.');return false;}
  const before=structuredCloneSafe(state);
  delete state.chapterCompletions[key];
  (record.resolvedBacklog||[]).forEach(saved=>{const item=state.backlog?.[saved.id];if(item){item.state=saved.previousState||'open';item.decision=saved.previousDecision||'undo-full-chapter-completion';delete item.completedAt;}});
  const alert=state.alerts.find(a=>a.actionType==='chapter-completion'&&a.chapterKey===key&&!a.resolved);
  if(alert){alert.read=true;alert.resolved='undone';alert.resolvedAt=Date.now();}
  logActivity('Full chapter completion undone',`${SUBJECTS[record.subject]?.name||record.subject} · ${record.label} · Days ${record.from}–${record.to} reopened`,today(),{subject:record.subject,chapterFrom:record.from,chapterTo:record.to,chapterKey:key,chapterAction:'undone',chapterLabel:record.label});
  const saved=await persistNow();
  if(!saved){state=before;renderAll();toast('Chapter undo cloud mein save nahi hua. Previous state restore kiya.');return false;}
  renderAll();toast('Chapter completion undone · original day statuses restored.');return true;
}
function findPlanDayTask(subject,n){
  const priority=t=>t.status==='done'?0:t.status==='pending'&&t.kind==='rescheduled'?1:t.status==='pending'?2:t.status==='skipped'?3:4;
  const saved=getPlanDayTaskRecords(subject,n).sort((a,b)=>priority(a)-priority(b)||Number(b.updatedAt||b.completedAt||b.skippedAt||0)-Number(a.updatedAt||a.completedAt||a.skippedAt||0))[0];
  if(saved)return {...saved};
  const item=ROADMAPS[subject]?.[String(n)];if(!item)return null;
  let date=addDays(state.startDate,n-1);
  for(let i=0;i<220;i++){
    const candidate=addDays(state.startDate,i);
    if(getPlanDay(subject,candidate)===Number(n)){date=candidate;break;}
  }
  const session=getStudyProfile(date)?.sessions?.find(x=>x.subject===subject);
  const duration=session?Math.max(0,minOf(session.end)-minOf(session.start)):0;
  const id=`${date}_${subject}_D${n}`;
  const chapter=getChapterGroup(subject,Number(n));
  const chapterFullCompleted=!!chapterCompletionAsOf(subject,chapter[0],chapter[1],date)?.completedAt;
  return {id,date,start:session?.start||null,end:session?.end||null,title:`${SUBJECTS[subject].short} · Day ${n} — ${item.title}`,detail:item.detail,subject,planDay:n,kind:'study',status:chapterFullCompleted?'done':(state.tasks[id]?.status||'pending'),duration,source:'roadmap',chapterFullCompleted,manualChapterCoverage:chapterFullCompleted};
}
function renderRoadmap(){
  if(!$('roadmapGrid'))return;
  const arr=ROADMAPS[activeSubject];
  $('roadmapHeading').textContent=`${SUBJECTS[activeSubject].name} · 50-day roadmap`;
  $('planDatesLabel').textContent=`Day 1: ${fmtDate(state.startDate,{day:'numeric',month:'short',year:'numeric'})}`;
  let done=0,skipped=0;
  for(let n=1;n<=50;n++){const st=statusForPlanDay(activeSubject,n);if(st==='done')done++;if(st==='skipped')skipped++;}
  $('roadmapCompletion').textContent=`${done} / 50 done`;
  $('roadmapProgressText').textContent=`${done} plan days complete · ${skipped} skipped / backlog · +10 XP once per unique Plan Day (catch-up copies count once); chapter completes only after all assigned days are Done.`;
  $('roadmapProgressBar').style.width=`${done/50*100}%`;
  const hoursEl=$('roadmapStudyHours');
  if(hoursEl){
    const mins=completedFocusMinutes(activeSubject);
    const total=completedFocusMinutes();
    hoursEl.textContent=`Saved focus time — ${SUBJECTS[activeSubject].short}: ${formatFocusMinutes(mins)} · All subjects: ${formatFocusMinutes(total)}`;
  }
  $('roadmapGrid').innerHTML=Array.from({length:50},(_,i)=>{
    const n=i+1,item=arr[String(n)],st=statusForPlanDay(activeSubject,n),base=dayDiff(state.startDate,today())+1;
    const classes=['roadmap-day',n===getPlanDay(activeSubject,today())?'today':'',st==='done'?'done':'',st==='skipped'?'skipped':''].join(' ');
    const chapter=getChapterProgress(activeSubject,n);
    const actionButtons=st==='done'
      ? `<button class="mini-button" data-plan-action="reset" data-plan-subject="${activeSubject}" data-plan-day="${n}">Undo Done</button>`
      : st==='skipped'
        ? `<button class="mini-button" data-plan-action="reset" data-plan-subject="${activeSubject}" data-plan-day="${n}">Undo Skip</button>`
        : `<button class="mini-button" data-plan-action="done" data-plan-subject="${activeSubject}" data-plan-day="${n}">Mark Day Done</button><button class="mini-button" data-plan-action="skip" data-plan-subject="${activeSubject}" data-plan-day="${n}">Skip Day</button>`;
    return `<details class="${classes}"><summary><span class="day-number">DAY ${n}</span><div style="min-width:0;flex:1"><h4>${escapeHTML(item.title)}</h4></div>${st==='done'?'<span class="tag good day-status">Done</span>':st==='skipped'?'<span class="tag late day-status">Skipped</span>':'<span class="tag day-status">Open</span>'}<span class="expand">⌄</span></summary><p class="day-description">${escapeHTML(item.detail)}</p><div class="chapter-progress"><span>${escapeHTML(chapter.label)}</span><strong>${chapter.complete?'CHAPTER COMPLETE':`${chapter.done}/${chapter.total} plan days done · ${chapter.remaining} remaining`}</strong>${chapter.skipped?`<small>${chapter.skipped} skipped / backlog</small>`:''}${n===chapter.from?(chapter.fullCompleted?`<button class="mini-button" data-chapter-undo="${escapeHTML(chapterCompletionKey(activeSubject,chapter.from,chapter.to))}">Undo full completion</button>`:!chapter.complete?`<button class="mini-button" data-chapter-complete="${activeSubject}" data-chapter-from="${chapter.from}" data-chapter-to="${chapter.to}" data-chapter-label="${escapeHTML(chapter.label)}">Mark full chapter completed</button>`:'') : ''}</div><div class="roadmap-day-actions">${chapter.fullCompleted?'<span class="tag good">Covered by full-chapter completion</span>':actionButtons}</div></details>`;
  }).join('');
  document.querySelectorAll('#subjectTabs button').forEach(b=>b.classList.toggle('active',b.dataset.subject===activeSubject));
  renderStudyMethods();
}
function renderStudyMethods(){const data=[['Accountancy · 120 min','10 min recall · 35 min concept learning · 10 min short break · 45 min independent numerical practice · 15 min checking/correction · 5 min closing recall.','Target: 8–12 journal entries where relevant; 3–5 partnership numericals; 1 complete long question on practice days.'],['Economics · 120 min','10 min previous revision · 35 min new concept · 10 min break · 40 min independent practice · 20 min answer writing · 5 min final recall.','Practice: numericals, diagrams, MCQs, NCERT-based answers and case studies.'],['Business Studies · 120 min','10 min previous revision · 45 min NCERT concepts · 20 min keywords/short notes · 30 min case-study/application · 10 min written answers · 5 min recall.','Practice: definitions, differences, processes, case studies, MCQs and 3/4/6-mark answers.']];$('studyMethods').innerHTML=data.map(([h,p,t])=>`<div class="method-card"><strong>${h}</strong><p>${escapeHTML(p)}<br><br>${escapeHTML(t)}</p></div>`).join('');}

function renderCalendar(){const year=calendarCursor.getFullYear(),month=calendarCursor.getMonth(),first=new Date(year,month,1).getDay(),days=new Date(year,month+1,0).getDate();$('monthTitle').textContent=calendarCursor.toLocaleDateString('en-IN',{month:'long',year:'numeric'});let html=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(x=>`<div class="cal-label">${x}</div>`).join('');for(let i=0;i<first;i++)html+='<div class="cal-day muted"></div>';for(let day=1;day<=days;day++){const d=localDateKey(new Date(year,month,day,12)),tasks=allTasksForDate(d),done=tasks.filter(t=>t.status==='done').length,skip=tasks.filter(t=>t.status==='skipped').length,busy=Object.values(state.busyBlocks).filter(x=>x.date===d).length;const markers=[done?'<i class="marker done"></i>':'',skip?'<i class="marker skipped"></i>':'',busy?'<i class="marker busy"></i>':''].join('');html+=`<button class="cal-day ${d===today()?'today':''} ${d===selectedCalendarDate?'selected':''}" data-cal-date="${d}"><strong>${day}</strong><div class="cal-markers">${markers}</div><small>${done} done · ${skip} skip</small></button>`;}$('calendarGrid').innerHTML=html;renderCalendarDetail(selectedCalendarDate);}
function renderCalendarDetail(d){const tasks=allTasksForDate(d),done=tasks.filter(t=>t.status==='done').length,study=tasks.filter(t=>['study','otherStudy','rescheduled'].includes(t.kind));$('calendarDayDetail').innerHTML=`<div class="panel-head"><div><h3>${fmtDate(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</h3><small>${done} tasks marked done · ${study.length} study topics scheduled</small></div><button class="button" data-open-date="${d}">Open timetable</button></div>${tasks.length?`<div class="task-list">${tasks.map(taskHTML).join('')}</div>`:'<div class="empty">No saved activities on this date.</div>'}`;}
function renderBacklog(){const open=Object.values(state.backlog).filter(b=>b.state==='open').sort((a,b)=>a.date.localeCompare(b.date));$('backlogSummary').textContent=`${open.length} open`;$('backlogItems').innerHTML=open.length?open.map(b=>`<div class="backlog-item"><div style="min-width:0;flex:1"><strong>${escapeHTML(b.title)}</strong><p>${escapeHTML(b.subject==='other'?(b.customSubjectName||'Other'):(SUBJECTS[b.subject]?.name||'Study topic'))} · Day ${b.planDay||'—'} · skipped ${fmtDate(b.date)}<br>${escapeHTML(b.detail||'')}</p></div><div class="actions"><button class="mini-button" data-backlog-action="reschedule" data-backlog-id="${escapeHTML(b.id)}">Next free slot</button>${b.subject==='other'?'':`<button class="mini-button" data-backlog-action="shift" data-backlog-id="${escapeHTML(b.id)}">Shift roadmap</button>`}<button class="mini-button" data-backlog-action="done" data-backlog-id="${escapeHTML(b.id)}">Complete</button></div></div>`).join(''):'<div class="empty">No pending backlog topics.</div>';
  const res=Object.values(state.rescheduled).filter(x=>x.status==='pending'&&!(isCoreSubject(x.subject)&&Number.isFinite(Number(x.planDay))&&statusForPlanDay(x.subject,Number(x.planDay))==='done'));$('rescheduledItems').innerHTML=res.length?res.map(t=>`<div class="backlog-item"><div><strong>${escapeHTML(t.title)}</strong><p>${fmtDate(t.date)} · ${fmtTime(t.start)}–${fmtTime(t.end)}</p></div><div class="actions"><button class="mini-button" data-rescheduled-done="${escapeHTML(t.id)}">Done</button><button class="mini-button" data-rescheduled-skip="${escapeHTML(t.id)}">Skip</button></div></div>`).join(''):'<div class="empty">No catch-up sessions scheduled.</div>';}
async function backlogAction(id,action){
  const b=state.backlog[id];if(!b||!requireCloud())return;
  const before=structuredCloneSafe(state),now=Date.now();
  if(action==='reschedule'){
    const ok=rescheduleBacklog(b);
    if(!ok){renderAll();return;}
  }else if(action==='shift'){
    state.shiftEvents.push({id:`shift_${Date.now()}`,subject:b.subject,effectiveDate:addDays(b.date,1),fromDay:b.planDay,dayDelta:1,createdAt:Date.now(),source:'backlog-shift'});
    b.state='shifted';b.decision='shift';markBacklogAlerts(id,'shifted','Roadmap shift selected.');
  }else if(action==='done'){
    const prior=state.tasks[id]||state.rescheduled[id]||null;
    const priorStatus=prior?.status||b.status||'skipped';
    const xpValue=xpValueForTask(b);
    const alreadyRewarded=taskHasPlanDayXP(prior||b);
    const otherOwner=isCoreStudyTask(b)?getOtherPlanDayRewardOwner(b):null;
    const shouldAward=xpValue>0&&!alreadyRewarded&&!otherOwner;
    const actualMinutes=isFocusStudyTask(b)?Math.max(0,Number(b.duration)||0):0;
    b.state='completed';b.completedAt=now;b.decision='completed';
    const completedRecord={...b,...prior,status:'done',updatedAt:now,completedAt:now,actualMinutes,
      xpAwarded:alreadyRewarded||shouldAward,xpAwardedValue:alreadyRewarded?(Number(prior?.xpAwardedValue)||xpValue):(shouldAward?xpValue:0)};
    completedRecord.resolvedPlanDayBacklogs=resolvePlanDayBacklogs(b.subject,Number(b.planDay),id,now);
    state.tasks[id]=completedRecord;
    if(shouldAward)state.xp=Number(state.xp||0)+xpValue;
    markBacklogAlerts(id,'completed','Backlog topic marked Done and synced to its Plan Day.');
    resolveTaskAlerts(id,'done','Backlog topic completed and saved in History.');
    if(b.kind==='rescheduled'&&state.rescheduled[id])state.rescheduled[id].status='done';
    logActivity('Backlog completed',`${b.title}${actualMinutes?` · ${actualMinutes} min focus logged`:''}`,b.date,{taskId:id,status:'done',subject:b.subject||null,planDay:b.planDay??null});
  }else return;
  const saved=await persistNow();
  if(!saved){state=before;renderAll();toast('Backlog action cloud mein save nahi hua. Previous data restore kar diya.');return;}
  renderAll();
  if(action==='done'&&isCoreStudyTask(b)){const chapter=getChapterProgress(b.subject,Number(b.planDay));toast(`Plan Day ${b.planDay} Done · ${chapter.complete?'CHAPTER COMPLETE':`${chapter.done}/${chapter.total} plan days done · ${chapter.remaining} left`}`);}
}
function renderHistory(){
  const d=$('historyDate').value||today();$('historyDate').value=d;
  $('historyTitle').textContent=`Activity · ${fmtDate(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'})}`;
  const logs=(state.activity||[]).filter(x=>x.date===d);
  const taskRecords=Object.values(state.tasks||{}).filter(t=>t.date===d&&['done','skipped'].includes(t.status));
  const rows=logs.map(l=>({at:Number(l.at)||0,time:Number(l.at)?new Date(l.at).toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'}):'',type:l.type,detail:l.detail||'',taskId:l.taskId||null,status:l.status||null}));
  // Older cloud records did not store taskId on activity rows; use a conservative title match only as fallback.
  taskRecords.forEach(t=>{
    const already=rows.some(r=>r.taskId===t.id)||(logs.some(l=>!l.taskId&&['Done','Skipped'].includes(l.type)&&String(l.detail||'').startsWith(String(t.title||''))));
    if(!already)rows.push({at:Number(t.updatedAt||t.completedAt||t.skippedAt)||0,time:t.start?fmtTime(t.start):'',type:t.status==='done'?'Done':'Skipped',detail:t.title||'Study task',taskId:t.id,status:t.status});
    else if(!rows.some(r=>r.taskId===t.id)){
      const row=rows.find(r=>!r.taskId&&r.type===(t.status==='done'?'Done':'Skipped')&&r.detail.startsWith(String(t.title||'')));
      if(row){row.taskId=t.id;row.status=t.status;}
    }
  });
  Object.values(state.busyBlocks||{}).filter(b=>b.date===d).forEach(b=>{
    const already=rows.some(r=>r.type==='Busy block'&&r.detail===b.name);
    if(!already)rows.push({at:Number(b.createdAt)||0,time:b.start?fmtTime(b.start):'',type:'Busy block',detail:`${b.name}${b.reason?` · ${b.reason}`:''}`,taskId:b.id,status:state.tasks[b.id]?.status});
  });
  rows.sort((a,b)=>(a.at||0)-(b.at||0));
  $('historyMeta').textContent=`${taskRecords.length} current Done / Skipped task(s) · ${logs.length} activity event(s) · ${Object.values(state.busyBlocks||{}).filter(b=>b.date===d).length} busy block(s)`;
  $('historyList').innerHTML=rows.length?rows.map(r=>{
    const current= r.taskId?state.tasks?.[r.taskId]?.status:null;
    const canUndo=r.taskId&&['done','skipped'].includes(r.status)&&current===r.status;
    const stateNote=r.taskId&&['done','skipped'].includes(r.status)&&current!==r.status?`<span class="tag">Current: ${escapeHTML(current||'Pending')}</span>`:'';
    return `<div class="history-item"><div style="min-width:0;flex:1"><strong>${escapeHTML(r.detail)}</strong><p>${escapeHTML(r.type)}</p></div><div class="history-right"><span class="tag">${escapeHTML(r.time||'—')}</span>${stateNote}${canUndo?`<button type="button" class="mini-button" data-history-undo="${escapeHTML(r.taskId)}" data-history-date="${escapeHTML(d)}">Undo ${r.status==='done'?'Done':'Skip'}</button>`:''}</div></div>`;
  }).join(''):'<div class="empty">Is date ke liye abhi koi saved activity nahi. Done / Skip karne ke baad yahan record appear hoga.</div>';
}
function renderNotifications(){
  const unread=state.alerts.filter(a=>!a.read).length;
  $('notificationCount').textContent=unread;$('notificationCount').classList.toggle('hidden',!unread);
  $('notificationList').innerHTML=state.alerts.length?state.alerts.slice(0,150).map(a=>{
    const change=a.actionType==='subject-change'?findSubjectChange(a.changeId):null;
    const changedStatus=change?(state.tasks[change.record.id]?.status||change.record.status||'pending'):null;
    const canUndoChange=!!change&&(change.record.status||'pending')==='pending'&&!['done','skipped'].includes(changedStatus)&&!['disagreed','moved'].includes(a.resolved);
    const badgeText={
      'auto-applied':'Auto-applied','auto-rescheduled':'Auto-rescheduled','restored-to-timetable':'Restored to timetable',
      'reopened':'Reopened','done':'Done','skipped':'Skipped','backlog-open':'Backlog open',
      'rescheduled':'Rescheduled','moved-to-backlog':'Saved in backlog','completed':'Completed','agreed':'Agreed','disagreed':'Reverted','moved':'Date moved'
    }[a.resolved]|| (a.resolved?'Resolved':a.read?'':'New');
    const badge=a.resolved?`<span class="tag good">${escapeHTML(badgeText)}</span>`:a.read?'':'<span class="tag warn">New</span>';
    const moveControl=change?.record.returnSlotKey?'':`<button type="button" class="mini-button" data-alert-id="${escapeHTML(a.id)}" data-alert-action="move">Move replacement date</button>`;
    const changeActions=canUndoChange?`<div class="alert-actions"><button type="button" class="mini-button alert-disagree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="disagree">Undo change · restore original timetable</button>${moveControl}</div>`:'';
    const backlog= a.actionType==='backlog-created'&&a.backlogState==='open'&&a.metaTaskId&&state.backlog?.[a.metaTaskId]?.state==='open'?state.backlog[a.metaTaskId]:null;
    const backlogActions=backlog?`<div class="alert-actions"><button type="button" class="mini-button alert-disagree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="undo-skip">Undo Skip · restore timetable</button><button type="button" class="mini-button alert-agree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="reschedule-backlog">Next free slot</button><button type="button" class="mini-button" data-alert-id="${escapeHTML(a.id)}" data-alert-action="review-backlog">Open backlog</button></div>`:'';
    const activeMetaTask=a.metaTaskId?(allTasksForDate(a.date||today()).find(t=>t.id===a.metaTaskId&&t.status==='pending')||null):null;
    const review=a.metaTaskId&&!a.resolved&&a.actionType!=='backlog-created'&&activeMetaTask?`<div class="alert-actions"><button type="button" class="mini-button alert-agree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="task-done">Mark done</button><button type="button" class="mini-button alert-disagree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="task-skip">Skip / backlog</button></div>`:'';
    const chapterRecord=a.actionType==='chapter-completion'?state.chapterCompletions?.[a.chapterKey]:null;
    const chapterAction=chapterRecord&&!a.resolved?`<div class="alert-actions"><button type="button" class="mini-button alert-disagree" data-alert-id="${escapeHTML(a.id)}" data-alert-action="undo-chapter">Undo full chapter completion</button></div>`:'';
    return `<article class="alert-card"><div class="alert-item"><div class="alert-copy"><strong>${escapeHTML(a.title)}</strong><p>${escapeHTML(a.message)}${a.date?` · ${fmtDate(a.date)}`:''}</p><small>${new Date(a.createdAt||Date.now()).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</small></div>${badge}</div>${changeActions}${backlogActions}${review}${chapterAction}</article>`;
  }).join(''):'<div class="empty">No alerts.</div>';
}
function openDateInSchedule(d){$('scheduleDate').value=d;showView('schedule');renderSchedule();}
function handleActionClick(e){const b=e.target.closest('button');if(!b)return;if(b.closest('#mainNav'))return;
  if(b.dataset.subjectChange){const d=b.dataset.taskDate||today(),task=allTasksForDate(d).find(t=>t.id===b.dataset.taskId);if(task)showSubjectChangeModal(task);else toast('Ye timetable slot refresh nahi hua. Page reload karke dobara try karo.');return;}
  if(b.dataset.chapterComplete){const subject=b.dataset.chapterComplete,from=Number(b.dataset.chapterFrom),to=Number(b.dataset.chapterTo),label=b.dataset.chapterLabel||getChapterGroup(subject,from)[2];showModal('Confirm full chapter completion',`<p><strong>${escapeHTML(SUBJECTS[subject].name)} · ${escapeHTML(label)}</strong></p><p>All plan days ${from}–${to} completed mark honge. Study minutes / XP automatically add nahi honge.</p>`,[{label:'Cancel',onClick:closeModal},{label:'Confirm',primary:true,onClick:()=>markChapterComplete(subject,from,to,label,today())}]);return;}
  if(b.dataset.chapterUndo){undoChapterCompletion(b.dataset.chapterUndo);return;}
  if(b.dataset.historyUndo){const task=findTaskById(b.dataset.historyUndo,b.dataset.historyDate||today());if(task)changeTaskStatus(task,'reset');else toast('History task ab task store mein nahi mila.');return;}
  if(b.dataset.alertAction){handleAlertAction(b.dataset.alertId,b.dataset.alertAction);return;}
  if(b.dataset.view){showView(b.dataset.view);return;}if(b.dataset.go){showView(b.dataset.go);return;}if(b.dataset.goRoadmap){activeSubject=b.dataset.goRoadmap;showView('roadmap');return;}
  if(b.dataset.mode){const d=b.dataset.modeDate||today();setDayMode(d,b.dataset.mode);return;}
  if(b.dataset.taskAction){const id=b.dataset.taskId;const d=b.dataset.taskDate||id.slice(0,10);const t=findTaskById(id,d);if(t)changeTaskStatus(t,b.dataset.taskAction==='done'?'done':b.dataset.taskAction==='skip'?'skipped':'reset');return;}
  if(b.dataset.planAction){const subject=b.dataset.planSubject,day=Number(b.dataset.planDay),task=findPlanDayTask(subject,day);if(task)changeTaskStatus(task,b.dataset.planAction==='done'?'done':b.dataset.planAction==='skip'?'skipped':'reset');return;}
  if(b.dataset.calDate){selectedCalendarDate=b.dataset.calDate;renderCalendar();return;}if(b.dataset.openDate){openDateInSchedule(b.dataset.openDate);return;}
  if(b.dataset.subject){activeSubject=b.dataset.subject;renderRoadmap();return;}
  if(b.dataset.backlogReview){showView('backlog');return;}
  if(b.dataset.backlogId){backlogAction(b.dataset.backlogId,b.dataset.backlogAction);return;}
  if(b.dataset.rescheduledDone){const t=state.rescheduled[b.dataset.rescheduledDone];if(t)changeTaskStatus(t,'done');return;}if(b.dataset.rescheduledSkip){const t=state.rescheduled[b.dataset.rescheduledSkip];if(t)changeTaskStatus(t,'skipped');return;}
}
function bindStatic(){
  document.addEventListener('click',handleActionClick);
  $('mainNav').addEventListener('click',e=>{const button=e.target.closest('button[data-view]');if(!button)return;e.preventDefault();e.stopPropagation();showView(button.dataset.view);});
  $('pinUnlock').onclick=unlockPin;$('pinInput').addEventListener('keydown',e=>{if(e.key==='Enter')unlockPin();});
  $('modalClose').onclick=closeModal;$('modalOverlay').addEventListener('click',e=>{if(e.target===$('modalOverlay'))closeModal();});
  $('notificationsBtn').onclick=()=>{$('notificationsPanel').classList.toggle('hidden');renderNotifications();};
  $('markAlertsRead').onclick=async()=>{const before=structuredCloneSafe(state);state.alerts.forEach(a=>a.read=true);if(!await persistOrRollback(before,'Notification update save nahi hua. Previous state restore kiya.'))return;renderNotifications();};
  $('doneCurrentBtn').onclick=()=>{const t=allTasksForDate(today()).find(t=>currentlyActiveTask(t)&&!['done','skipped'].includes(t.status));if(t)changeTaskStatus(t,'done');};
  $('busyBlockBtn').onclick=()=>showBusyModal(today());$('scheduleAddBusy').onclick=()=>showBusyModal($('scheduleDate').value||today());$('busyTimerBtn').onclick=toggleBusyTimer;$('scheduleStartTimer').onclick=toggleBusyTimer;
  $('scheduleDate').onchange=renderSchedule;$('scheduleTodayBtn').onclick=()=>{$('scheduleDate').value=today();renderSchedule();};
  $('historyDate').onchange=renderHistory;$('historyTodayBtn').onclick=()=>{$('historyDate').value=today();renderHistory();};
  $('subjectTabs').addEventListener('click',e=>{const b=e.target.closest('[data-subject]');if(b){activeSubject=b.dataset.subject;renderRoadmap();}});
  $('prevMonth').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()-1);renderCalendar();};$('nextMonth').onclick=()=>{calendarCursor.setMonth(calendarCursor.getMonth()+1);renderCalendar();};
  $('saveSettingsBtn').onclick=async()=>{const v=$('startDate').value;if(!v){toast('Day 1 date set karo.');return;}const before=structuredCloneSafe(state);state.startDate=v;state.startDateManuallySet=true;state.startDateMigrated=false;logActivity('Plan start date updated',fmtDate(v));if(!await persistOrRollback(before,'Plan start date cloud mein save nahi hui. Previous date restore ki.'))return;renderAll();toast('Plan start date Firebase mein save ho gayi.');};
  $('retryFirebaseBtn').onclick=()=>connectFirebase();
  $('copyFirebaseUrlBtn').onclick=async()=>{const data=FIREBASE_CONFIG.databaseURL;try{await navigator.clipboard.writeText(data);toast('Realtime Database URL copied.');}catch{showModal('Realtime Database URL',`<div class="rule-box">${escapeHTML(data)}</div>`,[{label:'Close',primary:true,onClick:closeModal}]);}};
}
async function unlockPin(){const v=$('pinInput').value;if(v!=='1010'){$('pinError').textContent='Incorrect PIN. Try again.';$('pinInput').value='';$('pinInput').focus();return;}$('pinError').textContent='';$('pinGate').classList.add('hidden');$('app').classList.remove('hidden');$('scheduleDate').value=today();$('historyDate').value=today();$('startDate').value=state.startDate;cloudStatus('Connecting to Firebase…');await connectFirebase();if(!$('startDate').value)$('startDate').value=state.startDate;renderAll();}
function tickClock(){const d=new Date();$('clock').textContent=d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true});$('todayLabel').textContent=d.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});if(!$('app').classList.contains('hidden')){renderHero();renderBusyTimerButtons();}}
function init(){bindStatic();tickClock();setInterval(tickClock,1000);$('pinInput').focus();}
init();
