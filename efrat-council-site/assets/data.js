// Efrat Council analytical dataset
// Compiled from official meeting protocols: Dec 3, 2024 / Dec 23, 2024 / Jan 7, 2025 / Dec 2, 2025 / Jan 6, 2026 / Feb 3, 2026
// Data is descriptive and fact-based; framing is neutral.

const COUNCIL_DATA = {
  metadata: {
    council: { he: "מועצה מקומית אפרת", en: "Efrat Local Council" },
    meetings_analyzed: 37,
    date_range: { from: "2024-03-31", to: "2026-11-03" },
    last_updated: "2026-12-24",
    source: "Official meeting protocols (Hebrew)",
  },

  members: [
    {
      id: "dovi-shefler",
      council_from: "2024-01-01", council_to: null,
      he: "דובי שפלר",
      en: "Dovi Shefler",
      role: { he: "ראש המועצה", en: "Mayor / Head of Council" },
      list: { he: "יחד", en: "Yachad" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: true, may6: true, jun10: true, jul22: true, sep9: true, sep30: false, nov4: true, dec2: true, jan6: true, feb3: true, jun30: true, jul9: true, oct8: true, nov5: true, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: true, may12: true, jun9: true, mar10: true, mar4: true, sep3: true, may7: true, jul7: true, nov3: true , oct6: true, sep1: true },
      speaker_turns: { dec3: 130, dec23: 85, jan7: 214, feb4: 216, apr8: 113, may6: 86, jun10: 193, jul22: 67, sep9: 94, sep30: 0, nov4: 107, dec2: 205, jan6: 60, feb3: 106, jun30: 72, jul9: 139, oct8: 292, nov5: 295, jun3: 47, jun25app: 38, jun25arn: 48, jun25bud: 51, mar31: 12, apr15: 81, sep26: 6, jan6b: 89, apr14: 34, may12: 78, jun9: 45, mar10: 110, mar4: 208, sep3: 147, may7: 117, jul7: 135, nov3: 74 , oct6: 126, sep1: 207 },
      vote_alignment_with_mayor: 1.0,
      focus: { he: "כראש המועצה הוא מנהל את הישיבות, ולכן דבריו — כ-40,000 מילות דיון ב-34 ישיבות, יותר מפי ארבעה מכל חבר אחר — פרושים על כל נושא שעולה. הנושאים שבהם הוא מוביל בפועל ולא רק מנחה: תב\"רים ופרויקטים (כשישית מדבריו), אשראי וחוקי עזר, ומשא ומתן מול משרדי ממשלה — מורדות הזית, כביש הגישה לעיטם, בריכות שלמה והקו העירוני.", en: "As mayor he chairs the meetings, so his words (some 40,000 of discussion across 34 sittings, more than four times any other member) spread across every subject raised. The areas where he leads rather than merely presides: capital budgets and projects (about a sixth of his speech), credit and by-laws, and negotiation with government ministries: Mordot HaZayit, the Eitam access road, Solomon’s Pools and the town bus line." },
      note: { he: "ראש המועצה; השתתף בכל הישיבות.", en: "Mayor; attended every meeting." }
    },
    {
      id: "tzuri-dotan",
      council_from: "2024-01-01", council_to: null,
      he: "צורי דותן",
      en: "Tzuri Dotan",
      role: { he: "סגן ומ\"מ ראש המועצה", en: "Deputy Mayor" },
      list: { he: "אפרת שלי", en: "Efrat Sheli" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: false, may6: true, jun10: true, jul22: false, sep9: true, sep30: true, nov4: true, dec2: true, jan6: false, feb3: false, jun30: true, jul9: true, oct8: false, nov5: false, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: false, apr14: true, may12: true, jun9: false, mar10: true, mar4: false, sep3: true, may7: false, jul7: true, nov3: true , oct6: true, sep1: true },
      speaker_turns: { dec3: 72, dec23: 31, jan7: 142, feb4: 20, apr8: 0, may6: 50, jun10: 63, jul22: 0, sep9: 56, sep30: 129, nov4: 32, dec2: 16, jan6: 0, feb3: 0, jun30: 29, jul9: 98, oct8: 0, nov5: 0, jun3: 22, jun25app: 5, jun25arn: 10, jun25bud: 27, mar31: 2, apr15: 19, sep26: 4, jan6b: 0, apr14: 1, may12: 13, jun9: 0, mar10: 22, mar4: 0, sep3: 29, may7: 0, jul7: 102, nov3: 0 , oct6: 18, sep1: 65 },
      vote_alignment_with_mayor: 0.5,
      focus: { he: "חינוך הוא הנושא המובהק שלו: כרבע מדבריו, ופי שלושה מחלקו של הנושא בשיח המועצה. הוא עומד בראש ועדת החינוך ואמר במפורש שאינו מצרף אליה כל מי שמבקש. בולט גם ב\"אפרת בקליק\" ובסקירות מחלקות הרווחה והנוער. ניהל את ישיבת ספטמבר 2025 בהיעדר ראש המועצה, ונטה לעמדה הנועזת בשאלת ניהול מורדות הזית בידי המועצה — \"זה דורש קצת אומץ\".", en: "Education is his clear subject: about a quarter of his speech, three times the topic’s share of council discussion generally. He chairs the education committee and said plainly that he does not admit everyone who asks. He also features in the Efrat BeClick business platform and in the welfare and youth department reviews. He chaired the September 2025 meeting in the mayor’s absence, and took the bolder line on the council running Mordot HaZayit itself: \"that takes a bit of courage.\"" },
      note: { he: "סגן ראש המועצה. ניהל את ישיבת ספטמבר 30 (ראש המועצה נעדר) ועמד בראש הצבעת עדכון תקציב 2025 שבה הוא וחנני התייצבו בעד הקיצוץ. נעדר מישיבת התקציב ומישיבת פברואר. בדצמבר הצביע נגד עמדת ראש המועצה בהמלצת ועדת הביקורת.", en: "Deputy Mayor. Chaired the Sep 30 meeting (mayor absent) and led the 2025 budget-update vote in which he and Hanani voted for the cuts. Missed the budget meeting and the Feb 3 meeting. In Dec voted against the mayor's position on the audit-committee tax-offset recommendation." }
    },
    {
      id: "hanani-feigin",
      council_from: "2024-01-01", council_to: null,
      he: "חנני פייגין",
      en: "Hanani Feigin",
      role: { he: "חבר מועצה", en: "Council Member" },
      list: { he: "אפרת שלי", en: "Efrat Sheli" },
      attendance: { dec3: true, dec23: true, jan7: false, feb4: true, apr8: false, may6: true, jun10: true, jul22: true, sep9: true, sep30: true, nov4: true, dec2: true, jan6: false, feb3: true, jun30: true, jul9: true, oct8: true, nov5: true, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: true, may12: true, jun9: true, mar10: true, mar4: true, sep3: true, may7: true, jul7: true, nov3: true , oct6: true, sep1: true },
      speaker_turns: { dec3: 73, dec23: 52, jan7: 0, feb4: 169, apr8: 0, may6: 93, jun10: 81, jul22: 44, sep9: 55, sep30: 51, nov4: 58, dec2: 105, jan6: 0, feb3: 90, jun30: 11, jul9: 44, oct8: 171, nov5: 33, jun3: 28, jun25app: 1, jun25arn: 10, jun25bud: 28, mar31: 0, apr15: 28, sep26: 4, jan6b: 71, apr14: 10, may12: 39, jun9: 34, mar10: 59, mar4: 95, sep3: 63, may7: 0, jul7: 47, nov3: 17 , oct6: 70, sep1: 70 },
      vote_alignment_with_mayor: 1.0,
      focus: { he: "שני תפקידים מובחנים. האחד, ביטחון: הוא הנוכח הבולט ביותר בנושא השערים ומערכות האבטחה — כמעט פי שישה מחלקו הממוצע של הנושא — והוביל את הבאת מערכת ה-LPR לשערים. השני, בקרה על הפרוטוקול עצמו: הוא שולח הערות תיקון כמעט לכל ישיבה, עד שהיעדר הערות מצידו צוין כ\"אירוע נדיר\", והודה שהוא משתיל משפט חריג בדבריו כדי לבדוק אם הפרוטוקול מדויק. מעבר לכך — מים בתמר, פועלים פלסטינים, והתעקשות חוזרת על מצב הקרנות.", en: "Two distinct roles. The first is security: he is by far the most present voice on the gates and security systems, nearly six times the topic’s average share, and drove the introduction of the LPR plate-recognition system at the gates. The second is scrutiny of the protocol itself: he sends corrections to almost every meeting, to the point that a meeting without them was noted as \"a rare event,\" and he admitted to planting an unusual sentence in his own remarks to check whether the record is accurate. Beyond that: the Tamar water supply, Palestinian workers, and repeated insistence on the state of the council’s reserve funds." },
      note: { he: "חבר מועצה בקואליציה. הצביע באופן עקבי עם ראש המועצה בנושא ההמלצה למניעת קיזוזי חובות. נמנע באישור פרוטוקול ישיבת התקציב משום שלא נכח בה (היה במילואים).", en: "Coalition member. Voted with the mayor on the disputed audit recommendation. Abstained on the Jan 6 budget protocol approval because he attended that meeting late (was on reserve duty)." }
    },
    {
      id: "avi-hadida",
      council_from: "2024-01-01", council_to: null,
      he: "אבי חדידה",
      en: "Avi Hadida",
      role: { he: "חבר מועצה", en: "Council Member" },
      list: { he: "יותר לאפרת", en: "Yoter LeEfrat" },
      attendance: { dec3: false, dec23: true, jan7: false, feb4: true, apr8: false, may6: true, jun10: false, jul22: false, sep9: true, sep30: true, nov4: true, dec2: true, jan6: true, feb3: false, jun30: true, jul9: true, oct8: false, nov5: true, jun3: false, jun25app: false, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: false, may12: false, jun9: false, mar10: false, mar4: true, sep3: true, may7: true, jul7: true, nov3: false , oct6: false, sep1: true },
      speaker_turns: { dec3: 0, dec23: 42, jan7: 0, feb4: 57, apr8: 0, may6: 13, jun10: 0, jul22: 0, sep9: 22, sep30: 74, nov4: 50, dec2: 155, jan6: 45, feb3: 0, jun30: 52, jul9: 48, oct8: 0, nov5: 256, jun3: 0, jun25app: 0, jun25arn: 6, jun25bud: 17, mar31: 0, apr15: 67, sep26: 5, jan6b: 47, apr14: 0, may12: 0, jun9: 0, mar10: 0, mar4: 93, sep3: 48, may7: 73, jul7: 59, nov3: 0 , oct6: 0, sep1: 120 },
      vote_alignment_with_mayor: 0.0,
      focus: { he: "יו\"ר ועדת הביקורת, וזה ניכר: מחלוקות ביקורת תופסות אצלו פי שישה מחלקן בשיח המועצה. הנושא השני שלו הוא ארנונת חניון הקניון בזית — רבע מדבריו, והוא זה שביקש להעלות אותו לדיון בשלוש ישיבות נפרדות ב-2024. נוטה לעמדת מיעוט בשאלות תקציב: הצביע נגד תקציב 2025 ונגד עדכון התקציב, והתריע שניהול מורדות הזית בידי המועצה \"יכול להביא אותנו לחדלות פירעון\".", en: "Chair of the audit committee, and it shows: audit disputes take up six times the share they do in council discussion generally. His second subject is the arnona on the Zayit mall car park, a quarter of his speech, and he is the member who asked for it to be put on the agenda at three separate meetings in 2024. He tends to the minority position on budget questions: he voted against the 2025 budget and against the budget revision, and warned that the council running Mordot HaZayit itself \"could drive us into insolvency.\"" },
      note: { he: "יו\"ר ועדת ביקורת. ההתנגדות הברורה ביותר לראש המועצה: ההצבעה היחידה נגד תקציב 2026 (7:1). הציג את עצמו בפירוש כאופוזיציה, וטען שלא הוזמן לישיבת ההכנה לתקציב.", en: "Chair of audit committee. The single 'no' vote on the 2026 budget (7-1). Explicitly positioned himself as opposition, saying he was not invited to budget-preparation meetings (\"is this a coalition meeting?\")." }
    },
    {
      id: "dana-spiegel",
      council_from: "2024-09-03", council_to: null,
      he: "דנה שפיגל",
      en: "Dana Spiegel",
      role: { he: "חברת מועצה", en: "Council Member" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: true, may6: true, jun10: true, jul22: true, sep9: true, sep30: true, nov4: true, dec2: true, jan6: true, feb3: true, jun30: false, jul9: false, oct8: true, nov5: false, jun3: false, jun25app: false, jun25arn: false, jun25bud: false, mar31: false, apr15: false, sep26: true, jan6b: true, apr14: true, may12: true, jun9: false, mar10: true, mar4: true, sep3: true, may7: false, jul7: true, nov3: false , oct6: true, sep1: true },
      speaker_turns: { dec3: 3, dec23: 4, jan7: 43, feb4: 14, apr8: 16, may6: 3, jun10: 23, jul22: 7, sep9: 4, sep30: 8, nov4: 13, dec2: 6, jan6: 1, feb3: 32, jun30: 0, jul9: 0, oct8: 9, nov5: 0, jun3: 0, jun25app: 0, jun25arn: 0, jun25bud: 0, mar31: 0, apr15: 0, sep26: 1, jan6b: 1, apr14: 3, may12: 13, jun9: 0, mar10: 21, mar4: 5, sep3: 7, may7: 0, jul7: 29, nov3: 0 , oct6: 22, sep1: 6 },
      vote_alignment_with_mayor: 1.0,
      focus: { he: "מדברת מעט יחסית — כ-1,500 מילות דיון על פני 23 ישיבות, בממוצע כמה עשרות מילים לישיבה — ובעיקר בשאלות קצרות והערות ביניים ולא בנאומים. משום כך אין לה נושא מובהק אחד; התערבויותיה פזורות על פני חינוך, תב\"רים ונוהלי ועדות. כיהנה כיו\"ר ועדת שפ\"ע ממרץ 2025 עד תחילת 2026, אז העבירה את התפקיד למנחם שפיץ. נשאה את דבר התורה במרץ 2026, על קהילה שנבנית מהבדלים.", en: "She speaks relatively little (about 1,500 words of discussion across 23 meetings, a few dozen words per sitting on average) and mostly in short questions and interjections rather than set-piece remarks. There is therefore no single defining subject; her interventions are spread across education, capital budgets and committee procedure. She chaired the sanitation and environment committee from March 2025 until early 2026, when she handed it to Menachem Spitz. She gave the Torah teaching in March 2026, on a community built out of its differences." },
      note: { he: "הצטרפה למועצה בספטמבר 2024. הצביעה עם ראש המועצה בכל ההצבעות, כולל הצבעת ההמלצה המחלוקתית של ועדת הביקורת.", en: "Joined the council in September 2024. Voted with the mayor on every vote including the contested audit-committee recommendation." }
    },
    {
      id: "menachem-spitz",
      council_from: "2024-09-03", council_to: null,
      he: "מנחם שפיץ",
      en: "Menachem Spitz",
      role: { he: "חבר מועצה", en: "Council Member" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: false, apr8: true, may6: false, jun10: true, jul22: true, sep9: false, sep30: true, nov4: false, dec2: true, jan6: true, feb3: false, jun30: false, jul9: false, oct8: true, nov5: false, jun3: false, jun25app: false, jun25arn: false, jun25bud: false, mar31: false, apr15: false, sep26: true, jan6b: false, apr14: true, may12: true, jun9: true, mar10: false, mar4: true, sep3: true, may7: false, jul7: false, nov3: true , oct6: true, sep1: true },
      speaker_turns: { dec3: 2, dec23: 44, jan7: 73, feb4: 0, apr8: 11, may6: 0, jun10: 77, jul22: 19, sep9: 0, sep30: 26, nov4: 0, dec2: 69, jan6: 51, feb3: 0, jun30: 0, jul9: 0, oct8: 88, nov5: 0, jun3: 0, jun25app: 0, jun25arn: 0, jun25bud: 0, mar31: 0, apr15: 0, sep26: 1, jan6b: 0, apr14: 7, may12: 6, jun9: 31, mar10: 0, mar4: 61, sep3: 33, may7: 0, jul7: 0, nov3: 32 , oct6: 8, sep1: 45 },
      vote_alignment_with_mayor: 0.67,
      focus: { he: "הקול התקציבי של המליאה: תקציב וסבבי עדכון התקציב תופסים אצלו פי ארבעה ומעלה מחלקם הרגיל. דפוס חוזר — הוא עוצר דיונים כדי לדרוש תמונת עלויות מלאה לפני הצבעה (\"בוא נדבר על העלויות של הפרויקט\"), ומבקש דוחות קרנות מדורגים משנה לשנה. בולט גם בשירותים חברתיים. הקדנציה השישית שלו במועצה, רביעית ברציפות, ובשלוש הקודמות כיהן כסגן ראש המועצה.", en: "The plenum’s budget voice: the budget and budget-revision rounds take four times and more their usual share of his speech. A recurring pattern: he halts discussions to demand a full cost picture before a vote (\"let’s talk about the costs of the project\"), and asks for year-by-year reports on the council’s reserve funds. He is also prominent on social services. This is his sixth term on the council and fourth consecutive, and in the previous three he served as deputy mayor." },
      note: { he: "ביקש יחד עם אבי חדידה את הדיון על חוות עיטם. הצביע נגד עמדת ראש המועצה בנושא קיזוזי החובות, אך בעד תקציב 2026.", en: "Jointly with Avi Hadida requested the Eitam Farm discussion. Voted against the mayor's position on tax-offsets but supported the 2026 budget." }
    },
    {
      id: "avital-cohen",
      council_from: "2024-01-01", council_to: null,
      he: "אביטל כהן",
      en: "Avital Cohen",
      role: { he: "חברת מועצה", en: "Council Member" },
      list: { he: "אפרת בתנופה", en: "Efrat BaTnufa" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: true, may6: true, jun10: true, jul22: true, sep9: true, sep30: false, nov4: true, dec2: true, jan6: true, feb3: false, jun30: true, jul9: true, oct8: true, nov5: false, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: true, may12: false, jun9: true, mar10: false, mar4: true, sep3: true, may7: true, jul7: true, nov3: true , oct6: true, sep1: true },
      speaker_turns: { dec3: 96, dec23: 17, jan7: 84, feb4: 96, apr8: 57, may6: 45, jun10: 60, jul22: 10, sep9: 75, sep30: 0, nov4: 24, dec2: 52, jan6: 3, feb3: 0, jun30: 35, jul9: 54, oct8: 72, nov5: 0, jun3: 53, jun25app: 12, jun25arn: 15, jun25bud: 24, mar31: 2, apr15: 31, sep26: 2, jan6b: 30, apr14: 7, may12: 0, jun9: 26, mar10: 0, mar4: 82, sep3: 24, may7: 86, jul7: 81, nov3: 4 , oct6: 71, sep1: 92 },
      vote_alignment_with_mayor: 1.0,
      focus: { he: "שירותים חברתיים הם הנושא המובהק שלה, לצד תב\"רים וחינוך. הדפוס החוזר הוא דרישה למספרים ולקריטריונים לפני אישור: היא דרשה \"מספרי אמת\" לפני אישור מבנים יבילים, ביקשה יעדים מדידים לפני אישור משרת רכז התנדבות מלאה, והיא החברה שנוטה להצביע נגד או להימנע כשאלה חסרים — נגד תב\"ר רכב הקב\"ט מטעמים אקולוגיים, ונגד מימון קייטנת מדעים שהרישום אליה \"כל הקודם זוכה\".", en: "Social services are her clearest subject, alongside capital budgets and education. The recurring pattern is a demand for numbers and criteria before approval: she pressed for \"real numbers\" before approving portable classrooms, asked for measurable targets before approving a full-time volunteer coordinator post, and she is the member most likely to vote against or abstain when those are missing: against the security officer’s vehicle on ecological grounds, and against funding a science camp whose registration runs first-come-first-served." },
      note: { he: "חברת מועצה תומכת בקואליציה. הצביעה עם ראש המועצה בנושא הקיזוזים (\"אני עושה מה שחנני עושה\").", en: "Coalition member. Voted with the mayor on the audit-committee dispute (\"I'll do what Hanani does\")." }
    },
    {
      id: "ariella-perry",
      council_from: "2024-01-01", council_to: null,
      he: "אריאלה פרי",
      en: "Ariella Perry",
      role: { he: "חברת מועצה", en: "Council Member" },
      list: { he: "אפרת שלי", en: "Efrat Sheli" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: true, may6: false, jun10: true, jul22: true, sep9: true, sep30: true, nov4: true, dec2: true, jan6: true, feb3: true, jun30: true, jul9: true, oct8: true, nov5: true, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: true, may12: true, jun9: false, mar10: true, mar4: true, sep3: true, may7: true, jul7: true, nov3: true , oct6: false, sep1: true },
      speaker_turns: { dec3: 33, dec23: 3, jan7: 93, feb4: 54, apr8: 23, may6: 0, jun10: 36, jul22: 3, sep9: 9, sep30: 18, nov4: 10, dec2: 12, jan6: 4, feb3: 17, jun30: 11, jul9: 12, oct8: 40, nov5: 69, jun3: 5, jun25app: 0, jun25arn: 3, jun25bud: 1, mar31: 0, apr15: 12, sep26: 1, jan6b: 40, apr14: 2, may12: 32, jun9: 0, mar10: 12, mar4: 15, sep3: 15, may7: 5, jul7: 25, nov3: 10 , oct6: 0, sep1: 35 },
      vote_alignment_with_mayor: 0.67,
      focus: { he: "עובדת סוציאלית בהכשרתה עם תואר שני, וזה ניכר בשיח: סקירות מחלקת הרווחה תופסות אצלה כמעט פי תשעה מחלקן הרגיל, ולצידן מחלקת הנוער ובחירת רב לאפרת. הדפוס שלה הוא בקשת נתונים ופרסומם — ביקשה שנתוני שבוע ההוקרה למילואים יעלו לאתר המועצה אחרי שתושבים אמרו לה שלא ראו שנעשה דבר, וביקשה ממועצת הנוער לאסוף נתונים לפי שכונה ומגדר. הבחינה בדיון על רכז ההתנדבות בין \"דחוף\" ל\"חשוב\".", en: "A social worker by training with a master’s degree, and it shows in what she speaks about: welfare department reviews take up nearly nine times their usual share of her speech, alongside the youth department and the selection of a rabbi for Efrat. Her pattern is asking for data and for it to be published: she asked that the reservists’ appreciation week figures go on the council website after residents told her they had seen nothing happening in Efrat, and asked the youth council to collect data by neighbourhood and gender. In the volunteer-coordinator debate she drew the distinction between \"urgent\" and \"important.\"" },
      note: { he: "נוכחות גבוהה. הצביעה נגד עמדת ראש המועצה בהמלצת ועדת ביקורת, אך בעד תקציב 2026. העלתה את שאלת הנגישות בשפה האנגלית בנושא מדיניות הטעינה.", en: "High attendance. Voted against the mayor's position on the audit-committee recommendation, but supported the 2026 budget. Raised the accessibility-for-English-speakers concern during the EV-charging policy debate." }
    },
    {
      id: "yishai-fleisher",
      council_from: "2024-01-01", council_to: null,
      he: "ישי יעקב פליישר",
      en: "Yishai Fleisher",
      role: { he: "חבר מועצה", en: "Council Member" },
      list: { he: "אפרת בתנופה", en: "Efrat BaTnufa" },
      attendance: { dec3: false, dec23: true, jan7: true, feb4: true, apr8: true, may6: true, jun10: false, jul22: true, sep9: false, sep30: true, nov4: true, dec2: true, jan6: true, feb3: true, jun30: true, jul9: true, oct8: true, nov5: true, jun3: false, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: true, apr14: true, may12: true, jun9: true, mar10: true, mar4: true, sep3: true, may7: true, jul7: true, nov3: true , oct6: false, sep1: true },
      speaker_turns: { dec3: 0, dec23: 1, jan7: 22, feb4: 9, apr8: 16, may6: 14, jun10: 0, jul22: 13, sep9: 0, sep30: 4, nov4: 11, dec2: 21, jan6: 5, feb3: 18, jun30: 3, jul9: 7, oct8: 47, nov5: 30, jun3: 0, jun25app: 2, jun25arn: 3, jun25bud: 6, mar31: 0, apr15: 1, sep26: 2, jan6b: 3, apr14: 5, may12: 43, jun9: 8, mar10: 27, mar4: 17, sep3: 15, may7: 13, jul7: 0, nov3: 10 , oct6: 0, sep1: 27 },
      vote_alignment_with_mayor: 0.67,
      focus: { he: "הנושאים הדתיים והקהילתיים הם שלו: בחירת רב לאפרת היא שליש מדבריו — פי ארבעה מחלקה הרגיל — ולצידה הקצאות קרקע לבתי כנסת ושירותים חברתיים. הוא מנהל בפועל את ועדת הקליטה והעלייה, וסקר בה את הקושי הגובר בלימוד עברית לדוברי אנגלית. נושא לעיתים קרובות את דבר התורה, ודבריו נוטים לקשר בין אפרת להתיישבות ביהודה בכלל. ביקש לרדת מוועדת הביטחון בנימוק של חוסר זמן.", en: "The religious and communal subjects are his: the selection of a rabbi for Efrat is a third of his speech, four times its usual share, alongside land allocations for synagogues and social services. He effectively runs the aliyah and absorption committee, and reviewed in it the growing difficulty English speakers have learning Hebrew. He frequently gives the Torah teaching, and his remarks tend to connect Efrat to settlement in Judea more broadly. He asked to step down from the security committee, citing lack of time." },
      note: { he: "הצביע נגד עמדת ראש המועצה בקיזוזים אך בעד תקציב 2026.", en: "Voted against the mayor's position on tax-offsets but supported the 2026 budget." }
    },
    {
      id: "shlomo-bentzvi",
      council_from: "2024-01-01", council_to: null,
      he: "שלמה בן צבי",
      en: "Shlomo Ben Tzvi",
      role: { he: "חבר מועצה", en: "Council Member" },
      list: { he: "אפרת סיטי", en: "Efrat City" },
      attendance: { dec3: false, dec23: true, jan7: false, feb4: false, apr8: true, may6: true, jun10: true, jul22: false, sep9: false, sep30: true, nov4: true, dec2: true, jan6: false, feb3: true, jun30: true, jul9: true, oct8: true, nov5: true, jun3: false, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: true, jan6b: false, apr14: false, may12: false, jun9: true, mar10: false, mar4: true, sep3: true, may7: true, jul7: false, nov3: true , oct6: true, sep1: false },
      speaker_turns: { dec3: 0, dec23: 41, jan7: 0, feb4: 0, apr8: 0, may6: 1, jun10: 24, jul22: 0, sep9: 0, sep30: 19, nov4: 7, dec2: 22, jan6: 0, feb3: 17, jun30: 11, jul9: 15, oct8: 154, nov5: 42, jun3: 0, jun25app: 4, jun25arn: 36, jun25bud: 6, mar31: 0, apr15: 15, sep26: 1, jan6b: 0, apr14: 0, may12: 0, jun9: 0, mar10: 0, mar4: 28, sep3: 6, may7: 36, jul7: 0, nov3: 0 , oct6: 5, sep1: 0 },
      vote_alignment_with_mayor: 0.5,
      focus: { he: "מדבר מעט, וכמעט תמיד על כסף. סבבי עדכון התקציב תופסים אצלו פי שבעה מחלקם הרגיל וארנונת חניון הקניון למעלה משליש מדבריו — שניהם נושאים שבהם הוא נוטה לעמדת מיעוט. הצביע נגד תקציב 2025 ונגד עדכון התקציב ב-2025, ושאל את המבקרת החדשה בישירות מה לוח הזמנים שהציבה לעצמה. ביקש ב-2024 דיון מוקדם על מדיניות הארנונה לשנים 2026–2029, שנים לפני המועד.", en: "He speaks little, and almost always about money. The budget-revision rounds take seven times their usual share of his speech and the mall car park arnona more than a third of it, both subjects on which he tends to the minority position. He voted against the 2025 budget and against the 2025 budget revision, and asked the incoming auditor directly what timetable she had set herself. In 2024 he asked for an early discussion of arnona policy for 2026–2029, years before it was due." },
      note: { he: "החסיר את ישיבת התקציב. בחר במכוון \"לא משתתף\" באישור פרוטוקול ישיבת התקציב (לאחר שיונתן מרקוס הסביר את ההבדל בין \"נמנע\" ל\"לא משתתף\"). נמנע במדיניות הטעינה.", en: "Missed budget meeting. Deliberately chose \"not participating\" rather than \"abstain\" on approving the budget protocol (after the staff explained the procedural difference). Abstained on the EV-charging policy." }
    },
    {
      id: "talia-marcus",
      council_from: "2024-09-03", council_to: null,
      he: "טליה מרכוס",
      en: "Talia Marcus",
      role: { he: "חברת מועצה", en: "Council Member" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      attendance: { dec3: true, dec23: true, jan7: true, feb4: true, apr8: true, may6: true, jun10: true, jul22: true, sep9: true, sep30: true, nov4: false, dec2: true, jan6: true, feb3: true, jun30: false, jul9: false, oct8: true, nov5: true, jun3: false, jun25app: false, jun25arn: false, jun25bud: false, mar31: false, apr15: false, sep26: true, jan6b: true, apr14: true, may12: false, jun9: true, mar10: true, mar4: true, sep3: true, may7: false, jul7: true, nov3: true , oct6: true, sep1: false },
      speaker_turns: { dec3: 66, dec23: 6, jan7: 42, feb4: 55, apr8: 28, may6: 40, jun10: 35, jul22: 4, sep9: 32, sep30: 25, nov4: 0, dec2: 8, jan6: 10, feb3: 20, jun30: 0, jul9: 0, oct8: 41, nov5: 39, jun3: 0, jun25app: 0, jun25arn: 0, jun25bud: 0, mar31: 0, apr15: 0, sep26: 1, jan6b: 9, apr14: 0, may12: 0, jun9: 38, mar10: 25, mar4: 28, sep3: 3, may7: 0, jul7: 30, nov3: 5 , oct6: 14, sep1: 0 },
      vote_alignment_with_mayor: 0.67,
      focus: { he: "הנושאים החברתיים הם שלה במובהק: סולידריות חברתית תופסת אצלה כמעט פי עשרה מחלקה הרגיל, ושירותים חברתיים פי חמישה. היא יו\"ר ועדת הנוער, ובדצמבר 2024 הביאה למליאה נושא שבנתה מאפס — האם למועצה יש תפקיד או מחויבות לעסוק בנושאים חברתיים בוערים בישראל. מקריאה בקביעות את התפילה לשלום החטופים, ובדרך כלל מוסיפה הערה משלה — \"בתפילה שלא נגיד את זה שוב בישיבה הבאה\". חברת המועצה הראשונה באפרת שנולדה באפרת.", en: "The social subjects are distinctly hers: social solidarity takes nearly ten times its usual share of her speech, and social services five times. She chairs the youth committee, and in December 2024 brought the plenum a subject she had built from scratch: whether the council has any role or obligation to engage with pressing social issues in Israel. She regularly reads the prayer for the hostages, usually adding a remark of her own: \"praying we won’t have to say this again at the next meeting.\" She is the first Efrat council member born in Efrat." },
      note: { he: "החסירה את ישיבת התקציב המקורית אך נכחה באישור הפרוטוקול. הובילה את התפילה במליאה. הצביעה נגד עמדת ראש המועצה בקיזוזים אך בעד תקציב 2026.", en: "Missed the original budget meeting but was present at protocol approval. Led the opening prayer in Dec. Voted against the mayor's position on the audit dispute but supported the 2026 budget." }
    },
    {
      id: "oded-ravivi",
      council_from: "2024-01-01", council_to: "2024-09-01",
      he: "עודד רביבי",
      en: "Oded Ravivi",
      role: { he: "חבר מועצה (לשעבר)", en: "Council Member (former)" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      former: true,
      attendance: { dec3: false, dec23: false, jan7: false, feb4: false, apr8: false, may6: false, jun10: false, jul22: false, sep9: false, sep30: false, nov4: false, dec2: false, jan6: false, feb3: false, jun30: true, jul9: true, oct8: false, nov5: false, jun3: true, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: false, jan6b: false, apr14: false, may12: false, jun9: false, mar10: false, mar4: false, sep3: false, may7: true, jul7: false, nov3: false , oct6: false, sep1: false },
      speaker_turns: { dec3: 0, dec23: 0, jan7: 0, feb4: 0, apr8: 0, may6: 0, jun10: 0, jul22: 0, sep9: 0, sep30: 0, nov4: 0, dec2: 0, jan6: 0, feb3: 0, jun30: 60, jul9: 35, oct8: 0, nov5: 0, jun3: 40, jun25app: 24, jun25arn: 35, jun25bud: 57, mar31: 6, apr15: 50, sep26: 0, jan6b: 0, apr14: 0, may12: 0, jun9: 0, mar10: 0, mar4: 0, sep3: 0, may7: 36, jul7: 0, nov3: 0 , oct6: 0, sep1: 0 },
      vote_alignment_with_mayor: 0.86,
      focus: { he: "ראש המועצה הקודם, שכיהן כחבר מליאה בתשע ישיבות בלבד בתחילת הקדנציה — תקופת החפיפה. דבריו מרוכזים כמעט כולם בשני נושאים שהיו פתוחים מהקדנציה הקודמת: ארנונת חניון הקניון בזית וסוגיות שנותרו מהבחירות. בישיבה הראשונה של המועצה החדשה העיר שהישיבות צריכות להתחיל בזמן ולא באיחור של 45 דקות, ואיחל לממשיכים שיהיו פעילים בוועדות יותר מבקדנציה הקודמת.", en: "The previous mayor, who sat as a plenum member for only nine meetings at the start of the term, the handover period. His speech is concentrated almost entirely on two matters left open from the previous term: the arnona on the Zayit mall car park and post-election issues. At the new council’s first sitting he remarked that meetings should start on time rather than 45 minutes late, and wished those continuing a term in which they would be more active on committees than in the last one." },
      note: { he: "כיהן במועצה בשנת 2024 (מופיע בפרוטוקולים שלפני דצמבר 2024) — ראש המועצה לשעבר של אפרת. בישיבת 30.6.2024 היה ההצבעה היחידה נגד צו הארנונה החדש לחניון הקניון.", en: "Served on the council in 2024 (appears in the pre-December 2024 protocols), a former mayor of Efrat. At the June 30, 2024 meeting he cast the only 'no' vote against the new mall-parking tax order." }
    },
    {
      id: "orit-samuels",
      council_from: "2024-01-01", council_to: "2024-09-01",
      he: "אורית סמואלס",
      en: "Orit Samuels",
      role: { he: "חברת מועצה (לשעבר)", en: "Council Member (former)" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      former: true,
      attendance: { dec3: false, dec23: false, jan7: false, feb4: false, apr8: false, may6: false, jun10: false, jul22: false, sep9: false, sep30: false, nov4: false, dec2: false, jan6: false, feb3: false, jun30: false, jul9: false, oct8: false, nov5: false, jun3: true, jun25app: false, jun25arn: false, jun25bud: false, mar31: false, apr15: false, sep26: false, jan6b: false, apr14: false, may12: false, jun9: false, mar10: false, mar4: false, sep3: false, may7: true, jul7: false, nov3: false , oct6: false, sep1: false },
      speaker_turns: { dec3: 0, dec23: 0, jan7: 0, feb4: 0, apr8: 0, may6: 0, jun10: 0, jul22: 0, sep9: 0, sep30: 0, nov4: 0, dec2: 0, jan6: 0, feb3: 0, jun30: 0, jul9: 0, oct8: 0, nov5: 0, jun3: 0, jun25app: 0, jun25arn: 0, jun25bud: 0, mar31: 0, apr15: 0, sep26: 0, jan6b: 0, apr14: 0, may12: 0, jun9: 0, mar10: 0, mar4: 0, sep3: 0, may7: 0, jul7: 0, nov3: 0 , oct6: 0, sep1: 0 },
      vote_alignment_with_mayor: null,
      focus: { he: "כיהנה בשתי ישיבות בלבד בתחילת הקדנציה ולא נרשמו לה דברים בפרוטוקולים. הודיעה על התפטרותה ביולי 2024, ומכתבה התגלה רק לאחר שהישיבה ננעלה — ההתפטרות נכנסה לתוקף 48 שעות לאחר מכן.", en: "She sat at only two meetings at the start of the term and no speech of hers is recorded in the protocols. She gave notice of her resignation in July 2024, and her letter was found only after the meeting had closed; the resignation took effect 48 hours later." },
      note: { he: "חברת מועצה בשנת 2024. נעדרה משתי הישיבות שתועדו בתקופת כהונתה (30.6 ו-9.7.2024).", en: "Council member in 2024. Was absent from both recorded meetings during her tenure (June 30 and July 9, 2024)." }
    },
    {
      id: "tamar-amar",
      council_from: "2024-01-01", council_to: "2024-09-01",
      he: "תמר עמר",
      en: "Tamar Amar",
      role: { he: "חברת מועצה (לשעבר)", en: "Council Member (former)" },
      list: { he: "אפרת מתחדשת", en: "Efrat Mitchadeshet" },
      former: true,
      attendance: { dec3: false, dec23: false, jan7: false, feb4: false, apr8: false, may6: false, jun10: false, jul22: false, sep9: false, sep30: false, nov4: false, dec2: false, jan6: false, feb3: false, jun30: false, jul9: true, oct8: false, nov5: false, jun3: false, jun25app: true, jun25arn: true, jun25bud: true, mar31: true, apr15: true, sep26: false, jan6b: false, apr14: false, may12: false, jun9: false, mar10: false, mar4: false, sep3: false, may7: false, jul7: false, nov3: false , oct6: false, sep1: false },
      speaker_turns: { dec3: 0, dec23: 0, jan7: 0, feb4: 0, apr8: 0, may6: 0, jun10: 0, jul22: 0, sep9: 0, sep30: 0, nov4: 0, dec2: 0, jan6: 0, feb3: 0, jun30: 0, jul9: 21, oct8: 0, nov5: 0, jun3: 0, jun25app: 0, jun25arn: 2, jun25bud: 8, mar31: 0, apr15: 0, sep26: 0, jan6b: 0, apr14: 0, may12: 0, jun9: 0, mar10: 0, mar4: 0, sep3: 0, may7: 0, jul7: 0, nov3: 0 , oct6: 0, sep1: 0 },
      vote_alignment_with_mayor: 1.0,
      focus: { he: "כיהנה בשש ישיבות בלבד בתחילת הקדנציה ובקושי נרשמו לה דברים — כ-100 מילות דיון בסך הכול, רובן סביב סוגיות שנותרו פתוחות מהבחירות. נכחה בהצבעות המינויים של יוני 2024 ונמנעה בכמה מהן.", en: "She served at only six meetings at the start of the term and barely any speech is recorded for her, some 100 words of discussion in total, most of it around matters left open from the elections. She was present for the June 2024 appointment votes and abstained on several of them." },
      note: { he: "חברת מועצה בשנת 2024. נכחה בישיבת 9.7.2024 והצביעה עם הרוב.", en: "Council member in 2024. Attended the July 9, 2024 meeting and voted with the majority." }
    }
  ],

  meetings: [
    {
      id: "dec3",
      date: "2024-12-03",
      hebrew_date: "ב' בכסלו תשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Avi Hadida", "Yishai Fleisher", "Shlomo Ben Tzvi"],
      total_speaker_turns: 210,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ראש המועצה על פרשת ויצא וחלום הסולם: \"והנה סולם מוצב ארצה וראשו מגיע השמימה\". הוא שאל שאלה תחבירית — מדוע נכתב \"השמימה\" ולא \"לשמים\" — והציע שהכיוון, השאיפה כלפי מעלה, הוא הסמל; אך מיד לאחר החלום מפנה הקדוש ברוך הוא את יעקב חזרה אל הארץ ואל המעשה.", en: "The mayor on Parashat Vayetze and the dream of the ladder: \"and behold a ladder set up on the earth, and its top reaching toward heaven.\" He raised a grammatical question, why \"toward heaven\" rather than \"to heaven\", and suggested that the direction, the aspiration upward, is the symbol; yet immediately after the dream God turns Jacob back to the land and to action." } },
        { num: 2, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "טליה דיטשר מרכוס הקריאה את התפילה לשלום השבויים והחטופים.", en: "Talia Ditcher Marcus read the prayer for the captives and the hostages." } },
        { num: 3, he: "הצגת אגף הנוער והצעירים — אברהם פולק", en: "Youth and young-adults department: Avraham Polak",
          details: { he: "אברהם פולק, מנהל מטות הנוער והצעירים, פתח בשאלה לחברי המליאה על הדילמה החינוכית של זוג צעיר עם ילד ראשון, וניהל את הסקירה כדיון פתוח ולא כמצגת חד-כיוונית — לדבריו היתרון של זוג צעיר הוא ש\"הם לא מקובעים\". הסקירה כיסתה את פעילות מטה הנוער ומטה הצעירים ואת התוכניות לשנת 2025. ללא הצבעה.", en: "Avraham Polak, who heads both the youth and the young-adults units, opened by asking plenum members about the educational dilemma facing a young couple with their first child, and ran the review as an open discussion rather than a one-way presentation, the advantage of a young couple, he said, being that \"they are not set in their ways.\" The review covered the work of both units and their plans for 2025. No vote." } },
        { num: 4, he: "מינוי יו\"רים וחברי ועדות", en: "Appointing committee chairs and members",
          details: { he: "אושר פה אחד מינוי יושבי ראש וחברי הוועדות. הרכב ועדת ההנהלה אושר ברוב קולות — אביטל כהן הצביעה נגד.", en: "The appointment of committee chairs and members was approved unanimously. The composition of the executive committee passed by majority; Avital Cohen voted against." } },
        { num: 5, he: "הצבעה על מינוי חברי המועצה הדתית", en: "Vote on religious council members",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 6, he: "הצבעה על חברי ועדת החינוך", en: "Vote on education committee members",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 7, he: "אישור פרוטוקול ישיבת המליאה 15.4.2024", en: "Approval of the 15/04/24 plenum protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 8, he: "אישור פרוטוקול ישיבת המליאה 5.11.2024", en: "Approval of the 05/11/24 plenum protocol",
          details: { he: "אושר ברוב קולות; חנני פייגין, צורי דותן ואביטל כהן הצביעו נגד.", en: "Approved by majority; Hanani Feigin, Tzuri Dotan and Avital Cohen voted against." } },
        { num: 9, he: "הארכת תוקף חוקי עזר אגרת והיטל ביוב עד 30.6.2025", en: "Extending the sewage fee and levy by-laws to 30/06/2025",
          details: { he: "אושרה פה אחד הארכה זמנית של חוקי העזר עד 30 ביוני 2025.", en: "A temporary extension of the by-laws to 30 June 2025 was approved unanimously." } },
        { num: 10, he: "החלפת מורשה חתימה — חטיבה צעירה", en: "Change of signatory: the junior division school",
          details: { he: "יהודית גבל מחליפה את שרה שוקרון כמורשית חתימה בבית הספר. אושר פה אחד.", en: "Yehudit Gabel replaces Sara Shukrun as a signatory at the school. Approved unanimously." } },
        { num: 11, he: "תב\"רים", en: "Capital budgets",
          details: { he: "אושרו פה אחד שני תב\"רים: 909 — שיקום חמ\"לי צח\"ש אפרת, ו-910 — פיתוח יחידות צעירים.", en: "Two capital budgets were approved unanimously: 909: rehabilitating Efrat’s emergency operations rooms, and 910: developing young-adult housing units." } },
        { num: 12, he: "אישור נתן ירון כחבר ועדת התנועה", en: "Approving Natan Yaron to the traffic committee",
          details: { he: "אושר ברוב קולות; צורי דותן הצביע נגד.", en: "Approved by majority; Tzuri Dotan voted against." } },
        { num: 13, he: "עדכוני ראש מועצה", en: "Mayor’s updates",
          details: { he: "עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine updates." } },
        { num: 14, he: "נושאים חברתיים בחברה הישראלית — טליה מרכוס ורננה פרל חסדאי", en: "Social issues in Israeli society: Talia Marcus and Renana Perl Chasdai",
          details: { he: "טליה מרכוס הציגה נושא שבנתה \"ממש מאפס\" יחד עם רננה פרל חסדאי, שנעדרה בשל מחלה, בסיוע נילי רשלבך. השאלה שהעמידה במרכז: האם למועצה יש תפקיד או מחויבות לעסוק בנושאים חברתיים בוערים בישראל — ולא רק בהקשר המלחמה. צורי דותן השיב שההגדרה של \"חברתי\" תלויה מאוד בתקופה, ושיש נושאים שלמועצה דווקא טוב שלא להתערב בהם. דיון, ללא הצבעה פורמלית.", en: "Talia Marcus presented a subject she had built \"entirely from scratch\" with Renana Perl Chasdai, who was absent through illness, with help from Nili Reshelbach. The question she put at its centre: does the council have a role or an obligation to engage with pressing social issues in Israel, and not only in the context of the war. Tzuri Dotan replied that what counts as \"social\" depends very much on the period, and that there are subjects the council is better off not entering. A discussion, with no formal vote." } }
      ]
    },
    {
      id: "dec23",
      date: "2024-12-23",
      hebrew_date: "כ\"ב בכסלו תשפ\"ה",
      title: { he: "ישיבה שלא מן המניין", en: "Extraordinary Council Meeting" },
      attendance_count: 11,
      absent: [],
      total_speaker_turns: 134,
      agenda: [
        { num: 1, he: "אישור תקציב 2025", en: "Budget 2025 approval",
          details: { he: "ישיבה שלא מן המניין שכונסה לאישור תקציב 2025 בלבד, ובה נכחו כל 11 חברי המועצה. התקציב אושר על מסגרת של ₪138.66 מיליון ותקן של 233.45 משרות. ההצבעה נחלקה: 8 בעד, 2 נגד — אבי חדידה ושלמה בן צבי — וישי פליישר, שהשתתף בזום, לא השתתף בהצבעה.", en: "An extraordinary meeting convened solely to approve the 2025 budget, attended by all 11 council members. The budget was approved at a framework of ₪138.66M and a staffing establishment of 233.45 posts. The vote was split: 8 in favour, 2 against (Avi Hadida and Shlomo Ben Tzvi), while Yishai Fleisher, taking part over Zoom, did not vote." } }
      ]
    },
    {
      id: "jan7",
      date: "2025-01-07",
      hebrew_date: "ז' בטבת תשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Hanani Feigin", "Avi Hadida", "Shlomo Ben Tzvi"],
      total_speaker_turns: 220,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "צורי דותן על פרשת ויגש. הוא פתח בכך ש\"לפעמים מבאס שאנחנו יודעים את הסוף של הסיפור\" — הפרשה הקודמת נעצרת בשיא המתח, כשהגביע נמצא בשקו של בנימין והוא נעצר, ורק עכשיו מגיע ההמשך.", en: "Tzuri Dotan on Parashat Vayigash. He opened by remarking that \"sometimes it is a shame we know how the story ends\": the previous portion breaks off at the height of the tension, with the goblet found in Benjamin’s sack and Benjamin seized, and only now does the continuation arrive." } },
        { num: 2, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "הוקראה התפילה לשלום הפצועים, השבויים והחטופים. הישיבה נפתחה בברכה לישי פליישר, ששב למליאה \"במתכונת מצומצמת\" לאחר תקופת היעדרות.", en: "The prayer for the wounded, the captives and the hostages was read. The meeting opened with a welcome back to Yishai Fleisher, returning to the plenum \"in a reduced format\" after a period of absence." } },
        { num: 3, he: "סקירת האגף לשירותים חברתיים — יהודית אפללו", en: "Social services department review: Yehudit Aflalo",
          details: { he: "יהודית אפללו, שצמחה בתוך האגף — תחילה ראש צוות ואחר כך סגנית — הציגה את עבודת האגף לשירותים חברתיים בישיבתה הראשונה כמנהלת. באגף 42 עובדים, מתוכם 33 עובדים סוציאליים, וכמעט כולם בחלקיות משרה. השירות הפסיכולוגי החינוכי (שפ\"ח) אינו שייך לאגף אלא לחינוך. נכון לסוף השנה הלועזית מנהל האגף 619 תיקי פונים, והקבוצה הגדולה ביותר היא בתחום המוגבלויות והצרכים המיוחדים; תחומים נוספים הם עלייה וקליטה וקשיים כלכליים. ללא הצבעה.", en: "Yehudit Aflalo, who rose through the department (first team leader, then deputy), presented the work of the social services department at her first meeting as its director. The department has 42 staff, 33 of them social workers, and almost all are part time. The educational psychology service does not belong to the department but to education. As of the end of the calendar year it manages 619 open case files, the largest group being disability and special needs; other areas are immigration and absorption, and financial hardship. No vote." } },
        { num: 4, he: "אישור פרוטוקול ישיבת מליאה 3.12", en: "Approval of the 3 December plenum protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 5, he: "מינוי יו\"רים לוועדות", en: "Appointing committee chairs",
          details: { he: "מונו יושבי ראש לוועדות המועצה. בנוסף אושרה פה אחד דחיית ישיבת המועצה של אפריל מ-1.4 ל-8.4.", en: "Chairs were appointed to the council’s committees. In addition, moving the April council meeting from 1 to 8 April was approved unanimously." } },
        { num: 6, he: "מינוי חברים לוועדת כספים ולוועדת מכרזים", en: "Members for the finance and tenders committees",
          details: { he: "אושר פה אחד מינוי חברים לוועדת הכספים, וכן צירופה של דנה שפיגל לוועדת המכרזים.", en: "The appointment of members to the finance committee was approved unanimously, as was the addition of Dana Spiegel to the tenders committee." } },
        { num: 7, he: "מינוי חברי מועצה דתית", en: "Appointing religious council members",
          details: { he: "הובא למליאה מינוי חברי המועצה הדתית.", en: "The appointment of religious council members was brought to the plenum." } },
        { num: 8, he: "הארכת כהונת מנהל אגף החינוך עד אוגוסט 2025", en: "Extending the education department head to August 2025",
          details: { he: "אושרה ברוב קולות המשך העסקתו של מנהל אגף החינוך עד אוגוסט 2025; אביטל כהן הצביעה נגד.", en: "Continuing the employment of the education department head until August 2025 was approved by majority; Avital Cohen voted against." } },
        { num: 9, he: "סקירה: חופש הדיבור של חברי מועצה — עקיבא סילבצקי", en: "Briefing: council members’ freedom of speech: Akiva Silvetzky",
          details: { he: "היועץ המשפטי עקיבא סילבצקי נשא סקירה על גבולות הביטוי של נבחרי ציבור — \"איפה צריכות להידלק הנורות\" — בדגש על דיני לשון הרע בלבד ולא על דיני שמיים. הוא תיאר את האיזון שחוק איסור לשון הרע נועד לקיים: מצד אחד זכותו של אדם לשמו הטוב, שאותה אפשר לפגוע אפילו באמירת אמת; ומצד שני חופש הביטוי. לכך מתווסף משקל נוסף — חברי מועצה הם נבחרי ציבור האמורים למלא את תפקידם ללא מורא, להביע ביקורת ולבדוק דברים, והשקיפות היא אינטרס שיש להגן עליו. ההמלצה המעשית: לשמור על פרופורציה ולהפנות את הדברים לכתובת הנכונה — מי שמבחין במחדל בהתנהגות עובד ופונה למבקר המועצה יהיה מוגן גם אם יתברר בדיעבד שהתלונה לא הייתה מדויקת, משום שפעל במסגרת תפקידו.", en: "Legal adviser Akiva Silvetzky gave a briefing on the limits of elected members’ speech, \"where the warning lights should come on\", confined to defamation law and not, as he put it, to the heavenly court. He described the balance the defamation law is meant to hold: on one side a person’s right to their good name, which can be injured even by a true statement; on the other, freedom of expression. To these is added a further weight: council members are elected representatives who are meant to carry out their role without fear, to voice criticism and to check things, and transparency is an interest deserving protection. His practical advice: keep a sense of proportion and direct matters to the right address: someone who notices a failing in an employee’s conduct and takes it to the council auditor will be protected even if the complaint later proves inaccurate, because they acted within their role." } },
        { num: 10, he: "תב\"רים", en: "Capital budgets",
          details: { he: "אושרו פה אחד שבעה תב\"רים: 911 — תוכנית המראה ארגונית, ₪250 אלף ממשרד הפנים; 912 — מצלמות ביטחון חיצוניות, ₪150 אלף ממשרד הביטחון; 913 ו-914 — מצלמות חיצוניות נוספות, לפי אותו עיקרון; 915 — מערכת מצלמות למורדות התאנה; 916 — הכיכר בכניסה לאפרת, שדרוג וייפוי עם אלמנט מים, ₪400 אלף ממשרד הפנים ו-₪64 אלף מהמועצה; ו-917 — שיפור המוכנות לחירום, ₪71 אלף ממשרד הפנים. בדיון על המצלמות התריעה אביטל כהן על פגיעה בפרטיות — \"לא ייתכן שאנחנו ממלאים את עצמנו במצלמות\" — והצביעה בעד לאחר שהובהר שמדובר במצלמות חוץ. לגבי הכיכר שאלה אריאלה פרי אם תהיה גבוהה מדי ותסתיר לנהגים, כמו כיכרות אחרות באפרת. ישי פליישר עזב את הישיבה לפני ההצבעות.", en: "Seven capital budgets were approved unanimously: 911: an organisational growth programme, ₪250K from the Interior Ministry; 912: external security cameras, ₪150K from the Defence Ministry; 913 and 914: further external cameras on the same principle; 915: a camera system for Mordot HaTe’ena; 916: the roundabout at the entrance to Efrat, upgraded and beautified with a water feature, ₪400K from the Interior Ministry and ₪64K from the council; and 917: improving emergency readiness, ₪71K from the Interior Ministry. In the discussion on cameras Avital Cohen warned about privacy, \"it cannot be that we are filling ourselves with cameras\", and voted in favour once it was clarified that these are external cameras. On the roundabout, Ariella Perry asked whether it would be too tall for drivers to see past, like others in Efrat. Yishai Fleisher left the meeting before the votes." } },
        { num: 11, he: "עדכוני ראש המועצה", en: "Mayor’s updates",
          details: { he: "עדכונים שוטפים, ובהם דחיית מועד ישיבת אפריל.", en: "Routine updates, including the rescheduling of the April meeting." } }
      ]
    },
    {
      id: "feb4",
      date: "2025-02-04",
      hebrew_date: "ו' בשבט תשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Shlomo Ben Tzvi", "Menachem Spitz"],
      total_speaker_turns: 690,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דבר תורה לפתיחת הישיבה, שנשא הגזבר שרון הורוביץ.", en: "An opening Torah teaching, given by treasurer Sharon Horowitz." } },
        { num: 2, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "הוקראה התפילה לשלום הפצועים, השבויים והחטופים.", en: "The prayer for the wounded, the captives and the hostages was read." } },
        { num: 3, he: "סקירת אגף הון אנושי — חגית שמואלי", en: "Human-resources department review: Hagit Shmueli",
          details: { he: "חגית שמואלי, מנהלת אגף ההון האנושי, הציגה את עבודת האגף: תהליכי גיוס ומכרזים — אביטל כהן העירה שמשרות ציבוריות מתפרסמות לעיתים רחוקות בפלטפורמות הרגילות — קליטה ושילוב של כל עובד חדש בפגישה אישית, ניהול מערך ההסכמים הקיבוציים (תומכות חינוך, עובדים סוציאליים, ההסכם הקיבוצי 2023 והסכם \"חרבות ברזל\"), עבודה שוטפת מול היועץ המשפטי בשימועים ובסיום יחסי עובד-מעביד, ועדכון שוטף של זכויות וחובות העובדים. בתחום ההכשרות תיארה שילוב בין הכשרות חובה לבין צרכים העולים מהשטח — למשל קורס דוגמי מים וקורס עבודה בגובה לעובדי אגף שפ\"ע. ללא הצבעה.", en: "Hagit Shmueli, head of the human resources department, presented its work: recruitment and tender processes (Avital Cohen remarked that public-sector posts are rarely advertised on the usual platforms), the induction of every new employee through a personal meeting, management of the collective agreements (education assistants, social workers, the 2023 collective agreement and the Iron Swords agreement), ongoing work with the legal adviser on hearings and terminations, and keeping staff rights and obligations up to date. On training she described a mix of mandatory courses and needs arising from the field, a water-sampling course and a working-at-height course for sanitation department staff, for instance. No vote." } },
        { num: 4, he: "מינוי יו\"ר לוועדת ביקורת", en: "Appoint audit-committee chair",
          details: { he: "אבי חדידה נבחר ליו\"ר ועדת הביקורת ושלמה בן צבי כחבר. אושר פה אחד.", en: "Avi Hadida was chosen as chair of the audit committee and Shlomo Ben Tzvi as a member. Approved unanimously." } },
        { num: 5, he: "מינוי חברי מועצה דתית וועדת פיקוח", en: "Appoint Religious-Council members and oversight committee",
          details: { he: "אבי חדידה וישי יעקב פליישר מונו פה אחד לוועדת הפיקוח. כן נקבע שכל חברי המועצה ישמשו בוועדת הבחירה לרב.", en: "Avi Hadida and Yishai Yaakov Fleisher were appointed unanimously to the supervisory committee. It was also established that all council members will sit on the rabbi-selection committee." } },
        { num: 6, he: "אישור פרוטוקול ישיבה שלא מן המניין 23.12.2024", en: "Approval of the Dec 23, 2024 extraordinary protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 7, he: "אישור פרוטוקול ישיבת 07.01.2025", en: "Approval of the Jan 7, 2025 protocol",
          details: { he: "אושר ברוב קולות; אבי חדידה וחנני פייגין נמנעו, שניהם משום שלא נכחו באותה ישיבה.", en: "Approved by majority; Avi Hadida and Hanani Feigin abstained, both because they had not attended that meeting." } },
        { num: 8, he: "שמות רחובות", en: "Street names",
          details: { he: "משרד הפנים העיר שהליך קביעת שמות הרחובות לא תועד בצורה ברורה בפרוטוקול, ולכן נדרשה המליאה להסדיר את התהליך ולהצביע מחדש. הנושא נגע לשכונת התמר ולרחובות עתידיים, ובהם \"רחוב המזמור\" — הרחוב מול בית הבחירה, בשטח ששווק וטרם נבנה, שייעשה הרחוב הראשי של ההרחבה. חנני פייגין מסר שקיבל הערות מתושבים על בחירת השמות. בסופו של דבר התנגדה המליאה פה אחד לשינויי השמות שהוצעו וביקשה מוועדת השמות להמשיך עם השמות הקיימים.", en: "The Interior Ministry had noted that the street-naming process was not clearly documented in the protocol, so the plenum had to regularise the procedure and vote again. The matter concerned the Tamar neighbourhood and future streets, among them \"HaMizmor Street\", the road opposite the polling building, on land already marketed but not yet built, which will become the main street of the extension. Hanani Feigin reported receiving comments from residents about the choice of names. In the end the plenum unanimously opposed the proposed changes and asked the naming committee to proceed with the existing names." } },
        { num: 9, he: "חוק עזר אגרת שילוט", en: "Signage fee by-law",
          details: { he: "אושר פה אחד חוק עזר אגרת שילוט. בדיון עלו שאלות על היקף התחולה: יונתן מרקוס הצביע על הפוטנציאל בשילוט גדול הנשקף לכביש 60, למשל על גג מגרש הטניס, וחנני פייגין שאל אם הדבר חוקי. המנכ\"לית הבהירה ששלטי זמני תפילה לא ייגבו. אבי חדידה המליץ שלא להיכנס לנושא כלל.", en: "A signage-fee by-law was approved unanimously. The discussion raised questions about scope: Yonatan Marcus pointed to the potential in large signage visible from Route 60, for instance on the roof of the tennis court, and Hanani Feigin asked whether that would be legal. The director-general clarified that prayer-times signs would not be charged. Avi Hadida recommended not getting into the subject at all." } },
        { num: 10, he: "מסכי פרסום", en: "Advertising screens",
          details: { he: "אושרה פה אחד הסמכת החברה הכלכלית לצאת למכרז חדש להתקנת עד שני מסכי פרסום באפרת — אחד בכניסה הדרומית ואחד בצפונית. המודל: הקבלן בונה את הפרויקט מכספו, והמועצה — ולא החברה הכלכלית — מקבלת את ההכנסות: ₪35 אלף בשנה הראשונה, תוספת 25% בשנייה (₪43,750) ועוד 10% בשלישית (כ-₪48 אלף), לתקופה של עד חמש שנים.", en: "Authorising the economic development corporation to issue a fresh tender for up to two advertising screens in Efrat, one at the southern entrance and one at the northern, was approved unanimously. The model: the contractor builds the project at his own expense, and the council, not the corporation, receives the income: ₪35K in the first year, a further 25% in the second (₪43,750) and another 10% in the third (about ₪48K), over a period of up to five years." } },
        { num: 11, he: "טיוטת חזון למליאה", en: "Draft vision statement for the plenum",
          details: { he: "הוצגה הטיוטה הסופית של החזון והמטרות של המועצה, שנשלחה לחברים במייל. חנני פייגין הזכיר שחברי המועצה היו שותפים להגדרה ולכן התוכן לא הפתיע אותם; נרשם שלא התקבלו הערות לקראת קו הגמר, ונמסר שתתקיים עוד ישיבה אחת בנושא. דיון, ללא הצבעה פורמלית.", en: "The final draft of the council’s vision and objectives, circulated to members by email, was presented. Hanani Feigin recalled that members had taken part in drafting it and so the content came as no surprise; it was recorded that no comments had been received as it approached the finish line, and a further session on it was announced. A discussion, with no formal vote." } },
        { num: 12, he: "תב\"רים", en: "Capital budgets (TaBaRs)",
          details: { he: "שני תב\"רים. 888 — רכב לקב\"ט הביטחון: אביטל כהן הצביעה נגד בנימוק אקולוגי, לאחר שעלה שהרכב מוחלף כל שלוש שנים — \"אז בטח שזה לא אקולוגי\"; אושר ברוב קולות. 903 — רכש טרקטורון כיבוי אש; אושר פה אחד.", en: "Two capital budgets. 888 (a vehicle for the security officer): Avital Cohen voted against on environmental grounds, after it emerged the vehicle is replaced every three years: \"then it certainly isn’t ecological\"; passed by majority. 903: purchase of a firefighting quad bike; approved unanimously." } },
        { num: 13, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "apr8",
      date: "2025-04-08",
      hebrew_date: "י' ניסן התשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Tzuri Dotan", "Hanani Feigin", "Avi Hadida"],
      total_speaker_turns: 264,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "הוקראו התפילות לשלום הפצועים, השבויים והחטופים.", en: "The prayers for the wounded, the captives and the hostages were read." } },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דבר תורה לקראת חג הפסח.", en: "A Torah teaching ahead of Passover." } },
        { num: 3, he: "פרידה מחבר המועצה זאב גרשינסקי", en: "Farewell to council member Zeev Gershinsky",
          details: { he: "זאב ואפרת גרשינסקי הוזמנו למליאה לתיקון השמטה: כשנפרדה המועצה מחברי המליאה היוצאת כשנה קודם לכן זאב לא היה בארץ, ובהכנות לפסח התגלה שהשי שהוכן לו מעולם לא נמסר — \"הנה אנחנו מתקנים את המעוות\", כלשון ראש המועצה. גרשינסקי כיהן כחבר מועצה למעלה מחמש שנים, ובקדנציה האחרונה שימש יו\"ר ועדת הביטחון; מחוץ למועצה הוא סמנכ\"ל ארגון נפש בנפש ומסייע בהבאת עולים לישראל ולאפרת. הוענקו לו תעודת הוקרה ושי, והוא הודה לצורי דותן שגייס אותו לתפקיד כשש שנים קודם לכן.", en: "Zeev and Efrat Gershinsky were invited to the plenum to put right an omission: when the council took leave of the outgoing plenum about a year earlier Zeev was abroad, and in the run-up to Passover it emerged that the gift prepared for him had never been given: \"here we are putting the matter right,\" as the mayor said. Gershinsky served as a council member for more than five years and chaired the security committee in the last term; outside the council he is a vice-president of Nefesh B’Nefesh and helps bring immigrants to Israel and to Efrat. He was presented with a certificate of appreciation and a gift, and thanked Tzuri Dotan, who had recruited him to the role some six years earlier." } },
        { num: 4, he: "אישור פרוטוקול ישיבת מועצה 4.3.25", en: "Approval of the 04/03/25 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 5, he: "אישור פתיחת חשבון בנק לבית ספר החווה החקלאית", en: "Opening a bank account for the agricultural farm school",
          details: { he: "אושרו פתיחת חשבון בנק נפרד לחווה החקלאית ומינוי מורשה חתימה חדש. הגזבר הסביר שמשרד החינוך תומך בחווה לא רק במשכורות המנהל והמזכירה אלא גם ברכישת חומרים, ושתקציבי הפיתוח שלה מחייבים חשבון נפרד. אושר פה אחד.", en: "Approval to open a separate bank account for the agricultural farm and to appoint a new signatory. The treasurer explained that the Education Ministry supports the farm not only with the salaries of its director and secretary but also with the purchase of materials, and that its development budgets require a separate account. Approved unanimously." } },
        { num: 6, he: "אישור יו\"ר וחברי ועדת שמות", en: "Approving the naming committee chair and members",
          details: { he: "ועדת השמות לא אושרה מתחילת הקדנציה, ובישיבה קודמת דחתה המליאה כמה שמות רחובות שלא התאימו לקונספט של שכונת התמר והחזירה אותם לוועדה — ולכן נדרש אישור ההרכב כדי שהוועדה תוכל לדון מחדש. מיכאל גרוס, המכהן כיו\"ר למעלה משלושים שנה, הוצע להמשיך בתפקיד, ולצידו פרופ’ אהרון דמסקי, אריה סלומון, אורית גליק, דוד קורן ואחרים. ישי פליישר ביקש להצטרף, ואביטל כהן אמרה שאם לא תהיה אישה ברשימה תבקש להצטרף בעצמה. אושר פה אחד.", en: "The naming committee had not been approved since the start of the term, and at an earlier meeting the plenum had rejected several street names that did not fit the concept of the Tamar neighbourhood and sent them back, so the committee’s composition had to be confirmed before it could reconsider them. Michael Gross, who has chaired it for more than thirty years, was proposed to continue, alongside Prof. Aharon Damski, Arieh Solomon, Orit Glick, David Koren and others. Yishai Fleisher asked to join, and Avital Cohen said that if no woman were on the list she would ask to join herself. Approved unanimously." } },
        { num: 7, he: "אישור חברי ועדת כספים — ירד מסדר היום", en: "Finance committee members: removed from the agenda",
          details: { he: "הנושא ירד מסדר היום בהיעדרו של צורי דותן ונדחה לישיבה אחרת.", en: "The item was taken off the agenda in Tzuri Dotan’s absence and deferred to another meeting." } },
        { num: 8, he: "תב\"רים — ירד מסדר היום", en: "Capital budgets: removed from the agenda",
          details: { he: "התב\"ר היחיד שנשלח לחברים ירד מהפרק ולא הובא להצבעה.", en: "The single capital budget circulated to members was dropped and not brought to a vote." } },
        { num: 9, he: "דיון בקריטריונים להנצחה בשביל הגבורה", en: "Criteria for commemoration on the Heroism Path",
          details: { he: "ועדת ההנצחה הביאה המלצה להרחבת הקריטריונים לאחר דיון ארוך ושמיעת אם שכולה. הדיון במליאה התמקד בשאלה אם די בכך שהנופל חי את רוב חייו באפרת, או שנדרשים תנאים נוספים במצטבר. הנוסח שאושר, כפי שהוקרא לפרוטוקול, הוא תוספת ולא תיקון: \"לגבי מי שלא היה תושב אפרת ביום נפילתו, ככל שברוב חייו היה תושב אפרת, ועיקר חייו היה באפרת, וכן ביום נפילתו הוריו ו/או בן הזוג וילדיו מתגוררים באפרת, הוא יונצח בשביל הגבורה\". נקבע שההחלטה בכל מקרה פרטני תתקבל בהנהלת המועצה ולא תובא למליאה. אושר פה אחד.", en: "The commemoration committee brought a recommendation to widen the criteria, after a long discussion and hearing from a bereaved mother. The plenum debate turned on whether it is enough that the fallen person lived most of their life in Efrat, or whether further conditions must hold cumulatively. The wording approved, as read into the protocol, is an addition rather than an amendment: \"as regards one who was not a resident of Efrat on the day they fell, in so far as they were a resident of Efrat for most of their life, and the main part of their life was in Efrat, and on the day they fell their parents and/or spouse and children reside in Efrat, they shall be commemorated on the Heroism Path.\" It was established that each individual case will be decided by the council executive rather than brought to the plenum. Approved unanimously." } },
        { num: 10, he: "פרידה מחברי המועצה הדתית", en: "Farewell to the outgoing religious council members",
          details: { he: "נאוה כץ, משה בניטה ושרה בן דוד — חלק מחברי המועצה הדתית היוצאת שהצליחו להגיע בערב פסח — הוזמנו לפרידה, לצד תמר טל, שמונתה על ידי שר הדתות ליו\"ר המועצה הדתית כממונה עם סמכות הכרעה עד שיאושר הרכב קבוע. ראש המועצה הודה על כהונה של למעלה משנתיים ומנה את תחומי עבודתם — ועדת מקוואות, גזברות, חברה קדישא ועירובין — \"כל השגרה הזאת שרובנו בכלל לא שמים לב שזה קורה\". בהמשך התפתח דיון על תקציב המועצה הדתית, ובכלל זה ההוצאה הצפויה עם פתיחת המקווה בדגן וגמלאות הרב ריסקין.", en: "Nava Katz, Moshe Benita and Sara Ben David, those of the outgoing religious council members who managed to come on the eve of Passover, were invited for a farewell, alongside Tamar Tal, appointed by the minister for religious services as chair of the religious council with deciding authority until a permanent composition is confirmed. The mayor thanked them for more than two years in post and listed the areas they covered: the mikveh committee, the treasury, the burial society and the eruv, \"all that routine most of us never even notice is happening.\" A discussion followed on the religious council’s budget, including the expected cost once the Dagan mikveh opens and Rabbi Riskin’s pension." } },
        { num: 11, he: "עדכוני ראש מועצה", en: "Mayor’s updates",
          details: { he: "בין העדכונים: הוצגה תוכנית הצירים סביב העיטם ומורדות הזית, שלפיה היוצא מהעיטם ייסע במנהרות אל הציר הראשי של מורדות הזית וצפונה, כשאחד התנאים שהציבה המועצה לאכלוס מורדות הזית הוא ארבעה נתיבים עד אפרת צפון. כן דווח שהתקבל אישור כיבוי אש, ושנותרו אישור משרד הבריאות והיתר רעלים ממשרד להגנת הסביבה.", en: "Among the updates: the plan of roads around Eitam and Mordot HaZayit was presented, under which traffic leaving Eitam will travel through tunnels to the main Mordot HaZayit axis and north, one of the council’s conditions for populating Mordot HaZayit being four lanes as far as Efrat North. It was also reported that fire-service approval had come through, leaving the Health Ministry approval and a hazardous-materials permit from the Environmental Protection Ministry." } },
        { num: 12, he: "צירוף אריאלה פרי לוועדת ההנצחה", en: "Adding Ariella Perry to the commemoration committee",
          details: { he: "בסיום הישיבה, בחזרה לנושא הוועדות, אושר פה אחד צירופה של אריאלה פרי לוועדת ההנצחה.", en: "At the end of the meeting, returning to committee business, Ariella Perry’s addition to the commemoration committee was approved unanimously." } }
      ]
    },
    {
      id: "may6",
      date: "2025-05-06",
      hebrew_date: "ח' אייר התשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Menachem Spitz", "Ariella Perry"],
      total_speaker_turns: 384,
      agenda: [
        { num: 1, he: "הקראת תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "טליה מרכוס הקריאה את התפילה לשלום הפצועים, השבויים והחטופים.", en: "Talia Marcus read the prayer for the wounded, the captives and the hostages." } },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דבר תורה על ספירת העומר ועל מחלוקת הרמב\"ם והרמב\"ן בשאלה אם בזמן הזה הספירה מדאורייתא או מדרבנן — הרמב\"ם סבר שמשאין מביאים את מנחת העומר הספירה מדרבנן, והרמב\"ן שהיא מדאורייתא גם בזמן הזה. מכאן לשאלה אם נשים פטורות מספירת העומר כמצוות עשה שהזמן גרמא, בהשוואה לחיובן בהפרשת תרומות ומעשרות.", en: "A teaching on counting the Omer and the dispute between Maimonides and Nachmanides over whether the count today is biblical or rabbinic: Maimonides held that with no Omer offering brought it is rabbinic, Nachmanides that it remains biblical even now. From there to whether women are exempt from counting the Omer as a time-bound positive commandment, set against their obligation to separate tithes." } },
        { num: 3, he: "אישור פרוטוקול ישיבת מועצה 8.4.25", en: "Approval of the 08/04/25 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 4, he: "אישור ביצוע הלוואה — מיחזור ₪14.5 מיליון", en: "Loan refinancing: ₪14.5M",
          details: { he: "למועצה שתי הלוואות פיתוח: אחת מבנק המזרחי משנת 2017, שנלקחה לבריכה, ואחת מבנק לאומי משנת 2020 לפיתוח כללי. הגזבר הסביר שנבדק תחילה שאין עמלות סילוק מוקדם, ואז פנתה המועצה לשלושה בנקים; מזרחי ולאומי התמודדו ולאומי זכה, בתנאים של פריים מינוס 0.73. החיסכון המוערך הוא ₪20–25 אלף בחודש על יתרת עשר השנים. אושר פה אחד.", en: "The council holds two development loans: one from Bank Mizrahi dating to 2017, taken for the pool, and one from Bank Leumi from 2020 for general development. The treasurer explained that he first established there were no early-repayment fees, then approached three banks; Mizrahi and Leumi competed and Leumi won, at prime minus 0.73. The estimated saving is ₪20–25K a month over the remaining ten years. Approved unanimously." } },
        { num: 5, he: "תב\"ר ₪11,261,237 — שיקום דרכי הביטחון", en: "TaBaR ₪11,261,237: security-road rehabilitation",
          details: { he: "תב\"ר בסך ₪11,261,237 לשיקום דרכי הביטחון, שכל כספו מגיע ממשרד הביטחון. הגזבר ציין שהסכום כבר היה ידוע ורק לא נפתח עבורו תב\"ר. אושר פה אחד.", en: "A ₪11,261,237 capital budget for rehabilitating the security roads, funded entirely by the Defence Ministry. The treasurer noted the sum was already known and simply had no capital budget opened for it. Approved unanimously." } },
        { num: 6, he: "תב\"ר עיצוב ושיפור חזית בית ספר עשה חיל", en: "TaBaR: facade design and improvement at the Ose Chayil school",
          details: { he: "חצי מיליון שקל לשיפור חזות בית הספר: ₪300 אלף ממשרד החינוך ו-₪200 אלף מאצ’ינג מהתקציב השוטף של 2025. חנני פייגין הזכיר שבעבר נמנעה המועצה מפתרון המזגנים מחשש למראה החיצוני, ומשלא הייתה ברירה והותקנו — \"על אחת כמה וכמה שצריך לשפר את החזות שם\". אביטל כהן תהתה מדוע לשפץ בית ספר שבשנה הבאה תהיה בו כיתה אחת. צורי דותן ביקש שהמועצה תהיה מעורבת בהחלטה מה בדיוק משפצים, והגזבר השיב שהנושא יובא לוועדת החינוך לפני היציאה לביצוע. הגזבר הבהיר שמענק משרד החינוך ניתן פר בית ספר ולכן אינו תופס מקום של בית ספר אחר. אושר ברוב קולות: 7 בעד, 2 נמנעים.", en: "Half a million shekels to improve the school’s frontage: ₪300K from the Education Ministry and ₪200K of matching from the 2025 operating budget. Hanani Feigin recalled that the council had previously resisted the air-conditioning solution for fear of how it would look from outside, and that now the units had gone in regardless: \"all the more reason to improve the frontage there.\" Avital Cohen questioned refurbishing a school that will have one class next year. Tzuri Dotan asked that the council be involved in deciding exactly what is refurbished, and the treasurer replied the matter would go to the education committee before work begins. The treasurer clarified that the ministry grant is given per school and so does not displace another school. Passed by majority: 7 in favour, 2 abstentions." } },
        { num: 7, he: "החלפת מורשי חתימה — מזכירת בית הספר בתמר", en: "Change of signatories: the Tamar school secretary",
          details: { he: "מרים מלאכי מחליפה את חני ניסים, שעזבה את תפקיד המזכירה בבית הספר בתמר, כמורשית חתימה לצד שולמית פרוינד. אושר פה אחד.", en: "Miriam Malachi replaces Chani Nissim, who left the post of secretary at the Tamar school, as a signatory alongside Shulamit Freund. Approved unanimously." } },
        { num: 8, he: "שינוי הרכב ועדת השמות", en: "Change to the naming committee’s composition",
          details: { he: "לאחר שכמה חברים ביקשו לפרוש, הקריא ראש המועצה את ההרכב המלא והמעודכן: מיכאל גרוס כיו\"ר, ולצידו אריה סלומון, אורית גליק, דוד קורן, מרדכי פריאל, נועה רייכמן, איילת אברהמי, דוד הרבנד, יואל טחובר וחבר המועצה ישי פליישר. אושר פה אחד.", en: "After several members asked to step down, the mayor read out the full updated composition: Michael Gross as chair, with Arieh Solomon, Orit Glick, David Koren, Mordechai Friel, Noa Reichman, Ayelet Avrahami, David Herband, Yoel Tachover and council member Yishai Fleisher. Approved unanimously." } },
        { num: 9, he: "החלפת חבר הנהלת המתנ\"ס", en: "Replacing a community-centre board member",
          details: { he: "הדיון הרחיב לשאלת הבחירות להנהלת המתנ\"ס. צורי דותן סיפר שלפני כחמש שנים התעקשה אפרת על בחירות דמוקרטיות למרות שבחברה למתנ\"סים ניסו לשכנע למנות ועדה מסדרת, ושבבחירות השתתפו כ-700 תושבים. נמסר שבשל הזעזועים שעברו על המתנ\"ס, ובהם שירות המילואים של המנהל, ייתכן שהבחירות הבאות יידחו מספטמבר-אוקטובר — שחל באמצע החגים — עד לאחר אישור התקציב, כדי לשמור על יציבות. אביטל כהן ביקשה שחצי שנה מראש יוצג לציבור מה המשמעות של הבחירות האלה. אושר ברוב קולות; שלמה בן צבי נמנע.", en: "The discussion widened into the question of elections to the community-centre board. Tzuri Dotan recounted that some five years ago Efrat insisted on democratic elections even though the national community-centres company tried to persuade it to appoint a nominating committee, and that about 700 residents took part. It was reported that given the upheavals the centre has been through, including the director’s reserve service, the next elections might be pushed from September-October, which falls in the middle of the festivals, until after the budget is approved, to preserve stability. Avital Cohen asked that six months beforehand the public be shown what these elections actually mean. Passed by majority; Shlomo Ben Tzvi abstained." } },
        { num: 10, he: "מינוי שני חברי מועצה לוועדת המכרזים למנהל אגף חינוך", en: "Two council members to the education-director selection committee",
          details: { he: "פורסם מכרז לבחירת מנהל אגף החינוך, ובוועדה שתראיין את המועמדים ותכריע נדרשים שני חברי מועצה. ראש המועצה הציע את שלמה בן צבי ואת צורי דותן. אושר פה אחד.", en: "A tender was published for the post of education department head, and the committee that will interview the candidates and decide requires two council members. The mayor proposed Shlomo Ben Tzvi and Tzuri Dotan. Approved unanimously." } },
        { num: 11, he: "הארכת חוק עזר אגרת ביוב עד 31.12.2025", en: "Extending the sewage-fee by-law to 31/12/2025",
          details: { he: "תוקף חוק העזר פג ב-30 ביוני, ובלעדיו לא ניתן לגבות אגרת ביוב מ-1.7.2025, ולכן נדרשה הארכה זמנית נוספת. ראש המועצה הביע צער על כך שמצביעים שוב על הארכה ולא על החוק המעודכן: העבודה עליו טרם הושלמה משום שהשאלות הפתוחות הן הנדסיות ולא גזבריות — כמה תושבים יהיו, מה פתרונות הביוב, והאם מכון טיהור השפכים יעבור לגוש עציון דרך חברת \"מי שמש\". אושר.", en: "The by-law was due to expire on 30 June, and without it the sewage fee could not be collected from 1 July 2025, so a further temporary extension was needed. The mayor expressed regret at voting on an extension again rather than the updated by-law: work on it is unfinished because the open questions are engineering rather than financial: how many residents there will be, what the sewage solutions are, and whether the treatment plant will move to Gush Etzion via the Mei Shemesh utility. Approved." } },
        { num: 12, he: "אישור חברי ועדת כספים", en: "Approval of the finance committee members",
          details: { he: "ראש המועצה הדגיש שוועדת הכספים עוסקת בעיקר בדוחות הביצוע — \"אירוע מאוד מאוד מקצועי\". אושרו: אוריאל כץ (רימון), קרן אבלו (דגן), ויויאן אורבך (זית), ירון אביב (תמר), דני דיימונד (דגן), גדי פרלמוטר, ליאת סיטרון (דקל), יאיר גמליאלי (דקל), הדסה יבלוצ’ניק (דקל), ליאורה עופרי (גפן), גדי סמואל (דקל), משה פישר (רימון), שרה מלכה שוורץ (תמר) ורבקה שלזינגר (זית). אושר פה אחד.", en: "The mayor stressed that the finance committee deals chiefly with budget-performance reports: \"a very, very professional business.\" Approved: Uriel Katz (Rimon), Keren Avlo (Dagan), Vivian Orbach (Zayit), Yaron Aviv (Tamar), Danny Diamond (Dagan), Gadi Perlmutter, Liat Citron (Dekel), Yair Gamlieli (Dekel), Hadassah Yablochnik (Dekel), Liora Ofri (Gefen), Gadi Samuel (Dekel), Moshe Fischer (Rimon), Sara Malka Schwartz (Tamar) and Rivka Schlesinger (Zayit). Approved unanimously." } },
        { num: 13, he: "היכרות עם המרכז לחירום רפואי (מח\"ר)", en: "Introduction to the emergency medical centre (MaHaR)",
          details: { he: "נציגי עמותת המח\"ר — אלי (וולי) וולפסטל מההנהלה ורחלי אפל, האחות האחראית — הוזמנו להציג את פעילות המרכז, את הממשקים שלו עם המועצה, ובמפורש לענות מדוע אין רנטגן פעיל בשעות היום. במתחם יושבות גם רוב קופות החולים ותחנת מד\"א. שעות הפעילות הן 7:00 עד 23:00, כאשר 23:00 הוא מועד כניסת המטופל האחרון; אבי חדידה הזכיר שבעבר המרכז פעל כל הלילה, ונמסר שכבר כשבע שנים אינו פתוח בלילה. וולפסטל הסביר שזה עניין תקציבי — מספר הפונים בלילה קטן מאוד, לעיתים אחד או שניים, והעלויות גבוהות. ללא הצבעה.", en: "Representatives of the MaHaR association, Eli (Wally) Wolfstal from its management and Racheli Appel, the head nurse, were invited to present the centre’s work, its points of contact with the council, and explicitly to answer why there is no X-ray service during daytime hours. Most of the health funds and the Magen David Adom station are housed on the same site. Opening hours run 07:00 to 23:00, with 23:00 the latest a patient can be admitted; Avi Hadida recalled that the centre once operated through the night, and it was explained that it has not opened at night for some seven years. Wolfstal said this is a budget matter: the number of night patients is very small, sometimes one or two, and the costs are high. No vote." } },
        { num: 14, he: "עדכוני ראש המועצה", en: "Mayor’s updates",
          details: { he: "עדכונים שוטפים על תכנון ועל פעילות המועצה.", en: "Routine updates on planning and council activity." } }
      ]
    },
    {
      id: "jun10",
      date: "2025-06-10",
      hebrew_date: "י\"ד סיון התשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Avi Hadida", "Yishai Fleisher"],
      total_speaker_turns: 592,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and hostages",
          details: { he: "טליה מרכוס הקריאה את התפילה לשלום הפצועים, השבויים והחטופים.", en: "Talia Marcus read the prayer for the wounded, the captives and the hostages." }
        },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ראש המועצה נשא את דבר התורה לפתיחת הישיבה.", en: "The mayor gave the opening Torah teaching." }
        },
        { num: 3, he: "הוקרה ליונה בוגנר", en: "Tribute to Yona Bogner",
          details: { he: "משפחת בוגנר, מוותיקי אפרת, הוזמנה למליאה לציון מעשהו של יונה בוגנר כחמישה שבועות קודם לכן. בליל שבת, בדרכו ברחוב מגדל עדר, שמע עץ נשבר וגילה שריפה שפרצה מתחת לעמוד חשמל בגן נצח ירושלים הסמוך לבית הכנסת תפארת אבות — מטרים ספורים ממנו. הוא קרא לחבר שהיה עמו טלפון, ניסה לחייג 102 ומשזה לא היה פעיל התקשר ל-100, ובמקביל רץ לארון כיבוי האש האדום שבצד תפארת אבות ופעל לכיבוי עד הגעת הכוחות. בוגנר סיפר שכלל לא היה אמור להיות באפרת באותה שבת — הוא מדריך ב\"דרכנו\" באלון שבות ואמור היה לשהות בירושלים, אך כאבי ברך מנעו זאת. ראש המועצה הקריא והעניק תעודת הערכה \"עבור גילוי יוזמה בכיבוי השריפה ומניעת אסון גדול\".", en: "The Bogner family, long-standing residents of Efrat, were invited to the plenum to mark what Yona Bogner had done some five weeks earlier. On a Friday night, walking up Migdal Eder Street, he heard a tree crack and found a fire that had broken out beneath an electricity pole in the Netzach Yerushalayim garden beside the Tiferet Avot synagogue, a few metres away. He called over a friend who had a phone, tried 102 and, finding it out of service, called 100, while running to the red fire cabinet by Tiferet Avot and fighting the fire until the services arrived. Bogner said he should not have been in Efrat that Shabbat at all: he is a madrich at Darkenu in Alon Shvut and was due to be in Jerusalem, but a knee injury kept him home. The mayor read out and presented a certificate of appreciation \"for showing initiative in putting out the fire and preventing a major disaster.\"" }
        },
        { num: 4, he: "הצגת הספרייה", en: "Library presentation",
          details: { he: "שולמית מרציאנו, הספרנית הוותיקה של אפרת, הציגה את הספרייה במסגרת סבב ההיכרות שהחל עם מנהלי האגפים וממשיך לגופים נוספים. הנתונים שהציגה מכסים שנה מלאה, ממאי 2024 עד מאי 2025: 422 משפחות מנויות מתוך 4,042 — כעשרה אחוזים — ו-13,899 מינויים אישיים; 3,747 ספרים חדשים נקלטו וקוטלגו, ו-3,344 ספרים דוללו. היא הדגישה שמאחורי כל מספר עומדת עבודה — קטלוג, מיון, סידור, ניקוי ארונות והעברת ספרים כשאין מקום — ושהדילול אינו ברירה אלא הכרח: \"אי אפשר רק להכניס ספרים... אחרת אנחנו יכולים לבנות 10 קומות, גם זה לא יספיק\". ללא הצבעה.", en: "Shulamit Marciano, Efrat’s long-serving librarian, presented the library as part of the introductory round that began with department heads and has continued to other bodies. Her figures cover a full year, May 2024 to May 2025: 422 member families out of 4,042, about ten percent, and 13,899 individual subscriptions; 3,747 new books taken in and catalogued, and 3,344 weeded out. She stressed that every number represents work (cataloguing, sorting, shelving, cleaning the cases and moving books when space runs out) and that weeding is not a choice but a necessity: \"you can’t only bring books in... otherwise we could build ten floors and it still wouldn’t be enough.\" No vote." }
        },
        { num: 5, he: "שבוע הוקרה לחיילי המילואים", en: "Reservists' Appreciation Week",
          details: { he: "שר הפנים וארגון נשות המילואימניקים פנו לכלל הרשויות בבקשה שישיבת המועצה הסמוכה לשבוע ההוקרה תעלה את הנושא על נס, וחולקו לחברים דפי מסרים עם נתונים על מה שעובר על משפחות המשרתים. אברהם פולק, מנהל מטה הצעירים, הציג את הפעילות. הוא הסביר שיום ההוקרה למשרתי המילואים נופל בדרך כלל סביב ל\"ג בעומר, ושבעקבות מלחמת חרבות ברזל הורחב לשבוע שלם; כיומיים לפני המועד החליטה הממשלה לדחות את השבוע, כך שאפרת קיימה את האירועים בתאריך המקורי בעוד שאר הרשויות קיימו אותם שבוע לאחר מכן. אריאלה פרי ביקשה שהנתונים והפעילות יפורסמו באתר המועצה, לאחר שתושבים אמרו לה שלא ראו שנעשה דבר באפרת בניגוד לרשויות אחרות.", en: "The interior minister and the reservists’ wives organisation had written to every local authority asking that the council meeting nearest to appreciation week mark the occasion, and members were handed briefing sheets with figures on what serving families go through. Avraham Polak, who heads the young-adults department, presented the programme. He explained that the day of appreciation for reservists usually falls around Lag BaOmer and that after the war it was extended to a full week; about two days before the date the government postponed the week, so Efrat held its events on the original date while everyone else held theirs a week later. Ariella Perry asked that the figures and the programme be published on the council website, after residents told her they had not seen anything happening in Efrat, unlike in other authorities." }
        },
        { num: 6, he: "סקר מיפוי צרכים - מועצת הנוער", en: "Youth-council needs survey",
          details: { he: "אורי שיין, תלמיד כיתה י\"א באורות יהודה ותושב הזית, הציג בתפקידו החדש כיו\"ר מועצת הנוער את סקר מיפוי הצרכים שערכה המועצה בינואר. הסקר היה פתוח שבועיים, מ-9 עד 23 בינואר, וזכה לכ-250 תגובות מתוך 1,170 בני נוער — כ-21 אחוז — בעזרת הגרלת פרסים. נתון שבלט: קרוב ל-90 אחוז מהמשיבים מתנדבים בתנועות נוער או במסגרות אחרות. שיין הסביר שאחת ממטרות הסקר הייתה גם לשפר את תדמית מועצת הנוער, שלא הייתה טובה בשנים האחרונות, ולהרחיב את קהל היעד שהיא מייצגת. הממצא המרכזי שעלה היה חוסר במקום לנוער לשבת בו — ממצא שהוביל בהמשך לפתיחת מקום מפגש פתוח בזית. ללא הצבעה.", en: "Ori Shein, an eleventh-grader at Orot Yehuda and a Zayit resident, presented in his new role as youth-council chair the needs survey the council ran in January. It was open for two weeks, 9 to 23 January, and drew about 250 responses out of 1,170 teenagers, some 21 percent, helped by a prize draw. One figure stood out: close to 90 percent of respondents volunteer in youth movements or other frameworks. Shein explained that one aim of the survey was also to improve the youth council’s standing, which had not been good in recent years, and to widen the constituency it represents. The central finding was the lack of anywhere for teenagers to sit, a finding that later led to the opening of a drop-in space in Zayit. No vote." }
        },
        { num: 7, he: "שער העיר - דיון תיירותי", en: "City Gate: tourism discussion",
          details: { he: "שני נושאים תחת כותרת אחת: פרויקט שער העיר — מרכז מבקרים בכניסה הצפונית לאפרת, שהוצג בעבר עם הקשתות — ושינוי התב\"ע שיאפשר הקמת מלון. יועץ התיירות הקבוע חזקי בצלאל התלווה לאילן בן יוסף, שהוזמן להכין נייר עמדה. בן יוסף תיאר קריירה בהכנת פרוגרמות וניתוחים כלכליים לאתרי תיירות עבור משרד התיירות, משרד המורשת, משרד השיכון, קק\"ל והסוכנות היהודית, והזהיר שמתוך למעלה מ-2,000 פרויקטים שבחן מתממשים עשרות בודדים — משום שמעבר להתלהבות מהרעיון, הניתוח הכלכלי מעמיד את רובם בסיכון גבוה. ההבדל המעשי היחיד בין התכנון הקיים להצעת בן יוסף הוא ביטול הקומה התחתונה; בצלאל העריך על אחריותו חיסכון של 30–35 אחוז, אך הזהיר שתקני רעידות אדמה יחייבו בכל מקרה חלק מהקירות, ושלא ידוע אם השטח דורש חציבה או מילוי — הבדל של \"שמיים וארץ\" בעלות. מנהל הפרויקט ביקש חודש עד חודש וחצי כדי לתת אומדן אמין. לא התקבלה החלטה.", en: "Two matters under one heading: the City Gate project (a visitors’ centre at Efrat’s northern entrance, previously presented with its arches) and the zoning change that would make a hotel possible. The council’s standing tourism adviser Chezki Betzalel was joined by Ilan Ben Yosef, brought in to prepare a position paper. Ben Yosef described a career preparing programmes and economic analyses for tourism sites for the Tourism Ministry, the Heritage Ministry, the Housing Ministry, the JNF and the Jewish Agency, and warned that of more than 2,000 projects he has examined only a few dozen were realised, because beyond enthusiasm for the idea, economic analysis puts most of them at high risk. The one practical difference between the existing plan and Ben Yosef’s proposal is dropping the lower floor; Betzalel estimated, on his own responsibility, a saving of 30–35 percent, but cautioned that earthquake standards would require some of the walls regardless, and that it is not known whether the site needs excavation or fill, a difference of \"heaven and earth\" in cost. The project manager asked for a month to six weeks to produce a reliable estimate. No decision was taken." }
        },
        { num: 8, he: "אישור פרוטוקול 6.5.25", en: "Approval of May 6 protocol",
          details: { he: "אושר פה אחד, לאחר שחנני פייגין מסר שהעיר את הערותיו ותוקנו.", en: "Approved unanimously, after Hanani Feigin confirmed his comments had been made and corrected." }
        },
        { num: 9, he: "תב\"ר - תנועת העזרא בתמר", en: "TaBaR: Ezra Youth Movement in Tamar",
          details: { he: "תב\"ר בסך ₪1,844,000 ממשרד החינוך — מינהל הנוער, בעקבות קול קורא שבו זכתה המועצה, לסניף תנועת עזרא בשכונת תמר. הגזבר ציין שהנושא נדון \"20 פעם, רק לא אמרנו תב\"ר\". אושר פה אחד.", en: "A ₪1,844,000 capital budget from the Education Ministry’s youth administration, following a competitive call the council won, for the Ezra youth movement branch in the Tamar neighbourhood. The treasurer noted the matter had been discussed \"twenty times, we just never called it a TaBaR.\" Approved unanimously." }
        },
        { num: 10, he: "הצגת נושא מכינת נטע שורק", en: "Netah Sorek pre-army academy",
          details: { he: "הנושא הוא פינוי קרוואנים בתמר, ובהם הקרוואנים של מכינת נטע שורק: משרד השיכון אינו מוכן לצאת לשיווק 110 יחידות דיור עד שיקבל מהמועצה לא הערכות אלא מועד קונקרטי להעמסת הקרוואנים והעברתם, ואף הודיע שאם לא יחל הטיפול הוא עלול לבטל את השיווק — מה שיאבד את מסלולי \"דירה בהנחה\" או \"מחיר למשתכן\" ויחייב להתחיל מחדש. המועצה הציעה למכינה מגרש תחום סמוך, שבו אפשר יהיה להציב מחדש את הקרוואנים ובעתיד גם להקים מבנה קבע. המשא ומתן עם ראש המכינה, הרב צבי ליפשיץ, לא התפוצץ אלא הפך ללא רלוונטי: לאחר שהוסכם כמעט על הכול, הודיע שיידרשו לו ארבע שנים לגייס את הכסף להעברת הקרוואנים בלבד. נשקלו כמה חלופות — פנייה ליוסי סגל שיפעל משפטית, או שהמועצה תלווה את כספי ההעברה ותקבלם בחזרה בתשלומים, אולי בסיוע תקציבי \"פינוי מטרדים והעתקת השירות\". בסופו של דבר אושר פה אחד לפעול בשלושה מישורים במקביל: לפנות ליוסי סגל שיפעל משפטית, לנסות להגיע להסכמה עם עזרה בפינוי השכונה, ולפנות את הציוד השייך למועצה.", en: "The item concerns clearing caravans in Tamar, among them those of the Netah Sorek pre-army academy: the Housing Ministry will not market 110 housing units until the council gives it not estimates but a concrete date for loading and moving the caravans, and has warned that if work does not begin it may cancel the marketing, losing the discounted-housing and buyer’s-price tracks and forcing the process to start over. The council offered the academy a defined adjacent plot where the caravans could be re-sited and a permanent building later erected. Negotiations with the academy head, Rabbi Zvi Lifshitz, did not collapse so much as become irrelevant: after agreement had been reached on almost everything, he said he would need four years to raise the money for moving the caravans alone. Several alternatives were weighed: approaching Yossi Segal to act legally, or the council lending the relocation costs and recovering them in instalments, perhaps helped by nuisance-clearance and service-relocation funds. In the end it was approved unanimously to act on three fronts at once: approach Yossi Segal to proceed legally, try to reach agreement with Ezra on clearing the neighbourhood, and remove the equipment belonging to the council." }
        },
        { num: 11, he: "שינוי תאריך ישיבת המועצה הבאה", en: "Reschedule next meeting",
          details: { he: "הוצע לדחות את ישיבת יולי, ונבחן גם 8.7. ההצבעה על 15.7: 7 בעד, צורי דותן נגד, חנני פייגין נמנע. בעדכון מ-3.7.2025 נרשם שהישיבה נדחתה בסופו של דבר ל-22.7 באישור כל חברי המליאה.", en: "A postponement of the July meeting was proposed, with 8 July also considered. The vote on 15 July: 7 in favour, Tzuri Dotan against, Hanani Feigin abstaining. A note dated 3 July 2025 records that the meeting was ultimately moved to 22 July with the agreement of all plenum members." }
        },
        { num: 12, he: "הארכת כהונת ראש אגף החינוך יוסי קרוטמר עד סוף 2025", en: "Extend Education Dept head Yossi Krotmer through end of 2025",
          details: { he: "אמיר בן גל נבחר למנהל אגף החינוך הבא ו\"עשה רושם מדהים על כל חברי הוועדה\"; ראש המועצה סיפר שכששאל אותו בטלפון אם הוא מסכים, בן גל נבהל מהשאלה ולא ענה, ורק בסוף השיחה אמר \"שיהיה ברור, אני אומר כן להצעה\". מאחר שהוא צפוי להתחיל רק באוגוסט, התבקשה המליאה לאשר את סיום העסקתו של יוסי קרוטמר בסוף דצמבר 2025 כדי לאפשר חפיפה. הגזבר הסתייג: \"ארבעה חודשי חפיפה זה השתוללות, זה הרבה כסף. חפיפה זה בשבועיים, שלושה, ארבעה\". אושר פה אחד.", en: "Amir Ben Gal had been selected as the next head of the education department and \"made an extraordinary impression on every member of the committee\"; the mayor recounted that when he telephoned to ask whether he accepted, Ben Gal was so startled by the question that he did not answer, and only at the end of the call said \"to be clear, I am saying yes to the offer.\" Since he was not due to start until August, the plenum was asked to approve ending Yossi Krotmer’s employment at the end of December 2025 to allow a handover. The treasurer objected: \"four months of handover is extravagant, it is a lot of money. A handover is two, three, four weeks.\" Approved unanimously." }
        },
        { num: 13, he: "עדכוני ראש המועצה", en: "Mayor updates",
          details: { he: "עדכונים קצרים בסיום ישיבה ארוכה: תכנון, פעולות שוטפות וגיוס מענקים.", en: "Brief updates at the end of a long meeting: planning, routine operations and grant-raising." }
        }
      ]
    },
    {
      id: "jul22",
      date: "2025-07-22",
      hebrew_date: "כ\"ו תמוז התשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Tzuri Dotan", "Shlomo Ben Tzvi", "Avi Hadida"],
      total_speaker_turns: 167,
      agenda: [
        { num: 1, he: "הוקרה לפרופ' אהרון דמסקי", en: "Tribute to Prof. Aharon Damski",
          details: { he: "פרופ’ אהרון דמסקי ומיכאל גרוס הוזמנו למליאה. דמסקי מכהן כ-40 שנה בוועדת השמות של אפרת, הממליצה למליאה על שמות רחובות ועוד, וגרוס מכהן כיו\"ר הוועדה אף הוא כ-40 שנה. ראש המועצה ציין שדמסקי הוא שבנה את התיק שהוגש לוועדת השמות הממשלתית ואפשר את שינוי שם היישוב מ\"אפרתה\" ל\"אפרת\" — שם שהמדינה התעקשה עליו שנים רבות בניגוד לרצון המייסדים. הוקראה והוענקה תעודת הערכה \"על ארבעים שנות חברות בוועדת השמות של אפרת, מתן שם לכל רחוב ורחוב\". דמסקי, שהתיישב באפרת ב-1983, השיב שכל מפגש של הוועדה היה לו תחושה של עשייה והגשמה, ושמאז הגיעו ראו הוא ורעייתו את הצורך הציבורי והלאומי ליצור \"מקום למופת\" — אם כי היו גם דברים שלא היו לרוחם.", en: "Prof. Aharon Damski and Michael Gross were invited to the plenum. Damski has served some 40 years on Efrat’s naming committee, which recommends street names and more to the plenum, and Gross has chaired it for about 40 years as well. The mayor noted that Damski built the case submitted to the government naming committee that allowed the town’s name to be changed from \"Efrata\" to \"Efrat\", a name the state had insisted on for many years against the founders’ wishes. A certificate of appreciation was read out and presented, \"for forty years of membership of Efrat’s naming committee, giving a name to each and every street.\" Damski, who settled in Efrat in 1983, replied that every meeting of the committee gave him a sense of doing and of fulfilment, and that since arriving he and his wife had seen the public and national need to create \"an exemplary place\", though there had also been things not to their liking." }
        },
        { num: 2, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and hostages",
          details: { he: "טליה מרכוס וחנני פייגין הקריאו את התפילות הקבועות לשלום הפצועים, השבויים והחטופים ולחיילי צה\"ל.", en: "Talia Marcus and Hanani Feigin read the standing prayers for the wounded, the captives and hostages, and for IDF soldiers." }
        },
        { num: 3, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ראש המועצה נשא את דבר התורה לפתיחת הישיבה.", en: "The mayor gave the opening Torah teaching." }
        },
        { num: 4, he: "הסדרת תנועה בצומת דוד המלך-רחל אימנו", en: "Traffic regulation at the David HaMelech / Rachel Imenu junction",
          details: { he: "הנושא הוסר מסדר היום של הישיבה הקודמת מפאת אורכה וחזר עתה. ראש המועצה הציג את הבעיה בצומת הזית: אוטובוס היורד משכונת הזית ופונה ימינה לכיוון ירושלים אינו יכול לעקוף דרך ההפרדה בשל זוויותיה החדות, נאלץ לעבור דרך הכיכר עצמה, ואז ההיצמדות לתחנה היא \"משימה בלתי אפשרית בשביל נהג אוטובוס רגיל, לא אשף\". מהנדסת המועצה רחל אשר-הרוש הציגה את הפתרון: הרחקת תחנת האוטובוס במורד ככל הניתן כדי להרחיק את נקודת הקונפליקט, וחסימת הכניסה הצדדית כך שאוטובוסים יחויבו לעבור דרך הכיכר. נשקלו פתרונות יקרים יותר כגון שיקוע ונדחו מטעמי עלות; התוכנית תועבר לאישור קמ\"ט תחבורה. מנחם שפיץ העיר ש\"אנשים בכל זאת לא עושים את זה\". אושר פה אחד.", en: "The item had been dropped from the previous meeting’s agenda because it ran long, and returned now. The mayor set out the problem at the Zayit junction: a bus coming down from the Zayit neighbourhood and turning right toward Jerusalem cannot take the slip road because of its sharp angles, is forced through the roundabout itself, and then pulling in to the stop is \"an impossible task for an ordinary bus driver, not a wizard.\" Council engineer Rachel Asher-Harosh presented the fix: moving the bus stop as far down as possible to push the conflict point away, and blocking the side entry so buses must go through the roundabout. More expensive options such as a sunken junction were considered and rejected on cost; the plan goes to the transport staff officer for approval. Menachem Spitz remarked that \"people don’t do it anyway.\" Approved unanimously." }
        },
        { num: 5, he: "אישור פרוטוקול ישיבת 10.6.25", en: "Approval of June 10 meeting protocol",
          details: { he: "חנני פייגין ואביטל כהן העירו שהפרוטוקול ארוך מדי. אושר פה אחד.", en: "Hanani Feigin and Avital Cohen remarked that the protocol was too long. Approved unanimously." }
        },
        { num: 6, he: "אישור מינוי ושכר מנהל אגף חינוך - אמיר בן גל", en: "Approval of Amir Ben Gal as Education Department head",
          details: { he: "אישור מינויו של אמיר בן גל למנהל אגף החינוך ושל תנאי שכרו — בטווח של 60–70 אחוז משכר מנכ\"ל, במשרה מלאה. אביטל כהן הצביעה בעד אך ביקשה שיוסבר לו היתרון שבהסכם הקיבוצי של מנהלי אגפי חינוך לעומת חוזה אישי. אושר פה אחד.", en: "Approval of Amir Ben Gal’s appointment as head of the education department and of his terms, in the range of 60–70 percent of the director-general’s salary, full time. Avital Cohen voted in favour but asked that the advantages of the collective agreement for education department heads, as against a personal contract, be explained to him. Approved unanimously." }
        },
        { num: 7, he: "אישור מינוי ושכר מבקרת המועצה - נעה דניאל", en: "Approval of Noa Daniel as council auditor",
          details: { he: "ועדת בחירה דנה במועמדים רבים ובחרה בנעה דניאל מחברון, המכהנת זה שש שנים בחצי משרה כמבקרת מועצת קריית ארבע, ועד זמן קצר אחרי פרוץ המלחמה גם בחצי משרה במועצה המקומית הר אדר, שממנה התפטרה. היא נבחרה לחצי המשרה השנייה שלה באפרת. ראש המועצה הבהיר ששכר מבקר קבוע בחוק על 90 אחוז משכר מנכ\"ל, כלומר 45 אחוז בחצי משרה, ושבתפקיד כלולה גם האחריות לתלונות הציבור. אושר פה אחד. (בפועל נכנסה לתפקיד ב-21.10.)", en: "A selection committee considered many candidates and chose Noa Daniel of Hebron, who has served for six years in a half-time post as auditor of the Kiryat Arba council and, until shortly after the war began, in a second half-time post at the Har Adar local council, which she resigned. She was selected for her second half post in Efrat. The mayor clarified that an auditor’s salary is fixed in law at 90 percent of the director-general’s, meaning 45 percent at half time, and that the role also carries responsibility for public complaints. Approved unanimously. (She in fact took up the post on 21 October.)" }
        },
        { num: 8, he: "עדכון תאריך ישיבת מועצה (2.9 → 9.9)", en: "Reschedule next council meeting (Sep 2 → Sep 9)",
          details: { he: "ישיבת ספטמבר נדחתה בשבוע, מ-2.9 ל-9.9, משום שבמועד המקורי נקבעה חתונתם של אחי חברת המועצה ויו\"ר המתנ\"ס ושל בת אפרת ממשפחת סטולמן, ולפחות שני חברי מועצה מוזמנים אליה. אושר פה אחד.", en: "The September meeting was pushed back a week, from 2 to 9 September, because the original date coincided with the wedding of the brother of a council member and community-centre chair to a daughter of Efrat from the Stolman family, to which at least two council members are invited. Approved unanimously." }
        },
        { num: 9, he: "תב\"ר 924 - הנגשת אמות המים", en: "TaBaR 924: Roman aqueducts accessibility",
          details: { he: "הנגשת קטע אמות המים שבין הספתח הישן לכיוון ישיבת שיח: ₪800 אלף מהחברה הממשלתית לתיירות בתוספת השלמה של ₪304 אלף מקרן המגרשים של המועצה. הגזבר הסביר שמדובר ב\"שניים במחיר אחד\" — גם הנגשה לנכים ולבעלי קשיי הליכה, וגם שיפור שביל שהיום קשה להליכה ואינו מוסבר לתיירים — ושהמהלך יחשוף גישה לשניים-שלושה פירים. חנני פייגין ציין שהשביל ישרת גם את תושבי הדגן, שיוכלו לחתוך מלמעלה לשיח במקום להקיף דרך השכונה, ושזה חלק מפרויקט תיירות ארוך טווח בדרך למלון. אושר פה אחד. בסיום ביקש פייגין שתב\"רים יוצגו בכתב ולא בדיבור בעל פה.", en: "Making accessible the stretch of the Roman aqueducts between the old Siftach and the Siach yeshiva: ₪800K from the Government Tourism Company plus ₪304K of council matching from its plots fund. The treasurer explained it is \"two for the price of one\" (accessibility for wheelchair users and those with walking difficulties, and the improvement of a path that is currently hard going and unexplained to visitors) and that the work will open up access to two or three shafts. Hanani Feigin noted the path will also serve Dagan residents, who will be able to cut through from above to Siach rather than going around the neighbourhood, and that it forms part of a long-term tourism project on the way to the hotel. Approved unanimously. Feigin closed by asking that capital budgets be presented in writing rather than described orally." }
        },
        { num: 10, he: "תב\"ר 869 - השמשת קומת המועצה בסנטר אפרת", en: "TaBaR 869: fitting out the council floor at the Efrat Center",
          details: { he: "המועצה מחזיקה זכויות בלעדיות בקומה השנייה בבניין המשרדים של המרכז המסחרי בזית — כ-1,000 מ\"ר ברוטו, כ-860 מ\"ר נטו — וזכתה לפני מספר שנים במענק של כ-₪2.3 מיליון ממשרד הפנים להשמשת המבנה. השלב המאושר כעת: הבאת הקומה כולה למצב שלד, והשמשת כמחציתה כמשרדים לאגף לשירותים חברתיים, בשריון ₪1 מיליון מהיטל מבני ציבור. הגזבר מסר שהמועצה פועלת לקבל כ-₪1.5 מיליון ממשרד הרווחה, ואם יתקבלו יוחזר הסכום לקרן. מנחם שפיץ דרש תמונת עלויות מלאה וציין שעלות רכישת הקומה עצמה — כ-₪1 מיליון לאחר שהיזם הוריד ₪700 אלף, ובתוספת מע\"מ כ-₪1.2 מיליון — אינה כלולה באומדן. הגזבר השיב שהחוק אוסר לצאת למכרז בלי שהכסף בידי המועצה, ושאם יתברר שהסכום אינו מספיק יחזור הנושא למליאה; ראש המועצה הגדיר זאת כ\"היתרון והחיסרון של מועצה\". חנני פייגין ביקש לפנות גם למשרד העלייה והקליטה. אושר פה אחד.", en: "The council holds exclusive rights to the second floor of the office building at the Zayit commercial centre (about 1,000 m² gross, some 860 m² net) and won a grant of roughly ₪2.3M from the Interior Ministry several years ago to make the structure usable. The stage approved now: bringing the whole floor to shell condition and fitting out about half of it as offices for the social services department, earmarking ₪1M from the public-buildings levy. The treasurer reported that the council is pursuing some ₪1.5M from the Welfare Ministry, and that if it comes through the earmarked sum will return to the fund. Menachem Spitz pressed for a full cost picture, noting that the purchase of the floor itself (about ₪1M after the developer came down ₪700K, some ₪1.2M with VAT) is not in the estimate. The treasurer replied that the law forbids going to tender without the money in hand, and that if the sum proves insufficient the matter returns to the plenum; the mayor called this \"the advantage and the disadvantage of a council.\" Hanani Feigin asked that the Aliyah and Integration Ministry also be approached. Approved unanimously." }
        },
        { num: 11, he: "עדכוני ראש מועצה", en: "Mayor updates",
          details: { he: "ראש המועצה הציג מצגת על כביש גישה חדש לשכונת עיטם. הרקע: כדי שעיטם תוכל להיות שכונה גדולה — לפחות 7,000 יחידות דיור — דרשו כל הגורמים כביש חדש, שכן הגישה היחידה כיום היא דרך מורדות הזית; רעיון כביש מלפני כעשרים שנה נפסל בזמנו וממילא צומצמה כמות יחידות הדיור. בשנה האחרונה נעשו מאמצים רבים להכשיר תוואי חדש, בפגישות מהמתכננים ועד השר סמוטריץ’, לחיבור עיטם לכביש 60 ולכביש 356 (ציר תקוע ונוקדים). התוכנית מציעה כביש רוחב מצומת אפרת צפון עד צומת תקוע, הכולל כניסה לעיטם, מנהרה, הפרדה בין תנועה ישראלית לערבית בעזרת קיר, והעתקת הש.ג. הצפוני של אפרת כך שתנועה יהודית תעבור בידוק ותנועה ערבית לשטחי A תעקוף אותו. לדברי ראש המועצה הכביש יאפשר להכפיל לפחות את מספר יחידות הדיור בעיטם; חנני פייגין ציין שמתן מענה תנועתי גם לערבים הוא שמאפשר להשיג הסכמות. ישי פליישר שאל \"מה זו החלטה? מי החליט?\" לגבי אופן בחירת החלופה התכנונית.", en: "The mayor presented a plan for a new access road to the Eitam neighbourhood. The background: for Eitam to become a large neighbourhood (at least 7,000 housing units), every authority demanded a new road, since the only access today is through Mordot HaZayit; a road proposed some twenty years ago was rejected at the time, and the unit count was cut accordingly. Over the past year considerable effort went into establishing a new route, in meetings ranging from planners to Minister Smotrich, to connect Eitam to Route 60 and Route 356 (the Tekoa and Nokdim axis). The plan proposes a cross-route from the Efrat North junction to the Tekoa junction, including an entrance to Eitam, a tunnel, separation of Israeli and Arab traffic by a wall, and relocation of Efrat’s northern gate so that Jewish traffic passes a security check while Arab traffic heading to Area A bypasses it. The mayor said the road would allow at least a doubling of housing units in Eitam; Hanani Feigin noted that providing a traffic solution for Arab residents too is what makes agreement achievable. Yishai Fleisher asked \"what is a decision? who decided?\" about how the planning alternative had been chosen." }
        }
      ]
    },
    {
      id: "sep9",
      date: "2025-09-09",
      hebrew_date: "ט\"ז באלול התשפ\"ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Yishai Fleisher", "Menachem Spitz", "Shlomo Ben Tzvi"],
      total_speaker_turns: 347,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and hostages",
          details: { he: "טליה מרכוס וחנני פייגין הקריאו את התפילות לשלום הפצועים, השבויים והחטופים ולחיילי צה\"ל. טליה הוסיפה: \"בתפילה שלא נגיד את זה שוב בישיבה הבאה\".", en: "Talia Marcus and Hanani Feigin read the prayers for the wounded, the captives and hostages, and for IDF soldiers. Talia added: \"praying we won’t have to say this again at the next meeting.\"" }
        },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "טליה מרכוס על מצוות ביכורים. היא שאלה מדוע נפגעו דווקא הבכורות במכה הקשה ביותר, והביאה את הרב סולוביצ’יק ב\"על זמן חירותנו\": בכורי מצרים נחשבו יותר מאחיהם ואף קיבלו פי שניים אוכל, וכשה’ פוגע בהם הוא אומר שאין זו דרכנו — אצלנו הבכור החזק אינו לוקח יותר אלא נותן יותר, ועומד בראש פירמידה הפוכה שבה החזק משרת. מכאן לפסוק המסיים, \"ושמחת בכל הטוב... אתה והלוי והגר אשר בקרבך\": הטוב צריך להגיע לכל חלקי העם. היא סיימה באיחול שחברי המועצה יהיו משרתי ציבור הנותנים מעצמם, ושכשם שהביכורים מסמנים את סוף יציאת מצרים כך ישובו החטופים והחיילים.", en: "Talia Marcus on the commandment of first fruits. She asked why it was specifically the firstborn who suffered the harshest plague, and brought Rabbi Soloveitchik in \"On Repentance and Freedom\": Egypt’s firstborn were held above their siblings and even received double food, and in striking them God says this is not our way: among us the strong firstborn does not take more but gives more, standing at the head of an inverted pyramid in which the strong serve. Hence the closing verse, \"and you shall rejoice in all the good... you and the Levite and the stranger in your midst\": the good must reach every part of the people. She closed by wishing that council members be public servants who give of themselves, and that just as the first fruits mark the end of the exodus, so the hostages and soldiers return." }
        },
        { num: 3, he: "עדכוני פתיחת שנת הלימודים - אמיר בן גל", en: "School-year opening update: Amir Ben Gal",
          details: { he: "אמיר בן גל הציג את עצמו בישיבתו הראשונה כמנהל אגף החינוך, שבוע לאחר שהחל רשמית בתפקיד בתום חפיפה עם קודמו יוסי: תושב ירושלים, נשוי פלוס ארבעה, כ-20 שנה בחינוך; גדל באפרת מכיתה ה’ עד י\"ב, לימד ב\"עשה חיל\" לפני כ-15 שנה, עבר לישיבת \"מקור חיים\" בכפר עציון לשש שנים, יצא לשליחות חינוכית-קהילתית בת שנתיים בפילדלפיה, וניהל ישיבה בבית שמש חמש שנים. בסקירת פתיחת שנת הלימודים הצביע על האתגר המרכזי — כוח אדם: גיוס צוות וגם שימורו. מגמת הירידה במספר התלמידים נמשכת זו השנה השלישית-רביעית, וכיתה א’ השנה היא המחזור הקטן ביותר; עם זאת נפתח מחדש גן שנסגר לפני שנה, כך שמספר הגנים עלה. מנהלי בתי הספר נותרו בתפקידם למעט אלומים, שם נבחרה צורית רוזנבלט לניהול כשבועיים לפני תחילת השנה בעוד הזכות לשוב שמורה לקודמה.", en: "Amir Ben Gal introduced himself at his first meeting as head of the education department, a week after formally starting the job following a handover with his predecessor Yossi: a Jerusalem resident, married with four children, nearly 20 years in education; he grew up in Efrat from fifth grade through twelfth, taught at Ose Chayil some 15 years ago, moved to the Mekor Chaim yeshiva in Kfar Etzion for six years, spent two years on an educational and community posting in Philadelphia, and ran a yeshiva in Beit Shemesh for five years. Reviewing the opening of the school year he identified staffing as the central challenge, both recruiting teachers and keeping them. The decline in total pupil numbers is now in its third or fourth year, and this year’s first grade is the smallest cohort; against that, a kindergarten closed a year ago was reopened, so the number of kindergartens rose. School principals stayed in post except at Alumim, where Tzurit Rosenblatt was chosen to lead some two weeks before the year began, her predecessor retaining the right to return." }
        },
        { num: 4, he: "דו\"ח כספי המתנ\"ס ופרידה מיצחק בדנר", en: "Community-center financial report and farewell to Yitzhak Bednar",
          details: { he: "יצחק בדנר סיים את תפקידו כמנהל המתנ\"ס ב-31 באוגוסט ועבר לנהל את המרכז הקהילתי בפסגת זאב; הוא הוזמן להציג את הדוח הכספי כדי \"להשאיר שולחן נקי\". הדוח הוצג בידי רואת החשבון מירי, הבקרית הכספית של מחוז ירושלים, לצד פייגי, מנהלת הכספים של המתנ\"ס, שהכינה אותו. חוות דעת רואה החשבון לשנת 2024 הייתה חלקה, ללא הסתייגויות. הנכסים השוטפים הסתכמו ב-₪6.2 מיליון — מהם כ-₪3 מיליון מזומנים וכ-₪3 מיליון חייבים — הרכוש הקבוע ב-₪1.6 מיליון נטו לאחר פחת, וההתחייבויות השוטפות ב-₪2.8 מיליון. סך הנכסים נטו עמד על ₪3.4 מיליון, מתוכם קרן מתקנים שהגיעה בסוף 2024 ל-₪770 אלף — קרן שהוקמה בעקבות החלטה לייעד חלק מההכנסות לתחזוקה, אחרי שבעבר \"הלך כל הכסף על הדשא\". הישיבה נקטעה באמצע ההצגה בשל אזעקה.", en: "Yitzhak Bednar finished as director of the community centre on 31 August and moved to run the community centre in Pisgat Ze’ev; he was invited to present the financial report so as to \"leave a clean desk.\" The report was presented by Miri, the Jerusalem district financial controller and a CPA, alongside Faigy, the community centre’s finance manager, who had prepared it. The auditor’s opinion for 2024 was clean, with no reservations. Current assets totalled ₪6.2M (some ₪3M in cash and ₪3M in receivables), fixed assets ₪1.6M net of depreciation, and current liabilities ₪2.8M. Net assets stood at ₪3.4M, including a facilities fund that reached ₪770K at the end of 2024, a fund created after a decision to earmark part of the income for maintenance, following years when \"all the money went on the lawn.\" The meeting was interrupted mid-presentation by a siren." }
        },
        { num: 5, he: "אישור פרוטוקול ישיבת 22.7.25", en: "Approval of July 22 protocol",
          details: { he: "אושר. אבי חדידה נמנע בנימוק \"לא הייתי כאן, אבל למרות שעקבתי\"; שאר הנוכחים הצביעו בעד. רמ\"ט המועצה ציין שזה \"הפרוטוקול הכי מהיר שאושר מאז\".", en: "Approved. Avi Hadida abstained, explaining \"I wasn’t here, though I did follow it\"; the other members present voted in favour. The mayor’s chief of staff noted it was \"the fastest protocol approval we’ve had.\"" }
        },
        { num: 6, he: "תב\"ר 927 - 12K ש\"ח מזהירות בדרכים", en: "TaBaR 927: ₪12K from Road Safety Authority",
          details: { he: "תב\"ר בסך ₪15 אלף לפעילות בטיחות בדרכים בבתי הספר — ₪12 אלף מהרשות הלאומית לבטיחות בדרכים ועוד ₪3 אלף מאצ’ינג מהתקציב הרגיל. כל בית ספר מקבל כאלף שקלים ומקיים פעילות. אושר פה אחד.", en: "A ₪15K capital budget for road-safety activity in the schools, ₪12K from the National Road Safety Authority plus ₪3K of matching from the regular budget. Each school receives about a thousand shekels and runs an activity. Approved unanimously." }
        },
        { num: 7, he: "תב\"ר 928-111508 - קייטנות חופש קיץ", en: "TaBaR 928-111508: summer camp funding",
          details: { he: "תב\"ר של ₪111 אלף ממשרד המדע ללא מאצ’ינג, הכולל שתי תוכניות: קייטנת מדעים המתקיימת בדרך כלל בחנוכה (כ-₪40 אלף) ויתרה של כ-₪61 אלף המחולקת לבתי ספר לפי הגשת תוכניות — בית הספר מבצע, מגיש חשבונית ומקבל החזר, כך שהכסף אינו \"נשאר באוויר\". אביטל כהן הצביעה נגד: הקייטנה קולטת 40 תלמידים לכל היותר והרישום הוא \"כל הקודם זוכה\" — \"זה אחד אוכל את השני במהירות של ההרשמה, זה גועל נפש. אם אי אפשר את כולם אז לא רוצה בכלל\". המנכ\"לית השיבה שמשרד המדע הבין שהרשויות אינן רוצות סלקציה ולכן מאפשר לצרף תקציב נוסף. אושר ברוב קולות, עם קולה של כהן נגד.", en: "A ₪111K capital budget from the Science Ministry with no matching requirement, covering two programmes: a science camp usually held over Chanukah (about ₪40K) and a remaining ₪61K distributed to schools that submit proposals: the school runs the activity, submits an invoice and is reimbursed, so the money does not \"sit in the air.\" Avital Cohen voted against: the camp takes 40 pupils at most and registration runs first-come-first-served: \"one devours the next at the speed of registration, it’s revolting. If we can’t take everyone, I don’t want it at all.\" The director-general replied that the ministry had understood authorities do not want to run a selection and is therefore allowing additional budget to be attached. Passed by majority, with Cohen’s vote against." }
        },
        { num: 8, he: "עדכוני ראש המועצה", en: "Mayor updates",
          details: { he: "ראש המועצה דיווח על אזעקה חריגה מכלי טייס שאירעה יום קודם, שבה הנחיות פיקוד העורף בזמן אמת \"לא היו מדויקות שלא לומר לא נכונות\". לאחר תחקיר מול פיקוד העורף הובהר הנוהל: באזעקת כלי טיס מאויש-מרחוק או בלתי מאויש אין התראה מקדימה — מי שנמצא שניות ממרחב מוגן נכנס אליו, ומי שלא, שוכב על הרצפה וידיו על ראשו. ההמתנה היא 10 דקות מהאזעקה האחרונה שנשמעה, ויש סיכוי לאזעקה נוספת תוך דקות משום שכלי טיס אינו נע במסלול ידוע כמו טיל בליסטי. הודעת הסיום של פיקוד העורף מתפרסמת רק כשהאירוע הסתיים בכל רחבי הארץ ולכן עשויה לאחר בחצי שעה, ובינתיים המועצה מוציאה הודעה בערוצים שלה.", en: "The mayor reported an unusual aircraft-alert siren the previous day, in which Home Front Command’s real-time instructions were \"inaccurate, not to say wrong.\" After a review with the Home Front Command the procedure was clarified: an alert for a remotely piloted or unmanned aircraft comes with no advance warning: anyone seconds from a protected space goes in, and anyone who is not lies on the floor with hands over their head. The wait is ten minutes from the last siren heard, and a further siren is possible within minutes because an aircraft does not follow a known trajectory as a ballistic missile does. The all-clear is published only once the event has ended countrywide and so may lag by half an hour, with the council issuing its own notice in the meantime." }
        }
      ]
    },
    {
      id: "sep30",
      date: "2025-09-30",
      hebrew_date: "ח' בתשרי התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין (ראש המועצה נעדר)", en: "Regular Council Meeting (Mayor absent)" },
      attendance_count: 9,
      absent: ["Avital Cohen", "Dovi Shefler (Mayor)"],
      total_speaker_turns: 354,
      chaired_by: "tzuri-dotan",
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and hostages",
          details: { he: "הישיבה התקיימה בהיעדרו של ראש המועצה וצורי דותן ניהל אותה. הוא פתח באיחולי החלמה מהירה לפצועי הפיגוע שאירע באותו יום בצומת אלח’דר ולחייל תושב אפרת שנפצע בעזה — חנני פייגין נקב בשמו לתפילה, גבריאל יצחק בן דבורה מלכה, ושם המשפחה לא נמסר. טליה מרכוס הקריאה את התפילה לשלום השבויים והחטופים והוסיפה \"אמן שזו באמת הפעם האחרונה\", וחנני פייגין הקריא את \"מי שברך\" לחיילי צה\"ל ולכוחות הביטחון.", en: "The meeting took place in the mayor’s absence, chaired by Tzuri Dotan. He opened with wishes for a swift recovery for those wounded in the attack that day at the Al-Khader junction and for an Efrat resident serving in Gaza who had been wounded; Hanani Feigin gave his name for the prayer, Gavriel Yitzchak ben Dvora Malka, the family name withheld. Talia Marcus read the prayer for captives and hostages, adding \"amen that this really is the last time,\" and Hanani Feigin read the Mi Sheberach for IDF soldiers and the security forces." }
        },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "הגזבר שרון הורוביץ, שהתבקש לשאת דברי תורה שעתיים קודם לכן, דיבר לקראת יום כיפור על סתירה לכאורה בספר דברים: מצד אחד \"לא יישא פנים ולא ייקח שוחד\" — כלומר, אי אפשר לעשות עוונות, לבקש סליחה שלא מכל הלב ולחזור לסורנו, ואי אפשר \"לשחד\" את הקדוש ברוך הוא במצווה קטנה או בהתנדבות — ומצד שני ברכת כהנים: \"יישא ה’ פניו אליך וישם לך שלום\". הוא הביא את תשובת הגמרא במסכת ברכות: מן התורה חובת ברכת המזון חלה רק על שובע (\"ואכלת ושבעת וברכת\"), ואילו ישראל קיבלו על עצמם לברך כבר על כזית או כביצה — הרבה פחות משיעור שובע — ובזכות אותו הידור מצווה הקדוש ברוך הוא עובר על מידותיו ונושא לנו פנים.", en: "Treasurer Sharon Horowitz, asked to give the teaching only two hours earlier, spoke ahead of Yom Kippur on an apparent contradiction in Deuteronomy: on one hand \"He shows no favour and takes no bribe\" (meaning one cannot sin, apologise half-heartedly and return to the same ways, and one cannot \"bribe\" God with a small mitzvah or a bit of volunteering) and on the other the priestly blessing, \"may the Lord lift His face toward you and grant you peace.\" He brought the Talmud’s answer in tractate Berachot: biblically the obligation to say grace after meals applies only on being satisfied (\"you shall eat and be satisfied and bless\"), yet Israel took it upon themselves to bless over as little as an olive’s or an egg’s worth, far short of satiety, and in merit of that stringency God sets aside His own measure and shows us favour." }
        },
        { num: 3, he: "הצגת \"אפרת בקליק\" - הקניון הדיגיטלי של אפרת", en: "Presentation: \"Efrat BeClick\" - Efrat's digital marketplace",
          details: { he: "טובית לייכטר, מנהלת המחלקה לקידום ורישוי עסקים (בתפקיד מנובמבר, כשנה), וגידי פייטן, יועץ אסטרטגי ארגוני המלווה את המועצה כשלוש-ארבע שנים, הציגו את \"אפרת בקליק\" — קניון דיגיטלי ואפליקציה לעסקים המקומיים. לדברי לייכטר אפרת היא הרשות הראשונה בארץ שמקימה פרויקט מסוג זה. המיזם נבנה בעקבות שני סקרים — אחד בקרב הקהל המקומי ואחד בקרב בעלי עסקים — שהעלו שעסקים רבים, חלקם ותיקים, אינם מוכרים מספיק ולא הספיקו להפוך דיגיטליים גם אחרי הקורונה, ולכן אינם נגישים ללקוחות שכבר נמצאים כאן. המיזם מומן במסגרת מענק של משרד הפנים שבו זכתה המועצה בשני פרויקטים — תוכנית המראה כלכלית וארגונית, וזה. הוצג סרטון קצר של האפליקציה, ובסוף המצגת הופיע ברקוד להורדה. ללא הצבעה.", en: "Tovit Leichter, head of the business promotion and licensing department (in post since November, nearly a year), and Gidi Paytan, an organisational strategy consultant who has worked with the council for three or four years, presented \"Efrat BeClick\", a digital marketplace and app for local businesses. Leichter said Efrat is the first local authority in Israel to build such a project. It grew out of two surveys, one among local residents and one among business owners, which found that many businesses, some long-established, are not sufficiently known and had not gone digital even after the Covid period, leaving them inaccessible to customers already living here. It was funded through an Interior Ministry grant under which the council won two projects: an economic and organisational growth plan, and this. A short video of the app was shown, with a download QR code at the end of the presentation. No vote." }
        },
        { num: 4, he: "עדכון תקציב 2025 - קיצוץ ל-137,790,000 ש\"ח", en: "2025 Budget Update: cut to ₪137,790,000",
          details: { he: "הסעיף השנוי ביותר במחלוקת בישיבה. בעקבות פגישת עבודה במשרד הפנים בראשות מנהלת המחוז, רו\"ח תמי נאסה, נדרשה המועצה להתאים את תקציב 2025 כלפי מטה. הגזבר הסביר שאפרת מתקשה שלא באשמתה לסגור את הפער בין הכנסות להוצאות: ההכנסות העצמיות דלות, ובעלי העסקים ביישוב מעטים ואינם עתירי ארנונה כבנקים או הייטק. לאחר הפגישה אף נשלח מכתב הדורש להעלות ארנונה ב-10% נוספים מעבר למה שכבר אושר — דרישה שמנהלת המחוז קיבלה שאינה באה בחשבון כעת, גם אם אחריה אפרת עדיין לא הייתה מגיעה לרמת גוש עציון. בפועל קוצצה מסגרת התקציב השוטף מ-₪138,660 אלף ל-₪137,790 אלף, הפחתה של ₪870 אלף: הכנסות מותנות ממשרדי הממשלה הוערכו מחדש כלפי מטה, הכנסות משנים קודמות הועלו ב-₪200 אלף, והוצאות המים הוגדלו ב-₪400 אלף. הגזבר ציין שמשרד הפנים לחץ למשוך כספים מקרנות הפיתוח לתקציב השוטף — מהלך חוקי שהמועצה מעדיפה להימנע ממנו, משום שיפגע ביכולתה לממן פיתוח חד-פעמי. מסגרת האשראי לזמן קצר תתואם ותוארך בשנה. ההצבעה הייתה אחת המעטות שבהן נחלקה המליאה: 5 בעד (צורי דותן, חנני פייגין, אריאלה פרי, מנחם שפיץ, ישי פליישר), 2 נגד (שלמה בן צבי, אבי חדידה) ו-2 נמנעים (דנה שפיגל, טליה מרכוס).", en: "The most contested item of the meeting. Following a working meeting at the Interior Ministry chaired by district director Tami Nasa CPA, the council was required to revise the 2025 budget downward. The treasurer explained that Efrat struggles through no fault of its own to close the gap between income and expenditure: self-generated income is thin, and the town’s businesses are few and not arnona-rich like banks or hi-tech. After the meeting a letter even demanded a further 10% arnona rise beyond what had already been approved, a demand the district director accepted was not viable now, even though after it Efrat would still not reach Gush Etzion’s level. In practice the operating budget was cut from ₪138,660K to ₪137,790K, a reduction of ₪870K: conditional income from government ministries was re-estimated downward, prior-year income was raised by ₪200K, and water costs increased by ₪400K. The treasurer noted that the Interior Ministry had pressed the council to draw on development funds for the operating budget, legal, but something the council prefers to avoid because it would erode its capacity to fund one-off development. The short-term credit line is to be aligned and extended by a year. The vote was one of the few in which the plenum split: 5 in favour (Tzuri Dotan, Hanani Feigin, Ariella Perry, Menachem Spitz, Yishai Fleisher), 2 against (Shlomo Ben Tzvi, Avi Hadida) and 2 abstentions (Dana Spiegel, Talia Marcus)." }
        },
        { num: 5, he: "אישור פרוטוקול ישיבת מועצה שלא מן המניין (25.9.25)", en: "Approval of Sep 25 extraordinary meeting protocol",
          details: { he: "הצבעה על אישור פרוטוקול ישיבת הזום שלא מן המניין מ-25.9. חנני פייגין מסר שלא קיבל את הפרוטוקול המתוקן בעקבות הערה ששלח, ונוצר ויכוח האם ההערה אכן הוטמעה. הוצע לדחות את ההצבעה לישיבה הבאה; במקום זאת הוחלט לחזור לסעיף בהמשך הישיבה לאחר בירור.", en: "A vote on approving the protocol of the extraordinary Zoom meeting of 25 September. Hanani Feigin said he had not received the corrected version following a comment he had sent, and a dispute arose over whether the correction had in fact been incorporated. Deferring the vote to the next meeting was proposed; instead it was decided to return to the item later in the sitting once the matter was clarified." }
        },
        { num: 6, he: "אישור הצטרפות לתוכנית \"ערים בריאות\"", en: "Joining the \"Healthy Cities\" program",
          details: { he: "אפרת מצטרפת לרשת \"ערים בריאות\" של ארגון הבריאות העולמי. המנכ\"לית הסבירה שהמועצה כבר פתחה בשנה האחרונה מרכז לבריאות הנפש ותוכניות לקידום בריאות, ושהחברות ברשת פותחת ערוץ להעברת משאבים. דמי ההצטרפות — ₪2,000 חד-פעמיים. נציג המועצה ברשת יהיה אבי רומנו, מנהל תחום הבריאות. לשאלת אריאלה פרי כיצד למועצה יש גישה לנתוני בריאות הוסבר שאין לה; משרד הבריאות מעביר נתונים מצרפיים בלבד, בלי פרטים מזהים. אושר פה אחד. מיד לאחר ההצבעה עזב מנחם שפיץ את הישיבה.", en: "Efrat joins the World Health Organisation’s \"Healthy Cities\" network. The director-general explained that the council had already opened a mental-health centre and health-promotion programmes over the past year, and that membership opens a channel for resources to flow. The joining fee is ₪2,000, one-off. The council’s representative will be Avi Romano, who heads its health portfolio. Asked by Ariella Perry how the council has access to health data, it was explained that it does not; the Health Ministry passes on aggregate figures only, with no identifying details. Approved unanimously. Menachem Spitz left the meeting immediately after the vote." }
        },
        { num: 7, he: "אישור שינוי מורשי חתימה", en: "Change of authorized signatories",
          details: { he: "שני עדכונים טכניים בעקבות חילופי אנשים: בבית ספר עשה חיל הוחלפה המזכירה, ונעמי מור מחליפה את מרים סילבר; ובאלומים, לאחר שנטעיה פרומן יצא לשנת שבתון, נכנסת המנהלת החדשה צורית רוזנבלט במקומו. אושר פה אחד.", en: "Two technical updates following personnel changes: at the Ose Chayil school the secretary has changed, with Naomi Mor replacing Miriam Silber; and at Alumim, after Nata’ya Fruman went on a sabbatical year, the incoming principal Tzurit Rosenblatt takes his place. Approved unanimously." }
        },
        { num: 8, he: "אישור תמר שרייגר ליו\"ר ועדת תחבורה ותנועה", en: "Tamar Schreiger as chair of the Transportation & Traffic Committee",
          details: { he: "ועדת התחבורה נותרה ללא יו\"ר ואיש מחברי המועצה לא ביקש את התפקיד, ולכן הובאה המלצת ראש המועצה למנות את תמר שרייגר, תושבת אפרת שהסכימה לקחת זאת על עצמה. צורי דותן אמר שאינו מכיר אותה, וחנני פייגין שאל מי היא; אריאלה פרי אישרה שמדובר בתושבת שהסכימה לקחת את הוועדה. אושר פה אחד.", en: "The transport committee had been left without a chair and no council member sought the role, so the mayor’s recommendation was brought: to appoint Tamar Schreiger, an Efrat resident willing to take it on. Tzuri Dotan said he did not know her and Hanani Feigin asked who she was; Ariella Perry confirmed she is a resident who had agreed to take the committee. Approved unanimously." }
        },
        { num: 9, he: "אישור פרוטוקול ישיבת מועצה שלא מן המניין (חזרה)", en: "Approval of Sep 25 protocol (returning to the item)",
          details: { he: "חזרה לסעיף 5. הערתו של חנני פייגין הוכנסה לפרוטוקול בעל פה, ודנה שפיגל הוסיפה הערה משלה — שבישיבה ההיא התבקש שהנסיעה תלווה במעטפת דוברות והסברה בישראל ומול התושבים, שאחרת היא מתייתרת; חנני פייגין ציין שבפועל היו שלושה פוסטים ושני ראיונות. הפרוטוקול אושר ברוב קולות בכפוף לתיקון. בהמשך הציעה טליה מרכוס לקיים ישיבות זום ב-Teams, שבו יש תמלול אוטומטי; יונתן מרקוס העיר שהתמלול מבוסס בינה מלאכותית וחנני פייגין הוסיף שבכל מקרה צריך לעבור עליו, \"יש הרבה תיקונים\".", en: "A return to item 5. Hanani Feigin’s comment was entered into the protocol orally, and Dana Spiegel added one of her own: that at that meeting it had been asked that the trip be accompanied by a communications and advocacy effort both in Israel and toward residents, without which it is pointless; Hanani Feigin noted that in the event there had been three posts and two interviews. The protocol was approved by majority subject to the correction. Talia Marcus then proposed holding Zoom meetings on Teams instead, which has automatic transcription; Yonatan Marcus noted the transcription is AI-generated and Hanani Feigin added that it would need reviewing anyway: \"there are a lot of corrections.\"" }
        },
        { num: 10, he: "תב\"ר 929 - מערכות LPR לשערי היישוב", en: "TaBaR 929: LPR (license-plate recognition) systems at settlement gates",
          details: { he: "תב\"ר של ₪90 אלף ממשרד הביטחון לתוספת מערכות LPR (זיהוי לוחיות רישוי) בשערי היישוב. חנני פייגין הסביר את הרקע: ועדת הביטחון הסיטה את המיקוד מנתיבי חדירה מסביב לאפרת אל השערים עצמם, ובמקביל לשיפור מערך האבטחה והעלאת שכר המאבטחים נבחנו אמצעים טכנולוגיים. מערכת ראשונה נוסתה בש.ג. הצפוני ונכשלה; ניסוי עם חברה שנייה הצליח, המערכת נרכשה והותקנה, ובמקביל הגיש אגף הביטחון תב\"ר למשרד הביטחון שאושר. ייחודה של המערכת, לדבריו, שמעבר לקריאת המספר והשוואתו לרשימות לבנות ושחורות היא מבחינה גם בלילה בין לוחית לבנה לצהובה ומתריעה לשומר בשער; פייגין ביקש שההתראה תגיע גם למוקד וגם לטלפון של השומר כגיבוי. אבי חדידה הקפיד שבפרוטוקול ייכתב \"פה אחד\" ולא \"ברוב קולות\", והנוסח תוקן בהתאם.", en: "A ₪90K capital budget from the Defence Ministry for additional LPR (licence-plate recognition) systems at the town’s gates. Hanani Feigin gave the background: the security committee had shifted its focus from infiltration routes around Efrat to the gates themselves, and alongside improving the guard force and raising guards’ pay, technological measures were examined. A first system was trialled at the northern gate and failed; a trial with a second company succeeded, the system was bought and installed, and in parallel the security department filed a capital-budget request with the Defence Ministry, which was approved. What makes the system distinctive, he said, is that beyond reading the number and checking it against white and black lists, it also distinguishes at night between a white plate and a yellow one and alerts the guard at the gate; Feigin asked that the alert also reach the control centre and the guard’s phone as backup. Avi Hadida insisted the protocol record \"unanimous\" rather than \"by majority,\" and the wording was corrected accordingly." }
        },
        { num: 11, he: "עדכוני ראש המועצה", en: "Mayor updates (delivered by deputy)",
          details: { he: "בהיעדר ראש המועצה הסעיף הוקדש בפועל לדוח ביקורת תלוי ועומד. המנכ\"לית הבהירה שמשרד הפנים מחייב לדון בו בוועדת הביקורת ובמליאה מיד, ולא עד סוף השנה, בעוד המבקרת החדשה נכנסת לתפקידה רק באוקטובר אחרי החגים. אבי חדידה, יו\"ר ועדת הביקורת, מסר שסיכם עם ראש המועצה להציג את הדוח בישיבת נובמבר, ובמהלך הדיון עלה שנותרו אצלו שני דוחות משנת 2024 שטרם נדונו כלל. המנכ\"לית הציעה שאם לא תתכנס הוועדה בזמן, יציג חדידה את הדוח ישירות במליאה. הישיבה ננעלה בברכת גמר חתימה טובה.", en: "In the mayor’s absence this item was in practice given over to an outstanding audit report. The director-general made clear that the Interior Ministry requires it to be discussed in the audit committee and the plenum now, not by year’s end, while the new auditor only takes up her post in October after the holidays. Avi Hadida, who chairs the audit committee, said he had agreed with the mayor to present the report at the November meeting, and in the course of the discussion it emerged that two reports from 2024 were still sitting with him entirely undiscussed. The director-general suggested that if the committee does not convene in time, Hadida present the report directly to the plenum. The meeting closed with wishes for a good sealing of the year." }
        }
      ]
    },
    {
      id: "nov4",
      date: "2025-11-04",
      hebrew_date: "י\"ג חשוון התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Menachem Spitz", "Talia Marcus"],
      total_speaker_turns: 312,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחללים החטופים", en: "Prayer for wounded, fallen, and hostages",
          details: { he: "ראש המועצה פתח בציון שאין עוד צורך להתפלל לשובם של החטופים אלא רק להשבת החללים, ושלקראת הישיבה הוכן נוסח תפילה אחר. בהיעדרה של טליה מרכוס הקריא חנני פייגין את שתי התפילות: \"אב הרחמים\" להבאת הנופלים לקבר ישראל, ו\"מי שברך\" לחיילי צה\"ל. ראש המועצה הוסיף שהוא מקווה שגם את התפילה הזאת לא יידרשו לומר בישיבה הבאה.", en: "The mayor opened by noting that it is no longer necessary to pray for the hostages’ return, only for the return of the fallen, and that a different text had been prepared for this meeting. In Talia Marcus’s absence, Hanani Feigin read both prayers: \"Father of mercy,\" for the fallen to be brought to burial in Israel, and the Mi Sheberach for IDF soldiers. The mayor added that he hoped this prayer too would not be needed at the next meeting." }
        },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "אריאלה פרי נשאה את דבר התורה (בדרך כלל נושא אותו ראש המועצה). לאחר סקירה של אירועי פרשת וירא היא התמקדה בפסוק \"ותאמר שרה צחוק עשה לי אלוקים כל השומע יצחק לי\". בעקבות הרב קוק ב\"אורות הקודש\" הציגה את הצחוק כתגובת הנפש הפוגשת סתירה בין הגבול לאין-סוף — לא לעג, אלא התפרצות של דבר שאינו ניתן לעיגון שכלי. היא שאלה מדוע פנה ה’ לאברהם ולא לשרה ישירות, והשיבה בעקבות חז\"ל שצחוקה אינו חטא אישי אלא שלב במעבר מהבטחה למימוש; ומכאן ששמו של יצחק מנציח דווקא את רגע הספק — \"האמונה האמיתית איננה ביטול הספק, אלא היכולת לקדש אותו\".", en: "Ariella Perry gave the Torah teaching, a task that usually falls to the mayor. After surveying the events of Parashat Vayera she focused on the verse \"And Sarah said, God has made laughter for me; everyone who hears will laugh with me.\" Following Rav Kook in Orot HaKodesh, she presented laughter as the soul’s response on meeting a contradiction between the finite and the infinite, not mockery, but the eruption of something the mind cannot anchor. She asked why God addressed Abraham rather than Sarah directly, and answered, following the sages, that her laughter was no personal sin but a stage in the passage from promise to fulfilment; hence Isaac’s name memorialises precisely the moment of doubt: \"true faith is not the abolition of doubt but the ability to sanctify it.\"" }
        },
        { num: 3, he: "היכרות עם המבקרת החדשה - נעה דניאל", en: "Introduction of the new auditor: Noa Daniel",
          details: { he: "נעה דניאל הוצגה כמבקרת המועצה החדשה, לאחר תקופה ארוכה שבה לא כיהן מבקר — ליקוי שצוין בדו\"ח משרד הפנים. היא נכנסה לתפקיד ב-21.10.2025, וכבר בשבועיים הראשונים קיימה עם אבי חדידה, יו\"ר ועדת הביקורת, דיון בשניים משלושה דוחות שהמתינו לה ביום כניסתה; השלישי נועד לדיון ואישור בישיבת 2 בדצמבר. היא תיארה את סדר עבודתה: סקר סיכונים בסיסי, היכרות עם המועצה ועם עבודת המבקר הקודם, ואז שני מסלולים — מעקב אחר תיקון ליקויים שכבר אותרו, וביקורת בנושאים שטרם נבדקו; לשאלת שלמה בן צבי על לוח זמנים השיבה שדוח ביקורת אינו נכתב בחודש וחצי. צורי דותן הדגיש שבעבר התקבלו דוחות על אירועים משלוש שנים קודם לכן — \"למה זה מוצג לי עכשיו?\" — וביקש ביקורת רלוונטית שאפשר להפיק ממנה לקחים מיידיים, והוסיף ש\"תמיד יש מה לבקר ותמיד יש מה להשתפר\".", en: "Noa Daniel was introduced as the council’s new auditor, after a long stretch with no auditor at all, a deficiency flagged in an Interior Ministry report. She took up the post on 21 October 2025, and within her first fortnight had already gone through two of the three reports waiting on her desk with Avi Hadida, who chairs the audit committee; the third was set for discussion and approval at the 2 December meeting. She outlined her plan of work: a basic risk survey, getting to know the council and what her predecessor had done, and then two tracks: following up on deficiencies already identified, and auditing areas he had not touched. Asked by Shlomo Ben Tzvi about timetables, she replied that an audit report cannot be written in six weeks. Tzuri Dotan stressed that in the past reports had arrived covering events three years earlier, \"why is this being shown to me now?\" and asked for audits relevant enough to act on immediately, adding that \"there is always something to audit and always something to improve.\"" }
        },
        { num: 4, he: "אישור עבודה נוספת של נעה דניאל (קריית ארבע-חברון)", en: "Approval of Noa Daniel's additional work (Kiryat Arba-Hebron)",
          details: { he: "נעה דניאל משמשת במקביל גם כמבקרת מועצת קריית ארבע-חברון. על פי הדין נדרש אישור המליאה לעבודה נוספת של עובד בכיר, והסעיף אישר רשמית את החזקת שני התפקידים בו-זמנית. אושר פה אחד.", en: "Noa Daniel also serves as auditor for the Kiryat Arba-Hebron council. The law requires plenum approval for additional employment by a senior officer, and this item formally approved her holding both posts at once. Approved unanimously." }
        },
        { num: 5, he: "אישור פרוטוקול ישיבת מועצה 9.9.25", en: "Approval of Sep 9 meeting protocol",
          details: { he: "חנני פייגין העלה הסתייגות לגבי אופן רישום הפרוטוקול כאשר שני חברים מדברים בו-זמנית: במקרה אחד נקטע משפטו של דובר באמצע כדי לשבץ את דברי המפריע, כך ששני המשפטים יצאו בלתי מובנים. ראש המועצה השיב שלשם כך נשלח הפרוטוקול לחברים מראש, וביקש שכל תיקון יישלח במייל למזכירה אוריטל. אבי חדידה הציע פתרון אחר: \"שפשוט לא ניכנס אחד לשני בדברים\". אושר.", en: "Hanani Feigin raised a reservation about how the protocol records two members speaking at once: in one place a speaker’s sentence had been broken mid-way to insert the interrupter’s words, leaving both sentences unintelligible. The mayor replied that this is exactly why the draft is circulated in advance, and asked that corrections be emailed to Orital, the secretary. Avi Hadida offered a different remedy: \"we could just not talk over each other.\" Approved." }
        },
        { num: 6, he: "אישור פרוטוקול ישיבת מועצה 30.9.25", en: "Approval of Sep 30 meeting protocol",
          details: { he: "אישור הפרוטוקול של ישיבת 30 בספטמבר — הישיבה שבה שהה ראש המועצה בחו\"ל וצורי דותן ניהל במקומו. התעורר בלבול קצר משום שבספטמבר התקיימו שתי ישיבות מועצה (25.9 ו-30.9) ואחת מהן כבר אושרה בעבר; ראש המועצה הבהיר שההצבעה הנוכחית נוגעת ל-30.9 בלבד. אושר.", en: "Approval of the protocol of the 30 September sitting, the meeting the mayor missed while abroad, chaired in his place by Tzuri Dotan. Brief confusion arose because September had held two council meetings (25 and 30 September) and one had already been approved; the mayor clarified that this vote concerned 30 September only. Approved." }
        },
        { num: 7, he: "הצבעה על חברי ועדת רווחה נוספים", en: "Additional welfare committee members",
          details: { he: "אושרו פה אחד שישה חברים נוספים לוועדת הרווחה של המועצה, ובהם יעל כץ ואלישבע אטלו.", en: "Six additional members were approved unanimously for the council’s welfare committee, among them Yael Katz and Elisheva Atalo." }
        },
        { num: 8, he: "חוק עזר היטל שמירה - הארכה ל-2026-2029 בתעריף ₪13.18 למ\"ר", en: "Shmira levy by-law extension 2026–2029 at ₪13.18/m²",
          details: { he: "הארכת תוקפו של חוק עזר היטל השמירה מ-1.1.2026 עד 31.12.2029, בתעריף הקיים של ₪13.18 למ\"ר צמוד מדד. ראש המועצה הציג זאת כמתן אופק: בהצבעה הזאת המועצה מתחייבת בפני עצמה ובפני התושבים שלא להעלות את אגרת השמירה עד סוף 2029 — כבר שנה לתוך הקדנציה הבאה — מעבר להצמדה שהחוק מחייב, ובמקביל לשמור על רמת הביטחון ואף לשפר את סד\"כ כוח האדם בשערים. לשאלת ישי פליישר מה הקשר בין מטראז’ לשמירה הוסבר שבראשית הדרך נגבתה אגרה קבועה ליחידת דיור, ושמשרד הפנים חייב מעבר לשיטת המטראז’ כמו בארנונה; במעבר ודאה המועצה שהתעריף למטר יניב בדיוק את אותו סכום, לא פחות ולא יותר. פליישר טען שחלוקה לפי נפשות הגיונית יותר. אושר פה אחד.", en: "An extension of the shmira-levy by-law from 1 January 2026 to 31 December 2029 at the existing rate of ₪13.18 per square metre, index-linked. The mayor framed it as giving residents a horizon: with this vote the council binds itself and the public not to raise the shmira levy before the end of 2029, already a year into the next term, beyond the indexation the law requires, while maintaining and even improving the manpower at the gates. Asked by Yishai Fleisher what floor area has to do with shmira, it was explained that the levy was originally a flat charge per housing unit, and that the Interior Ministry mandated a shift to an area-based method as with arnona; at the changeover the council verified that the per-metre rate would yield exactly the same total, neither more nor less. Fleisher argued that a per-person split would make more sense. Approved unanimously." }
        },
        { num: 9, he: "אישור שמונת נציגי הציבור (לבחירת רב לאפרת)", en: "Approval of 8 public representatives (for the chief rabbi selection)",
          details: { he: "תהליך בחירת רב לאפרת. אסיפת הבחירה מונה 24 חברים: 4 נציגי המועצה, 8 נציגי השר לשירותי דת ו-8 נציגי ציבור. ראש המועצה מסר שהנושא \"הלך לישון\" בחודשים האחרונים ושהתחושה היא ששס מוכנה כעת לדחוף אותו קדימה לאחר שהרדימה אותו, בוודאי עם פרישתה מהממשלה. בעקבות פנייה פומבית לציבור הציעו את עצמם 50 מועמדים, שהגישו קורות חיים וטפסים, ומתוכם נבחרים כל הנציגים. המועצה מצידה מציעה לשר שמונה שמות ומבקשת שיאשר אותם כנציגיו: יואל טחובר (תמר), אירית שרף (רימון), הרב שוקי רייך (גפן), פרדי אליה (דקל), שרה טסלר (זית), מוריה בן דוד (דגן) ונתנאל דיין (תמר). ארבעת נציגי המועצה שאושרו בהצבעה קודמת טרם אושרו על ידי השר. אושר פה אחד.", en: "The process of choosing a rabbi for Efrat. The electing assembly numbers 24: four council representatives, eight representatives of the minister for religious services, and eight public representatives. The mayor said the matter had \"gone to sleep\" in recent months and that the sense now is that Shas is willing to push it forward after having let it lie, certainly since leaving the government. Following a public call, 50 candidates put themselves forward with CVs and forms, and all the representatives are drawn from them. The council for its part proposes eight names to the minister and asks him to confirm them as his representatives: Yoel Tachover (Tamar), Irit Sharaf (Rimon), Rabbi Shuki Reich (Gefen), Freddy Eliya (Dekel), Sara Tessler (Zayit), Moria Ben David (Dagan) and Netanel Dayan (Tamar). The four council representatives approved in an earlier vote have still not been confirmed by the minister. Approved unanimously." }
        },
        { num: 10, he: "תב\"ר 930 - רכישת זכויות למבנה קומת המועצה", en: "TaBaR 930: purchase of rights for the council-floor building",
          details: { he: "רכישת הזכויות במבנה שבו ממוקמת קומת המועצה — כ-890–900 מ\"ר — בסכום של ₪826,000, לאחר משא ומתן שנמשך מספר שנים והוריד את המחיר ממיליון ומשהו. המשמעות: הקומה עוברת לבעלות המועצה, שתחדל לשלם דמי שכירות אך תמשיך לשלם דמי ניהול לחברת הניהול של המבנה. אבי חדידה ציין שהוא התנגד למהלך בזמנו, ושלמה בן צבי העיר שהמחיר \"ממש זול\". אושר פה אחד.", en: "Purchase of the rights to the building housing the council floor, some 890–900 m², for ₪826,000, after a negotiation spanning several years that brought the price down from over a million. The effect: the floor becomes council property, so it stops paying rent, though it will continue paying management fees to the building’s management company. Avi Hadida noted that he had opposed the move at the time, and Shlomo Ben Tzvi remarked that the price was \"really cheap.\" Approved unanimously." }
        },
        { num: 11, he: "עדכוני ראש המועצה - מורדות הזית", en: "Mayor updates: Mordot HaZayit project",
          details: { he: "הדיון הארוך והמשמעותי ביותר בישיבה. פרויקט מורדות הזית אושר רשמית לשיווק, אך מיד לאחר מכן הודיע משרד השיכון שחסרים לו ₪200 מיליון לפיתוח התשתיות — ומבחינתו, אם יש בעיה, אפשר לעזוב את זה. בחודש ספטמבר שלחה המועצה מכתב הדורש שתוך 30 יום יועבר הפרויקט לידיה, כך שהיא תשמש יזם יחד עם רמ\"י והמנהל האזרחי במקום משרד השיכון. מטרת המכתב, לדברי ראש המועצה, הייתה כפולה: להראות שהמועצה רצינית, ולאלץ את המשרד להציע פתרונות. המהלך זעזע את המשרד, שבא לפגישות כדי להסביר מדוע כדאי להישאר איתו. מבדיקות המועצה עולה שעבודה דרך רמ\"י עשויה להכניס כ-₪80 מיליון לרשות עבור מבני ציבור ותשתיות. ההחלטה הסופית תלויה בפגישה מתוכננת עם מנכ\"ל משרד השיכון. בעקבות כל זה נדחה מועד עליית חוברות המכרז מ-15.9 ל-15.11. בדיון נחלקו הדעות: אבי חדידה הזהיר ש\"זו טעות גדולה מאוד — זה יכול להביא אותנו לחדלות פירעון\", ביקש שהנושא יובא לדיון נפרד עם כל ההיבטים, וטען שכל עוד הדרישה משמשת כשוט מול המשרד היא בסדר, אך נטילת הפרויקט בפועל היא \"אוי ואבוי\"; צורי דותן גרס את ההפך — שהמהלך דורש אומץ, ושארבע או חמש מועצות קודמות ויתרו מחוסר אומץ על שטחי המרכז המסחרי בגוש עציון. חנני פייגין העיר שכל מי שמוכר היום דירות בפרויקט הוא מקים קבוצות רכישה שאינו יכול להתחייב, משלא זכה עדיין בדבר.", en: "The longest and most consequential discussion of the meeting. The Mordot HaZayit project was formally approved for marketing, but immediately afterwards the Housing Ministry announced it was ₪200M short for infrastructure development, and as far as it was concerned, if there was a problem the thing could simply be dropped. In September the council sent a letter demanding that within 30 days the project be transferred to it, so that it would act as developer together with the Israel Lands Authority and the Civil Administration in place of the ministry. The letter had two purposes, the mayor said: to show the council was serious, and to force the ministry to put solutions on the table. It shook them, and they came to meetings to explain why Efrat should stay with them. The council’s own analysis suggests that working through the Lands Authority could bring in some ₪80M for public buildings and infrastructure. The final decision rests on a scheduled meeting with the Housing Ministry director-general. As a result the date for the tender booklets slipped from 15 September to 15 November. Opinion was divided: Avi Hadida warned that \"this is a very big mistake, it could drive us into insolvency,\" asked that the matter be brought for a separate debate covering every aspect, and argued that while the demand works as leverage against the ministry it is fine, but actually taking the project on would be disastrous. Tzuri Dotan took the opposite view, that the move takes courage, and that four or five previous councils, lacking it, gave up the commercial-centre land in Gush Etzion. Hanani Feigin observed that anyone currently selling apartments in the project is forming purchase groups and cannot commit to anything, having won nothing yet." }
        }
      ]
    },
    {
      id: "dec2",
      date: "2025-12-02",
      hebrew_date: "י\"ב כסלו התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 11,
      total_speaker_turns: 671,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחללים והחטופים", en: "Prayer for the wounded, fallen, and hostages",
          details: {
            he: "טליה מרכוס הקריאה תפילה למען הבאת החללים לקבר ישראל, בנוסח שהמליץ עליו הרב בצלאל דניאל. חנני פייגין הוסיף שזה נוסח שפרסמה הרבנות, וקרא את התפילה לשלום חיילי צה\"ל.",
            en: "Talia Marcus recited a prayer for bringing the fallen to burial in Israel, in a formula recommended by Rabbi Bezalel Daniel. Hanani Feigin clarified that this is the formula published by the rabbinate, and then recited the prayer for the welfare of IDF soldiers."
          }
        },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: {
            he: "ראש המועצה דובי שפלר נשא דברי תורה על פרשת וישלח, בפרט על מותה של רחל וקבורתה \"בדרך אפרתה היא בית לחם\". הוא דן בשאלה אם קבר רחל של ימינו הוא באמת קבר רחל, ובמסורת של מאות שנים של תפילה במקום.",
            en: "Mayor Dovi Shefler delivered a Torah teaching on parshat Vayishlach, focusing on Rachel's death and burial \"on the way to Ephrath, which is Bethlehem.\" He explored the question of whether the modern Rachel's Tomb is authentic, and discussed the centuries-old tradition of prayer at the site."
          }
        },
        { num: 3, he: "אישור פרוטוקול ישיבת מועצה 4.11.25", en: "Approval of Nov 4, 2025 protocol",
          details: {
            he: "אושר פה אחד. צורי דותן ואביטל כהן נעדרו מהישיבה המקורית, וטליה מרכוס לא השתתפה בהצבעה.",
            en: "Approved unanimously by those who had been present at the original meeting. Tzuri Dotan and Avital Cohen had been absent from that meeting; Talia Marcus did not participate in this vote."
          }
        },
        { num: 4, he: "אישור תאריכי ישיבות המועצה לשנת 2026", en: "Approval of 2026 council meeting dates",
          details: {
            he: "ראש המועצה הודיע שישיבת התקציב נדחתה משבועיים, מ-23.12 ל-6.1.2026. חנני פייגין הזכיר שהעיקרון הוא: יום שלישי הראשון של כל חודש לועזי. ראש המועצה ביקש שמי שיש לו בר/בת מצווה או חתונה — זו ההזדמנות לערער על תאריך. צורי דותן הצטרף לישיבה במהלך ההצבעה. אושר פה אחד.",
            en: "Mayor announced that the budget meeting was postponed by two weeks, from Dec 23 to Jan 6, 2026. Hanani Feigin noted the standing principle: first Tuesday of each Gregorian month. Mayor invited members with bar/bat mitzvah or wedding conflicts to object now rather than later. Tzuri Dotan joined the meeting during this vote. Approved unanimously."
          }
        },
        { num: 5, he: "אישור 3 דוחות בקרה: דוח מבקר 22-23 / דוח מבקר 23-24 / דוח משרד הפנים 2024", en: "Approval of 3 audit reports (auditor 22-23, auditor 23-24, Interior Ministry 2024)",
          details: {
            he: "אבי חדידה, יו\"ר ועדת ביקורת, הציג שלושה דוחות. (1) דוח משרד הפנים 2024 — הליקוי העיקרי היה שלמועצה לא היה מבקר, וזה תוקן. (2) דוח 2022-23 — כלל המלצה שנויה במחלוקת של ועדת הביקורת למניעת קיזוזי חובות לספקים מול חובות ארנונה, בניגוד לדעת המבקרת. ההצבעה הסתיימה 7-4 לטובת ההמלצה — וראש המועצה הצביע נגד. (3) דוח 2023 על מלאי — הסתבר שהמחשבים ש\"נמכרו\" היו מחשבים שאינם שמישים שניתנו בתרומה.",
            en: "Avi Hadida, audit committee chair, presented three reports. (1) Interior Ministry 2024: the main finding was that the council had no auditor; this was fixed. (2) Auditor's report 2022-23: included a contested committee recommendation against offsetting supplier debts against unpaid property tax, contradicting the auditor's opinion. The 7-4 vote sided with the committee, and the Mayor voted against. (3) 2023 audit on inventory: clarified that the \"computers sold\" were non-functional donated machines, not council inventory."
          }
        },
        { num: 6, he: "חידוש מסגרת חח\"ד בסך 5,500,000 ש\"ח לשנת 2026", en: "Renewal of ₪5.5M credit facility for 2026",
          details: {
            he: "הגזבר שרון הורוביץ הסביר שמדובר במסגרת אשראי לזמן קצר (חשבון חובה דביטורי) שצריך לחדש כל שנה וחצי במכרז. הפעם בנק מזרחי הציע את התנאים הטובים ביותר (פריים מינוס 0.2%), אפילו טוב יותר מבנק לאומי. חנני פייגין שאל אם המועצה מוודאת שהמינוס תמיד נמצא בחשבון הזול ביותר. אושר פה אחד.",
            en: "Treasurer Sharon Horowitz explained this is a short-term credit facility (overdraft) that must be re-tendered every 18 months. Mizrahi Bank offered the best terms (prime minus 0.2%), below Leumi's offer. Hanani Feigin asked whether the council ensures the overdraft is always held in the cheapest account. Approved unanimously."
          }
        },
        { num: 7, he: "חוק עזר עירוני לאגרת ביוב והיטל ביוב לשנת 2026", en: "Municipal sewage by-law for 2026",
          details: {
            he: "סעיף שהוסף לסדר היום בתחילת השבוע. ראש המועצה הסביר: חברת \"מי שמש\" (תאגיד הביוב של בית שמש) זכתה במכרז ארצי לסלילת קו חדש שייקח את הביוב של אפרת וגוש עציון לטיפול בבית שמש, במקום בכפר עציון. הקו כבר נסלל, אך החוזה טרם נחתם. בינתיים מחדשים את החוק הקיים. אושר פה אחד.",
            en: "Item added to the agenda mid-week. Mayor explained: \"Mei Shemesh\" (Beit Shemesh water/sewage corporation) won a national tender to lay a new pipeline that will route Efrat and Gush Etzion's sewage to a Beit Shemesh treatment facility instead of the current Kfar Etzion plant. The pipeline is already being laid, but the contract is not yet signed. Meanwhile, the existing by-law is being extended. Approved unanimously."
          }
        },
        { num: 8, he: "מפעל הפיס", en: "Mifal HaPais (national lottery allocations)",
          details: {
            he: "בפגישה שקיימו ראש המועצה, יפה והגזבר במפעל הפיס התגלו שני דברים: (1) למעלה ממיליון ש\"ח מאישור 2022 שכבים שם בלי שנמשכו — כי לא הוגשו הניירות הסופיים. הניירות הוגשו עתה. (2) מפעל הפיס מציע מקדמה של 1.84 מיליון ש\"ח לצמצום גירעון המועצה (שמוערך ב-5.1 מיליון). חנני פייגין שאל: \"כמה דברים כאלה עוד יש שאנחנו לא יודעים עליהם?\" ישי פליישר נזכר במקרה דומה בחברון. נדרשת החלטת מליאה לקבלת המקדמה.",
            en: "A meeting at Mifal HaPais surfaced two things: (1) over ₪1M from a 2022 approval was sitting unclaimed because final paperwork was never filed; the paperwork has now been submitted. (2) The lottery is offering an advance of ₪1.84M to reduce the council's deficit (estimated at ₪5.1M). Hanani Feigin asked, \"How many other such things are there that we don't know about?\" Yishai Fleisher recalled a similar case in Hebron: apartments bought in the 1990s that had been forgotten. A council resolution is required to receive the advance."
          }
        },
        { num: 9, he: "תב\"רים (תקציבי פיתוח)", en: "Capital expenditure budgets (TaBaRs)",
          details: {
            he: "אושרו 8 תב\"רים: (840) שיקום כבישים 270K — נמנע: צורי; (873) חניון מול הבריכה 280K (במקור היה מיועד לריבוד, השתנה לחניה); (919) שיקום צנרת ישן/חדש 2.4M; (931) תוכניות מניעת התמכרויות 167K; (572) מרכז ספורט 39.1M; (809) פעולות למען קהילות 838K; (932) מוגנות 120K; ו-1.84M ממפעל הפיס לצמצום הגירעון. חלק מהתב\"רים אושרו ברוב קולות, חלקם פה אחד.",
            en: "Eight capital budgets were approved: (840) road rehabilitation ₪270K, abstain: Tzuri; (873) parking lot opposite the pool ₪280K (originally for repaving, repurposed for parking); (919) pipe rehabilitation old/new ₪2.4M; (931) addiction-prevention programs ₪167K; (572) sports center ₪39.1M; (809) community-actions support ₪838K; (932) protection ₪120K; and ₪1.84M from Mifal HaPais to reduce the deficit. Some passed unanimously, some by majority."
          }
        },
        { num: 10, he: "אישור נציגי ועדת הנהגת הורים בוועדת חינוך", en: "Approval of parent representatives on the education committee",
          details: {
            he: "צורי דותן הציג חמישה נציגי הנהגת הורים חדשים: ברכה באך (אלומים), מרים שייר (עשה חיל), חגית זיידמן (אורות עציון בנות), ציפי בן צבי (אורות עציון בנים), וגיתית פטנקי (אפרת בתנופה). אביטל כהן ציינה שגיתית הייתה יו\"ר בעבר. אבי חדידה לא השתתף בהצבעה (עזב את הישיבה זמנית). אושר פה אחד.",
            en: "Tzuri Dotan presented five new parent-association reps: Bracha Bach (Alumim), Miriam Shaer (Aseh Chayil), Hagit Zeidman (Orot Etzion Banot), Tzipi Ben Tzvi (Orot Etzion Banim), and Gitit Patinki (Efrat Btenufa). Avital Cohen noted Gitit had previously chaired the committee. Avi Hadida had stepped out and did not vote. Approved unanimously."
          }
        },
        { num: 11, he: "נתוני יתרות קרנות", en: "Reserve fund balance review",
          details: {
            he: "חנני פייגין ושלמה בן צבי ביקשו שקיפות לפני אישור התקציב. הנתונים שהוצגו: סך כל הקרנות 16,154,000 ש\"ח, מתוכם 3,682,000 משוריינים לפרויקטים, נותרו 12,472,000 ש\"ח פנויים (נכון ל-20.11.2025). הגזבר הסביר שבמשך 5-6 שנים האחרונות הועברו לתקציב השוטף רק כספי קרנות ביוב. הביטוי \"הכסף האמיתי מתחבא בקרנות\" (חנני) — הגזבר ענה שאם משתמשים בקרנות זה רשום בספרים. אין דרישה להחלטה.",
            en: "Hanani Feigin and Shlomo Ben Tzvi requested transparency before approving the budget. Figures presented: total reserves ₪16,154,000, of which ₪3,682,000 is earmarked, leaving ₪12,472,000 unencumbered (as of Nov 20, 2025). Treasurer explained that over the past 5–6 years, only sewage-reserve funds have been transferred to the operating budget. Hanani: \"the real money is hidden in the reserves and we want it shown transparently.\" Treasurer: every shekel transferred is recorded by council resolution. No vote required."
          }
        },
        { num: 12, he: "דיון בנושא חוות עיטם (לבקשת מנחם ואבי)", en: "Discussion on Eitam Farm (requested by Menachem and Avi)",
          details: {
            he: "מנחם שפיץ ואבי חדידה ביקשו את הדיון. ראש המועצה הציג את מצב החווה: יהודה שרבף עלה לחווה ב-2022. כיום בחווה: כ-11 משפחות, ישיבה לבחורי שמינית (כ-15), מדרשת בנות אחרי שירות (~17), בית מדרש על הגבעה הצפונית, בריכה, מאות דונמים של חקלאות, דיר עם 100-150 ראש כבשים ועיזים, מבנה לחתונות והפנינג בקיץ. המבנים נמצאים בגבעה המזרחית, הצפונית ובמרכז החווה. הוצגו דאגות לגבי בנייה ללא היתר, אך לא נדרשה הצבעה.",
            en: "Menachem Spitz and Avi Hadida requested the discussion. Mayor presented the farm's status: Yehuda Sherbaf moved up in 2022; today the farm hosts ~11 families, a pre-army yeshiva (~15 students), a women's midrasha (~17), a beit midrash on the northern hill, a swimming pool, hundreds of dunams of agriculture, 100–150 sheep and goats, and a building used for weddings and summer events. Structures are spread across the eastern hill, northern hill, and central farm area. Concerns about unpermitted construction were raised but no vote was taken."
          }
        },
        { num: 13, he: "עדכוני ראש מועצה", en: "Mayor updates",
          details: {
            he: "הדיון העיקרי היה על משבר המים בשכונת תמר. בימי שישי בין 13:00 ל-16:00 לחץ המים יורד מ-4.5 ל-1 אטמוספירות. מהנדס המים אברהם בלאו טען שבזמן בניית תמר, דגן ומזרח הזית היה ברור שצריך להקדים בניית בריכת מים נוספת, אך הוחלט לאכלס קודם כי \"מורדות הזית אוטוטו\". ראש המועצה הביע תסכול: \"אתה כמהנדס מים אישרת למועצה לקחת סיכון, אתה המומחה, לא המועצה.\" אבי חדידה ומנחם שפיץ הציגו נתונים סותרים על מצב המים בעבר.",
            en: "The main discussion was the water crisis in the Tamar neighborhood. On Fridays between 1:00–4:00 pm, water pressure drops from 4.5 to 1 atmospheres. Water engineer Avraham Blau's theory: when Tamar, Dagan, and East Zayit neighborhoods were built, a new reservoir was supposed to be built first, but the decision was made to populate them first because \"Mordot HaZayit was just around the corner.\" Mayor expressed frustration: \"As the water engineer you let the council take the risk, you are the expert, not the council.\" Avi Hadida and Menachem Spitz offered competing recollections of past water conditions."
          }
        }
      ]
    },
    {
      id: "jan6",
      date: "2026-01-06",
      hebrew_date: "י\"ז טבת התשפ\"ו",
      title: { he: "ישיבת מועצה שלא מן המניין - אישור תקציב 2026", en: "Extraordinary Council Meeting - 2026 Budget Approval" },
      attendance_count: 8,
      absent: ["Tzuri Dotan", "Hanani Feigin", "Shlomo Ben Tzvi"],
      total_speaker_turns: 179,
      agenda: [
        { num: 1, he: "אישור תקציב המועצה לשנת 2026", en: "Approval of the 2026 council budget (₪144,258,000)",
          details: {
            he: "ישיבה שלא מן המניין שעיקרה אישור התקציב. ראש המועצה פתח בהודעה: זה התקציב השלישי תוך שנה ותשעה חודשים. גידול של 20% מ-2023 ל-2026. דגש משמעותי על שיפור פני העיר (אגף שפע). יעד אסטרטגי: הגדלת הכנסות עסקיות — כיום רק 3% מארנונה מגיע מעסקים. הגזבר נשא דברי תורה והודיע שתקציב 2025 הסתיים בלי גירעון ובלי שימוש בקרנות. אבי חדידה הצביע נגד, וטען שלא הוזמן לישיבת ההכנה. ראש המועצה: \"כל חבר מועצה שלא משקיע זמן בתקציב, מאכזב אותי.\" מנחם שפיץ הצביע בעד אך העלה שאלות על הוצאות תיירות (64K לייעוץ על גבי 5M כבר מושקעים) ואמות המים. שלושה חברים נעדרו: צורי דותן, חנני פייגין (במילואים), שלמה בן צבי. אושר ברוב 7-1.",
            en: "Extraordinary session devoted to budget approval. Mayor opened by noting this is the third budget in 21 months. Total: ₪144,258,000, up 20% since 2023. Major emphasis on city-beautification (Shefa department). Strategic goal: grow business-tax revenue (currently only 3% of property-tax). The Treasurer delivered a Torah teaching and announced that 2025 ended without a deficit and without drawing on reserves. Avi Hadida voted against, saying he had not been invited to the executive prep meeting. Mayor: \"Any council member who does not invest time in the budget disappoints me.\" Menachem Spitz voted for, but raised concerns about tourism spending (an additional ₪64K consultant fee on top of ₪5M already invested) and the Roman aqueducts. Three members absent: Tzuri Dotan, Hanani Feigin (reserve duty), Shlomo Ben Tzvi. Passed 7–1."
          }
        }
      ]
    },
    {
      id: "feb3",
      date: "2026-02-03",
      hebrew_date: "ט\"ז שבט התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Tzuri Dotan", "Avi Hadida", "Avital Cohen", "Menachem Spitz"],
      total_speaker_turns: 300,
      agenda: [
        { num: 1, he: "אישור פרוטוקול ישיבת התקציב 6.1.26", en: "Approval of the Jan 6 budget meeting protocol",
          details: {
            he: "הפרוטוקול נשלח באותו יום בצהריים. תיקונים אפשריים יתקבלו עד שבועיים קדימה. חנני פייגין הודיע שכבר מצא טעות אחת. ההצבעה הסתיימה: 5 בעד (אריאלה, טליה, דנה, דובי, ישי), נמנע אחד (חנני — לא היה בישיבה המקורית), שלמה בן צבי הצהיר \"לא משתתף\". יונתן מרקוס, רמ\"ט המועצה, הסביר את ההבדל: \"נמנע זה אין לי דעה. לא משתתף זה לא הייתי. יש משמעות לנמנע כי זה יכול להפיל החלטות.\"",
            en: "Protocol was sent earlier that day. Corrections welcomed within two weeks. Hanani Feigin said he had already found one error. Vote result: 5 in favor (Ariella, Talia, Dana, Dovi, Yishai); 1 abstain (Hanani, he wasn't at the original meeting); Shlomo Ben Tzvi explicitly chose \"not participating.\" Chief of staff Yonatan Marcus explained the distinction: \"Abstain means I have no opinion. Not participating means I wasn't there. Abstain has consequences: it can defeat a motion.\""
          }
        },
        { num: 2, he: "אישור ההנחה בארנונה לנכים", en: "Disability discount on property tax (per amendment 20)",
          details: {
            he: "תיקון 20 לחוק ההסדרים במשק. שינויים: (א) ההנחה ניתנת גם מעל גיל 18 אם הילד נשאר רשום בכתובת; (ב) הוסרה דרישה להוכחת גמלת ילד נכה מביטוח לאומי; (ג) ניתן לקבל הנחה עבור יותר מילד נכה אחד; (ד) חל גם על משפחות אומנה. שלמה בן צבי שאל מי מממן — ראש המועצה ענה: \"רק הרשות. המדינה לא שמה שקל.\" יפה שטרית העריכה את כלל ההנחות בארנונה במועצה ב-4 מיליון ש\"ח לשנה (לא תוספת — זה כבר קיים). אושר פה אחד.",
            en: "Amendment 20 to the National Economy Arrangements Law. Changes: (a) discount extends past age 18 if the child remains registered at the address; (b) National Insurance \"disabled child\" allowance no longer required as proof; (c) discount can be claimed for more than one disabled child; (d) extended to foster families with disabled children. Shlomo Ben Tzvi asked who pays. Mayor: \"Only the local authority. The state doesn't put in a shekel.\" CEO Yaffa Shetrit estimated all property-tax discounts in Efrat at roughly ₪4M/year (this is not new spending, it already exists). Approved unanimously."
          }
        },
        { num: 3, he: "מדיניות עמדות פרטיות לטעינת רכב חשמלי", en: "Private EV charging-station policy",
          details: {
            he: "מסמך מדיניות שניסחה רחל המהנדסת, על בסיס הצעת מדיניות ארצית. במרכז הדיון: הצעה להגביל את משך החנייה בעמדת טעינה פרטית בשטח ציבורי ל-8 שעות. חנני פייגין התנגד — \"זה עלול ליצור סכסוכי שכנים\" (שכן יצלם, ישלח, יבקש קנס). אריאלה פרי הקשתה: \"איך אתה מנגיש את ההחלטה הזאת לתושב הפשוט, דובר האנגלית?\" יפה: \"אנחנו ניתן הדרכה לכל מי שמגיע.\" דנה שפיגל ערערה על יכולת הפיקוח של אגף הנדסה. בסופו של דבר נמחקה הגבלת 8 השעות. אושר 6-1 (נמנע: שלמה בן צבי).",
            en: "Policy document drafted by Rachel the council engineer, based on a national draft policy. Core debate: a proposed 8-hour limit on private EV-charging stations on public ground. Hanani Feigin objected: \"it could create neighbor disputes\" (one neighbor photographs another and reports them for revenge). Ariella Perry pressed: \"How are you making this decision accessible to the ordinary English-speaking resident?\" CEO Shetrit: \"We'll give guidance to anyone who comes in.\" Dana Spiegel questioned engineering department's enforcement capacity. The 8-hour clause was dropped before the vote. Passed 6–1 (abstain: Shlomo Ben Tzvi)."
          }
        },
        { num: 4, he: "תב\"רים: 572, 934, 935, 936", en: "TaBaRs 572, 934, 935, 936",
          details: {
            he: "ארבעה תב\"רים אושרו פה אחד: (572) מרכז ספורט/בריכה; (934) מצלמות ומרכיבים טכנולוגיים — דנה שאלה אם ההצבעה צריכה להגיע למצלמות; (935) הצטיידות מסגרות חינוך מיוחד ומתי\"א — כסף צבוע שהגיע פר ציוד; (936) שיפור מוכנות לחירום.",
            en: "Four capital budgets passed unanimously: (572) sports center/pool; (934) cameras and technology components; Dana asked if the vote needed to be on the cameras specifically; (935) special-education and resource-center equipment, earmarked funding received per equipment unit; (936) emergency-readiness improvements."
          }
        },
        { num: 5, he: "עדכוני ראש מועצה", en: "Mayor updates",
          details: {
            he: "מספר עדכונים: (1) פעילות שלג שתוכננה — בוטלה כי תנאי מזג האוויר לא איפשרו לצאת לשטח; (2) דיון על תביעה ייצוגית נגד חברת חשמל בעניין פיצויים, שהוכרה כייצוגית — שלקחה כשנתיים, ובסופה נדרשת הכרעה של השר או של בית המשפט; (3) עדכוני פעולות נוספות וגיוס מענקים.",
            en: "Several updates: (1) a planned snow-readiness exercise was canceled because conditions didn't permit field operations; (2) a discussion of a class-action lawsuit against the Israel Electric Corporation regarding compensation; the action took about two years and was certified as a class action, awaiting ministerial or court decision; (3) updates on operations and grant-raising."
          }
        }
      ]
    },
    {
      id: "jun30",
      date: "2024-06-30",
      hebrew_date: "כ״ד בסיוון תשפ״ד",
      title: { he: "ישיבת מועצה שלא מן המניין", en: "Extraordinary Council Meeting" },
      attendance_count: 9,
      absent: ["Orit Samuels", "Tamar Amar"],
      total_speaker_turns: 284,
      agenda: [
        { num: 1, he: "אישור צו הארנונה — חניון הקניון", en: "Approval of the property-tax (Arnona) order: mall parking",
          details: { he: "ישיבה חד-נושאית. אושר תעריף ארנונה חדש לחניונים מקורים שאינם למגורים (חניון קניון אפרת סנטר/בזית) בגובה 45 ש״ח למ״ר, כדי להוזיל עלויות לבעלי העסקים. אושר ברוב קולות — עודד רביבי הצביע נגד ואבי חדידה נמנע.", en: "Single-item meeting. Approved a new property-tax tariff for covered non-residential parking (the Efrat Center / Bazit mall lot) at NIS 45/sqm, to lower costs for shop owners. Approved by majority; Oded Ravivi voted against and Avi Hadida abstained." } }
      ]
    },
    {
      id: "jul9",
      date: "2024-07-09",
      hebrew_date: "ג׳ בתמוז תשפ״ד",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 10,
      absent: ["Orit Samuels"],
      total_speaker_turns: 473,
      agenda: [
        { num: 1, he: "הצגת דו״חות כספים — מינהלת אזור תעשייה 2022", en: "Industrial-zone authority financial reports (2022)",
          details: { he: "הוצגו הדו\"חות הכספיים של מינהלת אזור התעשייה לשנת 2022. הצגה בלבד, ללא הצבעה.", en: "The financial reports of the industrial zone administration for 2022 were presented. A presentation only, with no vote." } },
        { num: 2, he: "דו״ח ביקורת 2021–2022 — אבטחת מידע ופרוטוקולים", en: "Audit report 2021–2022: information security and protocols",
          details: { he: "ועדת הביקורת הציגה דו\"ח לשנים 2021–2022 בנושא אבטחת מידע ופרוטוקולים, יחד עם התייחסות הוועדה לדו\"ח. אושר פה אחד.", en: "The audit committee presented a report for 2021–2022 on information security and protocols, together with the committee’s response to it. Approved unanimously." } },
        { num: 3, he: "תב״רים", en: "Capital budgets (TaBaRs)",
          details: { he: "ארבעה תב\"רים: 881 — הגדלת תב\"ר לפיתוח וביצוע פעולות למען קהילות; 883 — פעולות לבטיחות בדרכים לשנת 2024; 886 — סיוע לרשויות לצורכי הגנה ומרכיבי ביטחון; וכן תב\"ר נוסף בסך כ-₪640 אלף שלא הופיע בסדר היום, שאושר אף הוא — צורי דותן נמנע בהצבעה עליו. שלושת הראשונים אושרו פה אחד.", en: "Four capital budgets: 881: an increase to the budget for developing and carrying out community activities; 883: road-safety activity for 2024; 886: assistance to local authorities for defence and security components; and a further budget of about ₪640K that did not appear on the agenda but was approved too, Tzuri Dotan abstaining on that one. The first three passed unanimously." } },
        { num: 4, he: "פתיחת חשבון בנק בבנק המזרחי", en: "Open a bank account at Bank Mizrahi",
          details: { he: "אושרה פה אחד פתיחת חשבון בנק בבנק המזרחי.", en: "Opening a bank account at Bank Mizrahi was approved unanimously." } },
        { num: 5, he: "אישור פרוטוקול 3.6.2024", en: "Approval of the June 3, 2024 protocol",
          details: { he: "אושר; אבי חדידה לא השתתף בהצבעה משום שנעדר מישיבת 3.6.", en: "Approved; Avi Hadida did not take part in the vote, having missed the 3 June meeting." } },
        { num: 6, he: "מינוי נציגים למועצה דתית", en: "Appoint representatives to the Religious Council",
          details: { he: "דיון על מינוי נציגי המועצה למועצה הדתית — נושא שחזר למליאה פעמים רבות בחודשים שלאחר מכן.", en: "A discussion of appointing council representatives to the religious council, a subject that returned to the plenum many times in the months that followed." } },
        { num: 7, he: "בקשת שלמה בן צבי — דיון בארנונה 2026–2029", en: "Shlomo Ben Tzvi's request: discussion of Arnona 2026–2029",
          details: { he: "שלמה בן צבי ביקש לקיים דיון מוקדם על מדיניות הארנונה לשנים 2026–2029, שנים לפני המועד שבו תידרש ההחלטה.", en: "Shlomo Ben Tzvi asked for an early discussion of arnona policy for 2026–2029, years before the decision would be required." } },
        { num: 8, he: "מינוי תושבים לחברי ועדות", en: "Appoint residents to committees",
          details: { he: "אושר ברוב קולות מינוי תושבים כחברי ועדות; אבי חדידה ושלמה בן צבי נמנעו. התקיימה גם הצבעה נפרדת על הרכב ועדה.", en: "The appointment of residents as committee members passed by majority; Avi Hadida and Shlomo Ben Tzvi abstained. A separate vote was also held on one committee’s composition." } },
        { num: 9, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "oct8",
      date: "2024-10-08",
      hebrew_date: "ו׳ בתשרי תשפ״ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Tzuri Dotan", "Avi Hadida"],
      total_speaker_turns: 914,
      agenda: [
        { num: 1, he: "תפילה לשלום החטופים", en: "Prayer for the hostages",
          details: { he: "טליה מרכוס הקריאה את התפילה לשלום החטופים.", en: "Talia Marcus read the prayer for the hostages." } },
        { num: 2, he: "אישור פרוגרמה להקמת מלון במגרש 328 בדגן", en: "Program to build a hotel on plot 328 in Dagan",
          details: { he: "מהנדס המועצה משה בן אלישע הציג פרוגרמה להקמת מלון בדגן, באזור שמעל גני אמות המים ומתחת לישיבת שיח יצחק, בעקבות המלצת יועץ התיירות ובדיקה של יועץ מלונאות. המתחם מאחד את מגרשים 8233 ו-8234 — כ-15 דונם — ומיועד ל-250 יחידות נופש, בתוספת כ-30 אחוז מהשטח למגורים וכ-1,000 מ\"ר למסחר. סך הבנוי בפרוגרמת המלון כ-77,000 מ\"ר, ופרוגרמת המגורים כ-11,000 מ\"ר.", en: "Council engineer Moshe Ben Elisha presented a programme for a hotel in Dagan, on the area above the Amot HaMayim gardens and below the Siach Yitzhak yeshiva, following a recommendation from the tourism adviser and an assessment by a hotel consultant. The site combines plots 8233 and 8234, about 15 dunams, and is designed for 250 holiday units, plus some 30 percent of the area for housing and around 1,000 m² of commercial space. The hotel programme totals roughly 77,000 m² built, and the residential programme about 11,000 m²." } },
        { num: 3, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דבר תורה לפתיחת הישיבה.", en: "An opening Torah teaching." } },
        { num: 4, he: "חכ״ל — פרויקטים ודו״ח כספי 2023", en: "Economic company (CHC): projects and 2023 financials",
          details: { he: "מנכ\"ל החברה הכלכלית הציג את פרויקטי החכ\"ל ואת הדו\"ח הכספי לשנת 2023. ללא הצבעה.", en: "The economic development corporation’s director presented its projects and the 2023 financial report. No vote." } },
        { num: 5, he: "תביעת נופי כרמים ואישור הלוואה למימון הוצאות משפט", en: "Nofei Kramim lawsuit and loan approval for legal costs",
          details: { he: "הוצג סטטוס תביעת נופי כרמים, והמליאה רשמה לפניה את העדכון וכן אישור עקרוני ללקיחת הלוואה למימון הוצאות המשפט.", en: "The status of the Nofei Karmim lawsuit was presented, and the plenum noted the update along with an in-principle approval to take a loan to finance the legal costs." } },
        { num: 6, he: "אישור פרוטוקול ישיבת 3.9.2024", en: "Approval of the Sep 3, 2024 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 7, he: "ניקיון הפארקים, גינון וכלבים משוטטים", en: "Park cleanliness, gardening and stray dogs",
          details: { he: "דיון לבקשת טליה מרכוס על ניקיון הפארקים, הגינון והכלבים המשוטטים ביישוב. ללא הצבעה.", en: "A discussion at Talia Marcus’s request on the cleanliness of the parks, the landscaping and stray dogs in the town. No vote." } },
        { num: 8, he: "החלפת מורשי חתימה — אורות עציון בנים", en: "Change of signatories: Orot Etzion Boys school",
          details: { he: "משה גוטליב נכנס כמורשה חתימה במקום צבי נאמן בבית ספר אורות עציון בנים. אושר פה אחד.", en: "Moshe Gottlieb replaces Zvi Neeman as a signatory at the Orot Etzion Boys school. Approved unanimously." } },
        { num: 9, he: "שקיפות ועדת תכנון ובנייה", en: "Transparency of the Planning & Building Committee",
          details: { he: "דיון בנוהל ההצבעות ובשקיפות של ועדת התכנון והבנייה. ללא הצבעה.", en: "A discussion of the voting procedure and transparency of the planning and building committee. No vote." } },
        { num: 10, he: "לבקשת אבי חדידה: הנחת ארנונה לחניון הקניון", en: "At Avi Hadida's request: the mall-parking Arnona discount",
          details: { he: "הנושא עלה לדיון למרות שאבי חדידה, שביקש אותו, נעדר מהישיבה; הוא חזר אליו בישיבת נובמבר.", en: "The item was taken up even though Avi Hadida, who had requested it, was absent; he returned to it at the November meeting." } },
        { num: 11, he: "ועדת הנצחה ומינוי יו״רים לוועדות", en: "Commemoration committee and committee-chair appointments",
          details: { he: "הוסמכה פה אחד ועדת ההנצחה לדון בפתיחת פרוטוקול ההנצחה. במינוי אביטל כהן ליו\"ר ועדה נמנעו מנחם שפיץ ודנה שפיגל. בנוסף אושר ברוב קולות מינוי ארבעה נציגים למועצה הדתית — שניים נגד ואחד נמנע.", en: "The commemoration committee was authorised unanimously to consider reopening the commemoration protocol. On appointing Avital Cohen as a committee chair, Menachem Spitz and Dana Spiegel abstained. In addition, the appointment of four representatives to the religious council passed by majority, two against and one abstention." } },
        { num: 12, he: "תב״רים", en: "Capital budgets (TaBaRs)",
          details: { he: "תשעה תב\"רים, כולם אושרו פה אחד: 493 — חידוש מבני ציבור; 548 — אורות עציון בנים; 773 — חווה חקלאית; 795 — הנגשת ראייה פרטנית; 823 — כיתת ותיקים; 875 — שביל הגבורה; 879; 901 — גנרטור למרכיבי ביטחון; ו-902 — הלוואת נופי כרמים.", en: "Nine capital budgets, all approved unanimously: 493: renewal of public buildings; 548: Orot Etzion Boys; 773: the agricultural farm; 795: individual visual accessibility; 823: a seniors’ classroom; 875: the Heroism Path; 879; 901: a generator for security components; and 902: the Nofei Karmim loan." } },
        { num: 13, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "nov5",
      date: "2024-11-05",
      hebrew_date: "ד׳ בחשוון תשפ״ה",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Tzuri Dotan", "Avital Cohen", "Menachem Spitz", "Dana Spiegel"],
      total_speaker_turns: 764,
      agenda: [
        { num: 1, he: "דבר תורה — שלמה בן צבי", en: "Torah teaching: Shlomo Ben Tzvi",
          details: { he: "שלמה בן צבי נשא את דבר התורה לפתיחת הישיבה.", en: "Shlomo Ben Tzvi gave the opening Torah teaching." } },
        { num: 2, he: "תפילה לשלום הפצועים והחטופים", en: "Prayer for the wounded and the hostages",
          details: { he: "הוקראה התפילה לשלום הפצועים, השבויים והחטופים.", en: "The prayer for the wounded, the captives and the hostages was read." } },
        { num: 3, he: "אישור פרוטוקול ישיבת 8.10.2024", en: "Approval of the Oct 8, 2024 protocol",
          details: { he: "אושר; אבי חדידה לא השתתף בהצבעה משום שנעדר מישיבת 8.10.", en: "Approved; Avi Hadida did not take part in the vote, having missed the 8 October meeting." } },
        { num: 4, he: "תב״רים", en: "Capital budgets (TaBaRs)",
          details: { he: "חמישה תב\"רים ביטחוניים ואחד ברישוי עסקים, כולם אושרו פה אחד: 904 — גנרטור לחמ\"לי צח\"ש; 905 — מערכת תצפית ניידת; 906 — גרור סולר לאפרת; 907 — ציוד לצח\"י אפרת; ו-908 — רפורמה ברישוי עסקים. בדיון על הגנרטורים הבהיר ראש המועצה, בתשובה לאבי חדידה, שלא מדובר בגנרטור המפעיל בניין שלם אלא בגנרטורים קטנים וניידים.", en: "Five security-related capital budgets and one on business licensing, all approved unanimously: 904: a generator for the emergency operations rooms; 905: a mobile observation system; 906: a diesel trailer for Efrat; 907: equipment for the Efrat emergency response team; and 908: business-licensing reform. During the discussion of the generators the mayor clarified, in answer to Avi Hadida, that these are not generators capable of running a whole building but small portable units." } },
        { num: 5, he: "הצגת אגף שפ״ע — אורי צדוק", en: "Sanitation & maintenance (Shafa) department presentation: Uri Tzadok",
          details: { he: "אורי צדוק, מנהל אגף שפ\"ע (שיפור פני העיר), הציג את האגף במסגרת הסבב שבו כל מנהל אגף מציג את עבודתו בפני המליאה בשנה הראשונה לקדנציה. הסקירה כיסתה את מודל העבודה של האגף ואת תקציבו. ללא הצבעה.", en: "Uri Tzadok, head of the sanitation and environment department, presented it as part of the round in which each department head presents their work to the plenum during the term’s first year. The review covered the department’s operating model and budget. No vote." } },
        { num: 6, he: "לבקשת אבי חדידה: הנחת ארנונה לחניון הקניון", en: "At Avi Hadida's request: the mall-parking Arnona discount",
          details: { he: "אבי חדידה ביקש לשוב לנושא ההנחה בארנונה לחניון הקניון בזית והסביר מדוע נמנע בהצבעת יוני: הוא ביקש שההנחה תינתן גם לתושבים ולא רק לעסקים. בדיון נמסר שסף דמי הניהול החודשיים, שעמד עד אז על ₪2,075, יעמוד מעתה על ₪1,926, ונחלקו הדעות על גודל ההנחה בפועל — ראש המועצה דיבר על ₪140–150 לחודש ואילו חדידה התעקש לבחון את התעריף למטר מרובע.", en: "Avi Hadida asked to return to the arnona discount for the Zayit mall car park and explained why he had abstained in the June vote: he had wanted the discount extended to residents and not only to businesses. In the discussion it emerged that the monthly management-fee threshold, previously ₪2,075, would now stand at ₪1,926, and opinions differed on the size of the discount in practice: the mayor spoke of ₪140–150 a month, while Hadida insisted on examining the rate per square metre." } },
        { num: 7, he: "מינוי יו״רים לוועדות", en: "Appoint committee chairs",
          details: { he: "אריאלה פרי מונתה פה אחד ליו\"ר ועדת ההנחות.", en: "Ariella Perry was appointed unanimously as chair of the discounts committee." } },
        { num: 8, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "jun3",
      date: "2024-06-03",
      hebrew_date: "כ״ו באייר תשפ״ד",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Avi Hadida", "Yishai Fleisher", "Shlomo Ben Tzvi", "Tamar Amar"],
      total_speaker_turns: 195,
      agenda: [
        { num: 1, he: "אישור פרוטוקול ישיבת 7.5.2024", en: "Approval of the May 7, 2024 protocol",
          details: { he: "אושר ברוב קולות. עודד רביבי ואורית סמואלס הגיעו לישיבה לאחר ההצבעה.", en: "Approved by majority. Oded Revivi and Orit Samuels arrived after the vote." } },
        { num: 2, he: "הצגת איגוד ערים — אורי צדוק", en: "Cities Association presentation: Uri Tzadok",
          details: { he: "אורי צדוק הציג את פעילות איגוד הערים לאיכות הסביבה. עיקר הדיון נסב על התנגדות המועצה למשרפה המתוכננת באזור.", en: "Uri Tzadok presented the work of the environmental cities association. The discussion centred on the council’s objection to the incinerator planned for the area." } },
        { num: 3, he: "דיון ושאלות בנושא ארנונה", en: "Discussion and questions on property tax",
          details: { he: "הגזבר הציג את סוגיית ההעלאה החריגה בארנונה — הסעיף היחיד שהופיע בסדר היום הרשמי של הישיבה. הוצג כדיון ושאלות בלבד, ללא הצבעה.", en: "The treasurer set out the question of the exceptional arnona increase, the only item on the meeting’s formal agenda. It was presented for discussion and questions only, with no vote." } },
        { num: 4, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "jun25app",
      date: "2024-06-25",
      hebrew_date: "י״ט בסיוון תשפ״ד",
      title: { he: "ישיבה שלא מן המניין — מינויים", en: "Extraordinary Meeting: appointments" },
      attendance_count: 9,
      absent: ["Avi Hadida", "Orit Samuels"],
      total_speaker_turns: 86,
      agenda: [
        { num: 1, he: "קביעת יו״ר לוועדות השונות", en: "Appoint chairs of the various committees",
          details: { he: "ישיבה שלא מן המניין שהוקדשה למינויים בפתח הקדנציה. נקבעו יושבי ראש לוועדות השונות; אושר ברוב קולות — 6 בעד, 2 נגד (עודד רביבי ושלמה בן צבי) ואחת נמנעת (תמר עמר).", en: "An extraordinary meeting devoted to appointments at the start of the term. Chairs were set for the various committees; approved by majority, 6 in favour, 2 against (Oded Revivi and Shlomo Ben Tzvi) and one abstention (Tamar Amar)." } },
        { num: 2, he: "מינוי חברי דירקטוריון לחכ״ל ולמתנ״ס", en: "Appoint board directors for the economic company (CHC) and community center",
          details: { he: "מונו חברי דירקטוריון לחברה הכלכלית ולהנהלת המתנ\"ס בהצבעות נפרדות. אושר ברוב קולות; עודד רביבי הצביע נגד ותמר עמר נמנעה.", en: "Board members were appointed to the economic development corporation and to the community-centre management in separate votes. Approved by majority; Oded Revivi voted against and Tamar Amar abstained." } },
        { num: 3, he: "מינוי יו״ר ועדת רפואה", en: "Appoint chair of the medical committee",
          details: { he: "יהונתן מרקוס מונה ליו\"ר ועדת הרפואה במקום ראש המועצה. אושר ברוב קולות; עודד רביבי הצביע נגד ושלמה בן צבי נמנע.", en: "Yehonatan Marcus was appointed chair of the medical committee in place of the mayor. Approved by majority; Oded Revivi voted against and Shlomo Ben Tzvi abstained." } },
        { num: 4, he: "מינוי סגן וממלא מקום ראש המועצה", en: "Appoint deputy and acting mayor",
          details: { he: "צורי דותן מונה לסגן ראש המועצה וממלא מקומו. אושר ברוב קולות — 5 בעד, 3 נגד, ובהם עודד רביבי ותמר עמר.", en: "Tzuri Dotan was appointed deputy mayor and the mayor’s stand-in. Approved by majority, 5 in favour, 3 against, including Oded Revivi and Tamar Amar." } }
      ]
    },
    {
      id: "jun25arn",
      date: "2024-06-25",
      hebrew_date: "י״ט בסיוון תשפ״ד",
      title: { he: "ישיבה שלא מן המניין — תוספת ארנונה", en: "Extraordinary Meeting: property-tax surcharge" },
      attendance_count: 10,
      absent: ["Orit Samuels"],
      total_speaker_turns: 168,
      agenda: [
        { num: 1, he: "קביעת תוספת חריגה לארנונת מגורים ועסקים", en: "Set an exceptional surcharge on residential and business property tax",
          details: { he: "אושר ברוב קולות (6 בעד, 3 נגד, נמנע 1). שלמה בן צבי, אבי חדידה ועודד רביבי הצביעו נגד; תמר עמר נמנעה. ההעלאה נדרשה לסגירת פער מול התעריף הנורמטיבי של משרד הפנים.", en: "Approved by majority (6 for, 3 against, 1 abstain). Shlomo Ben Tzvi, Avi Hadida and Oded Ravivi voted against; Tamar Amar abstained. The increase was sought to close a gap against the Interior Ministry's normative tariff." } }
      ]
    },
    {
      id: "jun25bud",
      date: "2024-06-25",
      hebrew_date: "י״ט בסיוון תשפ״ד",
      title: { he: "ישיבה שלא מן המניין — תקציב 2024", en: "Extraordinary Meeting: 2024 budget" },
      attendance_count: 10,
      absent: ["Orit Samuels"],
      total_speaker_turns: 243,
      agenda: [
        { num: 1, he: "אישור תקציב 2024", en: "Approval of the 2024 budget",
          details: { he: "אושר ברוב קולות (6 בעד, 4 נגד). עודד רביבי, תמר עמר, אבי חדידה ושלמה בן צבי הצביעו נגד. התקציב לא אושר קודם לכן בשל הבחירות. הדיון נסב גם על חלוקת תפקידים והיעדר שקיפות לטענת האופוזיציה.", en: "Approved by majority (6 for, 4 against). Oded Ravivi, Tamar Amar, Avi Hadida and Shlomo Ben Tzvi voted against. The budget had not been approved earlier because of the elections. The debate also touched on the division of roles and what the opposition called a lack of transparency." } }
      ]
    },
    {
      id: "mar31",
      date: "2024-03-31",
      hebrew_date: "כ״א באדר ב׳ תשפ״ד",
      title: { he: "ישיבת המועצה הראשונה — כינון המועצה", en: "Inaugural Council Meeting: swearing-in" },
      attendance_count: 10,
      absent: ["Orit Samuels"],
      total_speaker_turns: 22,
      agenda: [
        { num: 1, he: "פתיחת כהונת המועצה החדשה", en: "Opening of the new council's term",
          details: { he: "הישיבה הראשונה של המועצה הנבחרת. הוענקו תעודות ושי לחברי המועצה היוצאים, ובהם אברהם בן צבי, שהודה ואמר שראה חשיבות רבה בפעילות חברי המועצה. עודד רביבי פתח בהערה שלא קיבל התראה מראש על כך שיתבקש לדבר, והמליץ שהישיבות יתחילו בזמן ולא באיחור של 45 דקות; הוא הודה לחברים היוצאים ואיחל לנכנסים, בתקווה שהממשיכים יהיו פעילים בוועדות יותר מאשר בקדנציה הקודמת.", en: "The first sitting of the newly elected council. Certificates and gifts were presented to the outgoing members, among them Avraham Ben Tzvi, who in thanks said he had seen great importance in the work of council members. Oded Revivi opened by noting he had been given no advance warning that he would be asked to speak, and recommended that meetings start on time rather than 45 minutes late; he thanked the outgoing members and wished the incoming ones well, hoping that those continuing would be more active on committees than in the previous term." } },
        { num: 2, he: "דיון בנושאי תכנון ובנייה", en: "Discussion of planning and building matters",
          details: { he: "דיון פתיחה בנהלי הוועדה המקומית לתכנון ובנייה ובאופן הטיפול בהתנגדויות ובערעורים — נושא שחזר למליאה בהמשך הקדנציה, ובכלל זה דיון נפרד על שקיפות הוועדה באוקטובר 2024.", en: "An opening discussion of the local planning and building committee’s procedures and of how objections and appeals are handled, a subject that returned to the plenum later in the term, including a separate discussion of the committee’s transparency in October 2024." } }
      ]
    },
    {
      id: "apr15",
      date: "2024-04-15",
      hebrew_date: "ז׳ בניסן תשפ״ד",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 10,
      absent: ["Orit Samuels"],
      total_speaker_turns: 304,
      agenda: [
        { num: 1, he: "עדכוני יקל״ר ביטחון", en: "Security (RSO) updates",
          details: { he: "הסעיף הארוך ביותר בישיבה — כעשרים עמודי פרוטוקול. עמית יצקין, מפקד יחידת היקל\"ר (יחידת קישור לרשויות) באפרת מזה כעשר שנים, הציג את היחידה: יחידה צבאית הקיימת בכל רשות בישראל, המשמשת בחירום כזרוע מסייעת ומייעצת למועצה ומהווה את הציר האג\"מי מול הפיקוד והצבא, ובשגרה מכינה את הרשות באימונים לחירום. היחידה מונה כשבעה חיילים וחיילות והיא יחידת מילואים מלאה; יצקין עצמו שוחרר וגויס שוב בצו 8 עם פרוץ המלחמה. עיקר התדרוך הוקדש ל\"תרחיש עלטה\" — התרחיש החמור ביותר שאליו נערכת המועצה, שבו חיזבאללה פותח במהלומה אגרסיבית של ירי טילים לעבר אתרים במדינה — ולמה שנעשה עד אז בהיערכות אליו. ללא הצבעה.", en: "The longest item of the meeting, some twenty pages of protocol. Amit Yitzkin, who has commanded Efrat’s military liaison unit for about ten years, presented it: a military unit attached to every local authority in Israel, which in an emergency acts as the council’s supporting and advisory arm and its operational link to the regional command and the army, and in normal times trains the authority for emergencies. The unit numbers some seven soldiers and is entirely a reserve unit; Yitzkin had himself been discharged and recalled under emergency orders when the war began. The bulk of the briefing was given over to the \"blackout scenario\" (the most severe contingency the council is preparing for, in which Hezbollah opens an aggressive missile barrage against sites across the country) and to what had been done so far to prepare. No vote." } },
        { num: 2, he: "אישור פרוטוקול ישיבת 4.12.2023", en: "Approval of the Dec 4, 2023 protocol",
          details: { he: "אושר פה אחד בידי החברים שנכחו באותה ישיבה.", en: "Approved unanimously by the members who had attended that meeting." } },
        { num: 3, he: "אישור פרוטוקול ישיבת 1.1.2024", en: "Approval of the Jan 1, 2024 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 4, he: "אישור דובי שפלר כנציג המועצה לאשכול יו״ש", en: "Approve Dovi Shefler as the council's rep to the Judea & Samaria regional cluster",
          details: { he: "המליאה אישרה את כניסת מועצה מקומית אפרת לאשכול רשויות יהודה ושומרון ואת מינוי דובי שפלר כנציגה באשכול. אושר פה אחד.", en: "The plenum approved Efrat local council’s entry into the Judea and Samaria authorities cluster and the appointment of Dovi Shefler as its representative there. Approved unanimously." } },
        { num: 5, he: "אישור תאריכי ישיבות מועצה לשנת 2024", en: "Approve the 2024 council-meeting schedule",
          details: { he: "אושרו פה אחד תאריכי ישיבות המועצה לשנת 2024, בקביעה שהישיבות יתקיימו בימי שלישי באופן קבוע.", en: "The council meeting dates for 2024 were approved unanimously, establishing that meetings would be held on Tuesdays as a standing arrangement." } },
        { num: 6, he: "חוקי עזר — אגרה והיטל ביוב", en: "By-laws: sewage fee and levy",
          details: { he: "ועדת המשנה אישרה פה אחד את חוקי העזר — אגרת ביוב והיטל ביוב.", en: "The subcommittee approved the by-laws, the sewage fee and the sewage levy, unanimously." } },
        { num: 7, he: "תב״רים", en: "Capital budgets (TaBaRs)",
          details: { he: "רשימת התב\"רים אושרה פה אחד. בדיון הוסבר לחברים החדשים מהו תב\"ר: עודד רביבי הגדיר שתב\"ר מוכן הוא כזה שבו ידוע מאיפה הגיע הכסף, מה הסכום ולאן הוא מיועד, ונמסר שחלק גדול מתוכנית הפיתוח מאושר כתב\"רים כבר בתחילת השנה.", en: "The list of capital budgets was approved unanimously. During the discussion the new members were told what a TaBaR is: Oded Revivi defined a ready capital budget as one where it is known where the money came from, how much it is and what it is for, and it was explained that a large part of the development plan is approved as capital budgets at the start of the year." } },
        { num: 8, he: "עדכוני ראש המועצה", en: "Mayor's updates",
          details: { he: "סקירת עדכונים שוטפים של ראש המועצה.", en: "The mayor’s routine round of updates." } }
      ]
    },
    {
      id: "sep26",
      date: "2025-09-26",
      hebrew_date: "ד' תשרי התשפ\"ו",
      title: { he: "ישיבת מועצה שלא מן המניין", en: "Extraordinary Council Meeting" },
      attendance_count: 11,
      absent: [],
      total_speaker_turns: 33,
      agenda: [
        { num: 1, he: "נסיעת ראש המועצה לארה\"ב", en: "Mayor's trip to the USA",
          details: { he: "ישיבה קצרה שכונסה ביום שישי כדי לאשר את נסיעת ראש המועצה לארה\"ב במסגרת משלחת של מועצת יש\"ע, לקידום נושא הריבונות. עלות חלקה של המועצה נאמדה בכ-10,000 ש\"ח. אושר ברוב קולות (9 בעד, 2 נמנעו).", en: "A short Friday meeting convened to approve the mayor's trip to the USA as part of a Yesha Council delegation, to advance the sovereignty cause. The council's share of the cost was estimated at about ₪10,000. Approved by majority (9 for, 2 abstentions)." } }
      ]
    },
    {
      id: "jan6b",
      date: "2026-01-06",
      hebrew_date: "י\"ז טבת התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Tzuri Dotan", "Shlomo Ben Tzvi", "Menachem Spitz"],
      total_speaker_turns: 290,
      agenda: [
        { num: 1, he: "תפילה לשלום הפצועים והחללים החטופים", en: "Prayer for the wounded and the fallen/hostages",
          details: { he: "ראש המועצה פתח בתקווה לשובו של רן גואילי לקבר ישראל. טליה מרכוס הקריאה תפילה להבאת חלל לקבר ישראל (\"אב הרחמים שוכן מרומים... ויביאו מהרה לקבר ישראל\"), וחנני פייגין הקריא \"מי שברך\" לחיילי צה\"ל העומדים על משמר הארץ.", en: "The mayor opened with the hope that Ran Gvili would be brought to burial in Israel. Talia Marcus read a prayer for the return of a fallen soldier for burial, \"Father of mercy who dwells on high... may He bring them swiftly to burial in Israel\", and Hanani Feigin read the Mi Sheberach for IDF soldiers standing guard over the country." } },
        { num: 2, he: "אישור פרוטוקול ישיבת מועצה 2.12.25", en: "Approval of the Dec 2, 2025 protocol",
          details: { he: "אושר פה אחד, עם הערה אחת שנשלחה מראש בדוא\"ל. בעקבות האישור התפתח חילופי דברים קצר על אורכן של הישיבות: חנני פייגין אמר שהישיבה הקודמת \"הייתה ארוכה מדי\", הגזבר כינה זאת \"מחלה של אפרת שלא נגמרת עם השנים\", וטליה מרכוס הוסיפה שהיא \"רק מחמירה\". הוצעו שתי דרכי התמודדות — להודיע מראש שנושא נדחה לישיבה הבאה, או לא להעמיס מראש הצגות ועדכונים על סדר היום.", en: "Approved unanimously, with one correction sent in advance by email. The approval prompted a brief exchange about meeting length: Hanani Feigin said the previous sitting \"went on too long,\" the treasurer called it \"an Efrat disease that doesn’t go away with the years,\" and Talia Marcus added that it is \"only getting worse.\" Two remedies were floated: announcing in advance that an item is being held over to the next meeting, or not loading the agenda with presentations and updates in the first place." } },
        { num: 3, he: "אישור הקצאת קרקע לבית כנסת על גג גן הילדים ברחוב נחמיה", en: "Approve land allocation for a synagogue on the kindergarten roof, Nehemiah St.",
          details: { he: "המועצה אישרה בעבר הקמת בתי כנסת על גגות שלושה גני ילדים; כאן נדון הגג שברחוב נחמיה פינת דוד המלך, מול המרכז המסחרי בדקל. הפנייה הגיעה מאנשי חב\"ד, שבית הכנסת שלהם במקלט בדקל צר מלהכיל זה שנים. ההצבעה היא על עצם העברת הקרקע לוועדת ההקצאות — ועדת מקצוע של הגזבר, המנכ\"לית, היועמ\"ש והמהנדסת — שתפרסם קריטריונים, תדרוש מכל מבקש הוכחת ניהול תקין, מספר מתפללים ויכולת כלכלית לבנות, ותשוב למליאה עם המלצה. לשאלת חנני פייגין נקבע שפירוק המערכת הסולארית מהגג והעברתה לגג המבנה החדש יהיו על חשבון העמותה; פייגין ביקש להתייחס גם לאובדן ההכנסות מהמערכת בתקופת הבנייה. אריאלה פרי הצביעה נגד מתוך התנגדות עקרונית לערבוב גן ילדים עם בית כנסת. ראש המועצה השיב שבשש-שבע השנים האחרונות נכשלו כל ניסיונות איתור הקרקע בשל התנגדויות תושבים, וכאן נמצא פתרון ללא התנגדות. אושר ברוב קולות, 7 בעד מול קולה של פרי.", en: "The council had previously approved building synagogues on the roofs of three kindergartens; the roof here is at Nehemiah Street corner of David HaMelech, opposite the Dekel commercial centre. The approach came from Chabad, whose synagogue in the Dekel bomb shelter has been too small for years. The vote was on handing the land to the allocations committee (a professional body of the treasurer, director-general, legal adviser and engineer), which will publish criteria, require every applicant to show proper non-profit governance, a congregation and the financial capacity to build, and return to the plenum with a recommendation. In answer to Hanani Feigin it was established that dismantling the solar array on the roof and moving it to the new structure would be at the association’s expense; Feigin asked that lost solar income during construction also be addressed. Ariella Perry voted against, objecting in principle to mixing a kindergarten with a synagogue. The mayor replied that over the past six or seven years every attempt to find a site had failed on residents’ objections, and that here was a solution nobody opposed. Passed by majority, 7 in favour against Perry’s vote." } },
        { num: 4, he: "מרכז הספורט — הצגת מאזן ביניים כספי", en: "Sports center: interim financial balance",
          details: { he: "המליאה ביקשה בעבר לראות מאזן ביניים להפעלת מרכז הספורט, והמנכ\"לית פתחה בשורה התחתונה: המרכז והבריכה מסיימים את 2025 ביתרת עודף של כ-₪300 אלף — רווח נקי, לפני ניכוי ההשקעה ההונית — וזאת בתקופה קצרה ועם אתגרים רבים. לשאלה על הצפי לשנה הבאה השיבה אביטל כהן שב-2025 לא פעל בית הספר לשחייה וב-2026 הוא כן יפעל, ולכן צפוי גידול בהכנסות. בדיון עלו גם שאלות של רמת השירות, תמחור המנויים, והתחרות הצפויה מבריכת אלון שבות. ללא הצבעה.", en: "The plenum had asked to see an interim balance for the sports centre, and the director-general opened with the bottom line: the centre and pool end 2025 with a surplus of roughly ₪300K (net profit, before the capital investment is deducted), achieved in a short period and against many challenges. Asked about the coming year, Avital Cohen noted that the swimming school did not operate in 2025 but will in 2026, so income should grow. The discussion also touched on service levels, membership pricing, and expected competition from the Alon Shvut pool. No vote." } },
        { num: 5, he: "עדכון מועצת הנוער", en: "Youth council update",
          details: { he: "אורי שיין, יו\"ר מועצת הנוער, דיווח על פתיחת מקום מפגש פתוח לנוער ב\"מקום לצמוח\" בזית — תוצר של סקר שערכה מועצת הנוער, שאליו השיבו כרבע מבני הנוער באפרת ושבו 93% אמרו שהם זקוקים למקום לשבת בו עם חברים. הפיילוט נפתח ביום חמישי שלפני הישיבה לתקופה של חודש וחצי עד חודשיים, מצויד במשחקי קופסה, פינת קפה, ברקו וחטיפים. הציפייה הייתה שבחודש הראשון כמעט לא יגיעו בני נוער; בפועל הגיעו 20 ביום חמישי, ובמוצאי שבת נמלא המקום עד תפוסתו המלאה (30) ואף מעבר לכך. כרגע הוא פתוח בחמישי ובמוצאי שבת בלבד, ובליל שישי לכיתות י\"א–י\"ב. אבי חדידה טען שדווקא ליל שישי הוא הצורך הדחוף ביותר, כדי שהנוער לא יתכנס ברחובות ובפארקים. אריאלה פרי וחנני פייגין ביקשו לאסוף נתונים לפי שכונה ומגדר — בין היתר משום שרוב הנוער גר בשכונות הצפוניות בעוד מטה הנוער נמצא בדרום — ויונתן מרקוס הציע לחבר את היוזמה לקרן לפיתוח אפרת לגיוס תרומות. בתום הפיילוט בכוונת מועצת הנוער לבקש עוד מבנים, כוח אדם ותקציב.", en: "Ori Shein, chair of the youth council, reported the opening of an open drop-in space for teenagers at \"Makom Litzmoach\" in Zayit, the product of a survey the youth council ran, answered by about a quarter of Efrat’s teenagers, in which 93% said they needed somewhere to sit with friends. The pilot opened on the Thursday before the meeting for a month and a half to two months, equipped with board games, a coffee station, a projector and snacks. The expectation was that almost nobody would come in the first month; in fact 20 came on the Thursday, and on Saturday night the space filled to its 30-person capacity and beyond. It currently opens Thursdays and Saturday nights only, with Friday nights for eleventh and twelfth grades. Avi Hadida argued that Friday night is in fact the most urgent need, so that teenagers are not gathering in the streets and parks. Ariella Perry and Hanani Feigin asked for data by neighbourhood and gender, partly because most teenagers live in the northern neighbourhoods while the youth headquarters is in the south, and Yonatan Marcus suggested linking the initiative to the Efrat Development Fund to raise donations. At the end of the pilot the youth council intends to ask for more buildings, staff and budget." } },
        { num: 6, he: "עדכוני ראש מועצה", en: "Mayor's updates",
          details: { he: "עיקר העדכון: כ-19 יום קודם לכן קיים ראש המועצה פגישה מכרעת בארבע עיניים עם מנהלת המחוז במשרד השיכון בנושא מורדות הזית, ולדבריו \"יצא עשן לבן\" וכל דרישות המועצה נענו. התוצאה — מועצה מקומית אפרת היא שתנהל את הפרויקט, ובתוך כחצי שנה צפוי הסכם גג לאפרת. בפברואר 2026 אמור לצאת שיווק של כ-400 יחידות דיור, ויתרת כ-300 היחידות תעבור שינוי תב\"ע נקודתי שיוסיף שטחי מסחר — מהלך שמגדיל את הפרויקט מ-693 ל-850 יחידות ופורס עליהן את עלות התשתיות, במטרה להוריד את מחיר הפיתוח מ-₪800 אלף ליחידה לרמות שפויות. נמסר שתהליך התכנון יחנה באגף ההנדסה של המועצה, כך שחברי המליאה יוכלו להשפיע גם על תמהיל הדירות — ובכלל זה לדרוש שלא יהיו רק דירות גדולות, ולמדוד לפי מספר חדרים ולא לפי שטח. אבי חדידה התריע שוב שניהול השיווק בידי המועצה \"יכול להיות בכייה לדורות\" ולהביא אותה לבעיות; חנני פייגין בירך על ההישג וטען שזו ההזדמנות להגדיל אגרות והיטלים — \"לגזור קופון\" — כשהקרנות חנוקות, והגזבר מסר שהתעריף למבני ציבור צפוי לעלות מ-₪170 למטר לכ-₪260, המקסימום שכנראה יאושר. ראש המועצה אמר ש\"הרבה ימים ולילות התהפכה לי הבטן\" עד שהגיע להחלטה. בנוסף דווח על משבר המים בתמר ובזית: סקירת מצלמה בצינור שעולה מדוד המלך לזית (325 מטר) זיהתה בסביבות ה-280 מטר מה שנראה כחסם — כמויות גדולות של אבנים שהשתקעו בצינור. למחרת בלילה תוכננה הפסקת מים נוספת לפתיחת הצד השני של הצינור בכיכר דוד המלך.", en: "The main update: some 19 days earlier the mayor had held a decisive one-on-one meeting with the Housing Ministry district director about Mordot HaZayit, and in his words \"white smoke\" emerged and every council demand was met. The upshot: Efrat local council itself will manage the project, and a roof agreement for Efrat is expected within about six months. Marketing of some 400 housing units should launch in February 2026, and the remaining 300 or so will go through a targeted zoning change adding commercial space, a move that grows the project from 693 to 850 units and spreads the infrastructure cost across them, with the aim of bringing development costs down from ₪800K a unit to saner levels. Planning will sit with the council’s engineering department, so plenum members can influence the housing mix too, including insisting it is not all large apartments, and measuring by room count rather than floor area. Avi Hadida again warned that the council running the marketing \"could be a disaster for generations\" and land it in trouble; Hanani Feigin welcomed the achievement and argued this is the moment to raise fees and levies, to \"clip a coupon\", while the funds are starved, and the treasurer reported that the public-buildings rate is expected to rise from ₪170 per metre to about ₪260, probably the maximum obtainable. The mayor said that \"for many days and nights my stomach turned over\" before he reached the decision. Also reported: the water crisis in Tamar and Zayit. A camera survey of the 325-metre pipe running up from David HaMelech to Zayit found, at around the 280-metre mark, what appeared to be a blockage, large quantities of stones settled inside the pipe. A further water shutdown was planned for the following night to open the other end of the pipe at David HaMelech square." } }
      ]
    },
    {
      id: "apr14",
      date: "2026-04-14",
      hebrew_date: "כ\"ז ניסן התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Avi Hadida", "Shlomo Ben Tzvi"],
      total_speaker_turns: 69,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ישי יעקב פליישר נשא דבר תורה במוצאי יום השואה, וסיפר על מפגש עם הכתבת כריסטיאן אמנפור על משמעות דגל ישראל. ראש המועצה חיבר זאת לפרשת תזריע-מצורע.", en: "Yishai Fleisher gave a Torah teaching on the close of Holocaust Remembrance Day, recounting an encounter with journalist Christiane Amanpour over the meaning of the Israeli flag. The mayor tied it to the weekly Torah portion." } },
        { num: 2, he: "אישור פרוטוקול ישיבת המועצה מן המניין 10.3.26", en: "Approval of the Mar 10, 2026 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 3, he: "עדכוני ראש מועצה", en: "Mayor's updates",
          details: { he: "ראש המועצה סקר: המשבר סביב 'כוכב יהודה' (עליית קבוצת עמותת נחלה, שכוללת אנשים מחוות עיטם, לשלוחה בין החווה לצומת תקוע) ושחרור תושב אפרת ממעצר בית; בית הטהרה בבית העלמין כפר עציון שבנייתו הסתיימה (כ-2.15 מיליון ש\"ח דרך קרן אפרת); חפירת חלקת קבר חדשה (כ-300 מקומות, מספיק לכ-7 שנים); אישור צפוי של משרד הדתות להקמת מועצה דתית (במשותף עם קריית ארבע); הכנת קרקע לשכונת קרוואנים חדשה; ומקלטים ומיגוניות. אריאלה פרי בירכה את מנחם שפיץ לרגל בחירת נכדו, ארי שפיץ, שנפצע בעזה, להדליק משואה ביום העצמאות.", en: "The mayor reviewed: the 'Kochav Yehuda' crisis (a Nachala-association group, including people from Eitam Farm, ascending a ridge between the farm and the Tekoa junction) and the release of an Efrat resident from house arrest; the purity house at the Kfar Etzion cemetery, now built (~₪2.15M via the Efrat Fund); digging of a new burial section (~300 plots, enough for ~7 years); the Religious Affairs Ministry's expected approval of a religious council (jointly with Kiryat Arba); ground preparation for a new caravan neighborhood; and bomb shelters. Ariella Perry congratulated Menachem Spitz on his grandson Ari Spitz, wounded in Gaza, being chosen to light a torch on Independence Day." } }
      ]
    },
    {
      id: "may12",
      date: "2026-05-12",
      hebrew_date: "כ\"ה אייר התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Shlomo Ben Tzvi", "Avi Hadida", "Avital Cohen", "Talia Marcus"],
      total_speaker_turns: 224,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "אריאלה פרי על פרשת במדבר, הנקראת תמיד בשבוע שלפני שבועות. היא עמדה על מפקד בני ישראל — \"שאו את ראש כל עדת בני ישראל... כל זכר לגולגלותם\" — ועל המתח שבין ספירת הכלל לבין היות כל אחד \"עולם ומלואו\", וכן על רשימת נשיאי השבטים וסידור השבטים סביב המשכן, שלושה בכל צד.", en: "Ariella Perry on Parashat Bamidbar, always read the week before Shavuot. She dwelt on the census of Israel, \"take a census of all the congregation... every male by their polls\", and on the tension between counting the collective and each person being a world entire, and on the list of tribal princes and the arrangement of the tribes around the Tabernacle, three to a side." } },
        { num: 2, he: "אישור פרוטוקול ישיבת מועצה מן המניין 14.4.26", en: "Approval of the Apr 14, 2026 protocol",
          details: { he: "אושר ברוב קולות: 6 בעד, חנני פייגין נמנע.", en: "Approved by majority: 6 in favour, Hanani Feigin abstaining." } },
        { num: 3, he: "עדכון שכר", en: "Salary update",
          details: { he: "עדכון שכר הטעון הצבעת מליאה משום שמדובר בעובדת בכירה בחוזה אישי. הגזבר הסביר שרויטל קולין עומדת היום על 47.5% משכר בכירים ושהעלאה ל-50% מחייבת אישור משרד הפנים; הבקשה היא להעלות ב-2.5%. ראש המועצה שיבח את עבודתה לאורך השנה ובמיוחד סביב התקציב, ותיאר אותה כמוקד הידע המרכזי לחברי המועצה ולמנהלי האגפים. חנני פייגין העיר ש\"אם היינו יכולים היינו מעלים יותר\". אושר פה אחד.", en: "A salary update requiring a plenum vote because the employee is a senior officer on a personal contract. The treasurer explained that Revital Kolin currently stands at 47.5% of the senior-officials scale and that going to 50% needs Interior Ministry approval; the request was for a 2.5% rise. The mayor praised her work through the year and around the budget in particular, describing her as the main point of knowledge for both council members and department heads. Hanani Feigin remarked that \"if we could, we would raise it more.\" Approved unanimously." } },
        { num: 4, he: "אישור תב\"ר 941 — פעילות נגד אלימות במשפחה", en: "Approve TaBaR 941: domestic-violence prevention",
          details: { he: "תב\"ר פשוט ללא מאצ’ינג: ₪26,500 שהתקבלו בקול קורא שהגיש אגף הרווחה למימון פעילות נגד אלימות במשפחה. אושר פה אחד.", en: "A straightforward capital budget with no matching requirement: ₪26,500 awarded through a call for proposals submitted by the welfare department to fund domestic-violence prevention work. Approved unanimously." } },
        { num: 5, he: "אישור העסקת קבלן לגרירת רכבים נטושים", en: "Approve hiring a contractor to tow abandoned vehicles",
          details: { he: "ברחבי אפרת עומדים רכבים נטושים חסרי רישוי; המועצה התרתה בבעליהם לאורך שנים, ומי שמזיז את הרכב מעט מאפס את ההליך כולו. כדי לגרור אותם נדרש קבלן, אך ארבעה מכרזים רצופים לאורך למעלה משנה נכשלו. בהתאם לייעוץ המשפטי, משהשתכנעה המליאה שאין תועלת במכרז נוסף, היא רשאית לאשר התקשרות ישירה — ללא תקרת סכום — על בסיס הצעת מחיר מסודרת. אושר פה אחד; נמסר שאם יבקשו לחדש את ההתקשרות בעתיד יידרש דיון נוסף אם לצאת למכרז או לשוב למליאה.", en: "Unlicensed abandoned vehicles stand around Efrat; the council has warned their owners for years, and moving a vehicle even slightly resets the whole legal process. Towing them requires a contractor, but four consecutive tenders over more than a year drew no bids. On legal advice, once the plenum is satisfied that a further tender would serve no purpose it may approve a direct engagement, with no ceiling on the sum, on the basis of a formal price quote. Approved unanimously; it was noted that renewing the arrangement in future would require a fresh decision on whether to tender or return to the plenum." } },
        { num: 6, he: "אישור תיקון חוק עזר אגרת מבני ציבור", en: "Approve amendment to the public-buildings fee by-law",
          details: { he: "עדכון התעריפים של אגרת והיטל מבני ציבור, שנועד לחזק את קרנות מבני הציבור הדלות של המועצה ולאפשר בנייה ציבורית בשכונות חדשות וישנות כאחד. צורי דותן ציין שגם התעריף המעודכן נמוך — פרויקט של 512 יחידות דיור מניב כ-₪15 מיליון בלבד. אושר פה אחד.", en: "An update to the rates of the public-buildings fee and levy, intended to shore up the council’s thin public-buildings funds and make civic construction possible in both new and older neighbourhoods. Tzuri Dotan noted that even the revised rate is low: a 512-unit project yields only some ₪15M. Approved unanimously." } },
        { num: 7, he: "סקירה — ועדת קליטה (ישי פליישר)", en: "Review: absorption committee (Yishai Fleisher)",
          details: { he: "ישי פליישר סקר את עבודת ועדת הקליטה. לדבריו אפרת נתפסת כיעד עלייה מובהק, ועל רקע ההרעה בתחושת הביטחון של יהודים באירופה ובמידה גוברת גם באוסטרליה, קנדה וארה\"ב גדל הזרם — ולו לרכישת דירה או לשליחת צעירים ללמוד בארץ. הקושי המרכזי שזיהה הוא לימוד עברית, שהפך לדעתו קשה יותר מבעבר דווקא בשל המדיה: בניגוד לשנים שבהן קליטת רדיו באנגלית הייתה אירוע, היום אפשר לנהל חיי תקשורת ותרבות שלמים באנגלית מהטלפון, כך שאדם יכול לחיות באפרת בעוד חייו הנפשיים נותרים באמריקה. הוא מנה את התוכניות הקיימות: חוגי עברית למבוגרים, העשרת עברית בגנים, פעילות \"עולים בעוז\" עם תנועת עזרא לכיתות א’–ב’, מסיבות ראש חודש לדוברי אנגלית, מפגשי 60 פלוס וסיורי היכרות עם הארץ. נילי רשלבך, נציגת מועצת הנוער, הוסיפה מזווית הנוער שכמחצית מחבריה דוברי אנגלית, ושיש ילידי אפרת שבקושי מדברים עברית — \"בועה תרבותית\". ללא הצבעה.", en: "Yishai Fleisher reviewed the absorption committee’s work. Efrat, he said, is seen as a destination for aliyah, and as Jewish life grows less comfortable in Europe and increasingly in Australia, Canada and the United States, the flow is rising, if only to buy an apartment or send young people to study in Israel. The central difficulty he identified is learning Hebrew, which he argued has become harder than it used to be precisely because of media: where once picking up English-language radio was an event, today a person can conduct an entire communicative and cultural life in English from a phone, so one can live in Efrat while one’s inner life stays in America. He listed existing programmes: adult Hebrew classes, Hebrew enrichment in kindergartens, the \"Olim BeOz\" programme with the Ezra youth movement for first and second grades, Rosh Chodesh gatherings for English speakers, a 60-plus group and orientation tours of the country. Nili Reshelbach, the youth-council representative, added from the youth side that about half her friends are English speakers and that there are Efrat-born teenagers who barely speak Hebrew: \"a cultural bubble.\" No vote." } },
        { num: 8, he: "קמפיין שבועות של קרן אפרת (יונתן מרקוס)", en: "Keren Efrat Shavuot campaign (Yonatan Marcus)",
          details: { he: "יונתן מרקוס, יו\"ר הקרן לפיתוח אפרת, הציג את הקרן ואת הקמפיין הראשון שלה. הקרן נועדה לממן פרויקטים שאינם נכנסים לתקציב המועצה המוגבל והממוקד, ופועלת יד ביד עם המועצה; בבורד יושבים 11 חברים ובהם חברי המועצה ישי פליישר ומנחם שפיץ וראש המועצה. מרקוס ציין שחלק מהתורמים נותנים בסתר, ושלדעתו החוזק האמיתי הוא חברי עמותה שמגייסים מכריהם לפרויקט שהם מאמינים בו. הוא הוסיף שהקרן מחפשת במפורש עוד נשים לבורד. הקמפיין — גיוס המונים בקרב תושבי אפרת והסביבה — יצא בשבוע שלאחר הישיבה. ללא הצבעה.", en: "Yonatan Marcus, chair of the Efrat Development Fund, presented the fund and its first campaign. It exists to finance projects that do not fit the council’s limited and tightly earmarked budget, and works hand in hand with the council; its board has eleven members, among them council members Yishai Fleisher and Menachem Spitz and the mayor. Marcus noted that some donors give anonymously, and that in his view the real strength lies in board members who telephone their own acquaintances to join a project they believe in. He added that the fund is explicitly looking for more women on the board. The campaign, crowdfunding among residents of Efrat and the surrounding area, was to launch the week after the meeting. No vote." } },
        { num: 9, he: "עדכוני ראש מועצה", en: "Mayor's updates",
          details: { he: "עיקרי העדכונים: המועצה הדתית החדשה נכנסה לתוקף ב-1 במאי, וב-3 במאי נבחר פה אחד הרב דוד מרקוס לראש המועצה הדתית — שניגש מיד לסוגיית הרחבת בית העלמין. 15 מתוך 40 אוטובוסים חדשים מונעי גז כבר פעילים בקווי האזור. התקיימה פגישה נוספת במשרד השיכון על מורדות הזית, עם יעד לצאת לשיווק של לפחות 400 יחידות דיור בתוך חודשיים. לבסוף סוכמו אירועי יום העצמאות, כולל בעיית תרסיסי השלג.", en: "The main updates: the new religious council took effect on 1 May, and on 3 May Rabbi David Marcus was elected its head unanimously, turning immediately to the question of expanding the cemetery. Fifteen of 40 new gas-powered buses are already running on regional routes. A further meeting was held at the Housing Ministry on Mordot HaZayit, with the aim of bringing at least 400 housing units to market within two months. Finally, Independence Day events were reviewed, including the problem of spray snow." } }
      ]
    },
    {
      id: "jun9",
      date: "2026-06-09",
      hebrew_date: "כ\"ד סיוון התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Tzuri Dotan", "Avi Hadida", "Ariella Perry", "Dana Spiegel"],
      total_speaker_turns: 182,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "אביטל כהן נשאה דבר תורה (הכינה שניים — לפרשות שלח וקורח). הישיבה נפתחה 10 דקות לפני הזמן בהסכמת הנוכחים.", en: "Avital Cohen gave the Torah teaching (she prepared two, for the portions Shelach and Korach). The meeting opened 10 minutes early by consent of those present." } },
        { num: 2, he: "אישור פרוטוקול ישיבת מועצה 12.5.26", en: "Approval of the May 12, 2026 protocol",
          details: { he: "אושר. טליה מרכוס לא הצביעה מאחר שלא נכחה בישיבת 12.5. חנני פייגין העיר על מחיקת שורות מהתמלול ועל כך שפרוטוקול מרץ טרם עלה לאתר.", en: "Approved. Talia Marcus did not vote since she had not attended the May 12 meeting. Hanani Feigin noted some lines were deleted from the transcript and that the March protocol had not yet been posted online." } },
        { num: 3, he: "תב\"רים — חינוך סביבתי", en: "TaBaRs: environmental education",
          details: { he: "אושרו פה אחד שני תב\"רים לקידום החינוך הסביבתי באפרת: תב\"ר 944 ותב\"ר 936. (בפרוטוקול יש חוסר עקביות במספור — ראש המועצה הזכיר בעל פה 'תב\"ר 937, חקלאות', אך ההחלטה נרשמה כתב\"ר 936, חינוך סביבתי.) חנני ביקש להזמין את הדר וטובית, שעבדו על הנושא, לישיבה הבאה.", en: "Two TaBaRs to promote environmental education in Efrat were approved unanimously: TaBaR 944 and TaBaR 936. (The protocol is internally inconsistent on numbering: the mayor verbally referenced 'TaBaR 937, agriculture,' but the recorded decision is TaBaR 936, environmental education.) Hanani asked to invite the staffers who worked on it to the next meeting." } },
        { num: 4, he: "מרכז מונדלאק — אבי רומנו", en: "Mundlak Center: Avi Romano",
          details: { he: "אבי רומנו הציג את מרכז מונדלאק, שהוקם לפני כשנה ופועל בתחום בריאות הנפש בקהילה — התמודדות נפשית, התמכרויות, והשפעות הקורונה, המלחמה והמדיה החברתית על בני נוער. הוזכרו מקרי אובדנות (כולל בן 25 מאפרת בשבוע שקדם לישיבה). ללא הצבעה.", en: "Avi Romano presented the Mundlak Center, established about a year earlier, which works on community mental health: emotional distress, addiction, and the effects of COVID, the war, and social media on youth. Suicide cases were discussed (including a 25-year-old from Efrat the week before the meeting). No vote." } },
        { num: 5, he: "עדכוני ראש מועצה", en: "Mayor's updates",
          details: { he: "עדכונים: העלאת פרוטוקולים לאתר המועצה; אירוע 'שאגת הארי' וכרזות לרגל 250 שנה לעצמאות ארה\"ב; והיערכות בעקבות החלטת פיקוד העורף בנוגע למערכת החינוך ולפתיחה מלאה של הלימודים.", en: "Updates: posting protocols to the council website; the 'Shaagat HaAri' event and banners marking 250 years of US independence; and preparations following a Home Front Command decision regarding the school system and a full return to studies." } }
      ]
    },
    {
      id: "mar10",
      date: "2026-03-10",
      hebrew_date: "כ\"א אדר התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 7,
      absent: ["Avital Cohen", "Avi Hadida", "Menachem Spitz", "Shlomo Ben Tzvi"],
      total_speaker_turns: 276,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דנה שפיגל על פרשת ויקהל-פקודי, בעקבות הרב יונתן זקס: התורה משתמשת באותו שורש קה\"ל לשתי התקהלויות הפוכות — \"ויקהל העם על אהרן\" בחטא העגל, התקהלות של בלבול ופחד בלי הנהגה ובלי תכלית, מול \"ויקהל משה את כל עדת בני ישראל\" סביב בניית המשכן. שם משה אינו מצווה את כולם אותו דבר אלא פונה אל הלב — \"כל נדיב ליבו יביאה\" — וכל אחד מביא דבר אחר, כך שההבדלים בין האנשים הם בדיוק מה שמאפשר לבנות יחד. שפיגל קשרה זאת למצב: \"אף אחד מאיתנו לא הגיע לכאן היום עם מיכל דלק מלא\", ואמרה שחוסן אינו נראה ככוח בלתי נגמר אלא כאנשים עייפים שממשיכים להגיע ולקחת אחריות.", en: "Dana Spiegel on Parashat Vayakhel-Pekudei, following Rabbi Jonathan Sacks: the Torah uses the same root for two opposite gatherings: \"the people gathered against Aaron\" at the golden calf, an assembly born of confusion and fear, without leadership or purpose, against \"Moses gathered the whole congregation of Israel\" around building the Tabernacle. There Moses does not command everyone alike but appeals to the heart, \"whoever is of a willing heart shall bring it\", and each person brings something different, so that the differences between people are precisely what makes building together possible. Spiegel tied this to the moment: \"none of us arrived here today with a full tank,\" adding that resilience does not look like inexhaustible strength but like tired people who keep showing up and keep taking responsibility." } },
        { num: 2, he: "תפילה", en: "Prayer",
          details: { he: "ראש המועצה הזמין את ישי פליישר להקריא תפילה לישיבת המועצה שחיבר נועם ארנון לבקשתו — בקשה לברכה במעשי ידי חברי המועצה, להרבות אהבת ישראל ויישוב הארץ, לאחדות ודיבוק חברים, ולהנהיג את הציבור באמונה וביושר. חברי המליאה ענו אמן.", en: "The mayor invited Yishai Fleisher to read a prayer for the council meeting, written at his request by Noam Arnon, asking for blessing on the members’ work, for the increase of love of Israel and the settlement of the land, for unity and fellowship among colleagues, and for leading the public in faith and integrity. Members answered amen." } },
        { num: 3, he: "אישור פרוטוקול 6.1.26", en: "Approval of the 06/01/26 protocol",
          details: { he: "אושר פה אחד; צורי דותן לא השתתף בהצבעה (לא נכח בישיבת 6.1).", en: "Approved unanimously; Tzuri Dotan did not take part in the vote, having not attended the 6 January sitting." } },
        { num: 4, he: "אישור פרוטוקול 3.2.26", en: "Approval of the 03/02/26 protocol",
          details: { he: "אושר פה אחד; צורי דותן לא השתתף בהצבעה (לא נכח בישיבת 3.2).", en: "Approved unanimously; Tzuri Dotan did not take part in the vote, having not attended the 3 February sitting." } },
        { num: 5, he: "מינוי ישי פליישר לועדת תנועה", en: "Appoint Yishai Fleisher to the transport committee",
          details: { he: "ישי פליישר ביקש לעבור לוועדת התנועה ולרדת מוועדת הביטחון, בנימוק של מחסור בזמן ובאמירה שחנני פייגין עושה בוועדת הביטחון \"עבודה מצוינת\". פייגין התנגד וטען שהדבר אינו פוטר אותו מחברות בוועדה, ופליישר השיב שיבוא לבקר אך אינו יכול להיות חבר. היועץ המשפטי הבהיר שמדובר בהדחה מהוועדה, וצורי דותן אמר שהוא \"גם בעד וגם נגד — בעד כי הוא מבקש, נגד כי אני לא רוצה\". אושר פה אחד.", en: "Yishai Fleisher asked to join the transport committee and step down from the security committee, citing lack of time and saying Hanani Feigin does \"an excellent job\" on security. Feigin objected that this does not exempt him from membership, and Fleisher replied that he would come and visit but could not be a member. The legal adviser clarified that the correct term is removal from the committee, and Tzuri Dotan said he was \"both for and against: for, because he asks; against, because I don’t want it.\" Approved unanimously." } },
        { num: 6, he: "תב\"רים", en: "TaBaRs",
          details: { he: "שישה תב\"רים, כולם אושרו פה אחד. 937 — תמיכה באירועים משקמי חקלאות: קול קורא של ₪100 אלף במאצ’ינג מועצה של ₪59 אלף, שיופנה ברובו לשלושה פסטיבלים באזורים החקלאיים; המנכ\"לית הסבירה שהמועצה רואה את המרחב מ\"סיפתח\" ועד מרכז האומנים כיחידה עסקית אחת, וציינה שהאירוע הראשון ככל הנראה יידחה בשל המצב הביטחוני ושהשני ישולב בפסטיבל התנ\"ך — פסטיבל מיתוגי ראשון מסוגו ליישוב. 938 — שיקום כבישים ומדרכות: ₪200 אלף לארבעה רחובות; חנני פייגין העיר שהמליאה כבר אישרה זאת, והוסבר שהאישור חוזר כעת כדי להסדיר את הרישום מול משרד הפנים לאחר שהתקבל האישור הפורמלי. 939 — שיקום ושיפוץ המרחב: ₪200 אלף נוספים לאותם רחובות, כולל ריבוד, ובסך הכול ₪400 אלף — סכום שהמנכ\"לית הודתה שאינו מספיק אך הוא התקציב הקיים. 942 — צת\"פ אמות המים: המועצה זכתה בצת\"פ של משרד התיירות בכ-₪4 מיליון; יום לפני הוועדה נדרשה לשנות את המאצ’ינג מ-70:30 ל-60:40, ולמרות התנגדות עקרונית שהושמעה בדיוני התקציב להשקעה בתיירות על חשבון שפ\"ע, התחייבה המועצה לא לקדם את הפרויקט עד שיימצא לו מימון \"צבוע\". בסיור שערך קמ\"ט ארכיאולוגיה — בזכות קשריו של אדמונד — הודיע האחרון שהוא מממן את מלוא חלק המועצה (כ-₪1.6 מיליון) ואף יותר. 943 — מערכות טכנולוגיות לשכונת הדגן: מימון משרד הביטחון למרכיבי ביטחון, להוספת מצלמות ומכ\"מים. 773 — תחזוקה שוטפת של החווה החקלאית: ₪159 אלף ממשרד החינוך בתוספת ₪68 אלף שכבר בתקציב הרגיל, סך הכול כ-₪227 אלף.", en: "Six capital budgets, all approved unanimously. 937 (support for agriculture-restoring events): a ₪100K grant with ₪59K of council matching, most of it going to three festivals in the agricultural areas; the director-general explained that the council treats the stretch from Siftach to the artists’ centre as a single commercial unit, and noted that the first event would probably be postponed on security grounds while the second would be folded into the Tanach Festival, the town’s first branding festival of its kind. 938 (road and pavement rehabilitation): ₪200K for four streets; Hanani Feigin observed that the plenum had already approved this, and it was explained that the approval was being repeated to regularise the registration with the Interior Ministry now that formal approval had come through. 939 (public-realm repair): a further ₪200K for the same streets, including resurfacing, ₪400K in all, a sum the director-general acknowledged is not enough but is what the budget allows. 942 (the Amot HaMayim tourism project): the council won a Tourism Ministry grant of nearly ₪4M; a day before the deciding committee it was required to shift the matching from 70:30 to 60:40, and despite objections raised in budget discussions to spending on tourism at the expense of sanitation, the council undertook not to advance the project until earmarked funding was found. On a site visit by the archaeology staff officer, arranged through Edmond’s contacts, he announced he would fund the council’s entire share (about ₪1.6M) and more. 943 (technological systems for the Dagan neighbourhood): Defence Ministry funding for security components, adding cameras and radar. 773 (routine maintenance of the agricultural farm): ₪159K from the Education Ministry plus ₪68K already in the regular budget, some ₪227K in total." } }
      ]
    },
    {
      id: "mar4",
      date: "2025-03-04",
      hebrew_date: "ד׳ אדר התשפ\"ה",
      title: { he: "ישיבת מועצה", en: "Council Meeting" },
      attendance_count: 10,
      absent: ["Tzuri Dotan"],
      total_speaker_turns: 632,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ראש המועצה על פרשת תצווה, הנפתחת ב\"וייקחו אליך שמן זית זך כתית למאור\". הוא עמד על המילה \"כתית\": כדי להפיק שמן זך וצלול די לנרות המנורה, הזית חייב להיכתש ולהיכבש היטב. מכאן לנמשל — \"וכאשר יענו אותו כן ירבה וכן יפרוץ\": ככל שהאתגר קשה יותר כך הוא משמעותי יותר, ו\"לא קל להיות זית שידרכו עליך\", אך רק כך יוצא הטוב ביותר מכל אחד ומן האומה כולה.", en: "The mayor on Parashat Tetzaveh, which opens \"that they bring you pure olive oil, crushed, for the light.\" He dwelt on the word \"crushed\": to yield oil pure and clear enough for the lamps of the menorah, the olive must be pounded and pressed hard. Hence the lesson: \"the more they afflicted them, the more they multiplied\": the harder the challenge the more meaningful it is, and \"it is not easy to be an olive that is trodden on,\" yet only so does the best come out of each person and of the nation as a whole." } },
        { num: 2, he: "תפילה לשלום החטופים וחיילי צה\"ל", en: "Prayer for the hostages and IDF soldiers",
          details: { he: "טליה מרכוס הקריאה את התפילה לשלום החטופים ולחיילי צה\"ל.", en: "Talia Marcus read the prayer for the hostages and for IDF soldiers." } },
        { num: 3, he: "נציגי ציבור לועדה לבחירת רב", en: "Public reps to the rabbi-selection committee",
          details: { he: "הסעיף הארוך ביותר בישיבה. ראש המועצה הסביר את מבנה האסיפה הבוחרת רב לאפרת — 24 חברים — ואת הכללים שקבע השר לשירותי דת: לפחות 40 אחוז נשים, כלומר לכל הפחות 10 מתוך 24, ובנוסף ייצוג לעדות השונות, לחינוך ולאקדמיה, בלא שנקבע אחוז מדויק. לדעתו הדגש המרכזי של השר יהיה על ייצוג העדות. מתוך 11 חברי המועצה ארבע נשים, ויש ייצוג לעדות שונות — נקודה שאביטל כהן דייקה בה (\"רק ארבעה בני עדות המזרח\"). הדיון נסב על הרכב נציגי הציבור שתציע המליאה, על סינון מועמדים שאינם עומדים בתקנים ועל כך שהנבחרים ירואיינו לפני ההצבעה הסופית באסיפה.", en: "The longest item of the meeting. The mayor explained the structure of the assembly that elects a rabbi for Efrat, 24 members, and the rules laid down by the minister for religious services: at least 40 percent women, meaning no fewer than 10 of the 24, plus representation for the various ethnic communities, for education and for academia, without a precise percentage being set. In his view the minister’s main emphasis will fall on communal representation. Of the 11 council members four are women, and there is representation of different communities, a point Avital Cohen qualified (\"only four of Mizrahi descent\"). The discussion turned on the composition of the public representatives the plenum will propose, on screening out candidates who do not meet the standards, and on the fact that those selected will be interviewed before the assembly’s final vote." } },
        { num: 4, he: "פרידה מחברי המועצה הדתית", en: "Farewell to outgoing religious-council members",
          details: { he: "פרידה מחברי המועצה הדתית היוצאת והוקרה על כהונתם.", en: "A farewell to the outgoing religious council members and an acknowledgement of their service." } },
        { num: 5, he: "אישור פרוטוקול 4.2.25", en: "Approval of the 04/02/25 protocol",
          details: { he: "אושר ברוב קולות, 8 בעד; אבי חדידה ושלמה בן צבי נמנעו.", en: "Approved by majority, 8 in favour; Avi Hadida and Shlomo Ben Tzvi abstained." } },
        { num: 6, he: "חוק עזר היטל שמירה", en: "Community guard-levy by-law",
          details: { he: "הוצגה הצעת החלטה לחוק עזר היטל שמירה יישובית, ולשם כך הוזמן ליאור, מנהל אגף הביטחון, עם מצגת. ראש המועצה פתח בשני אירועים שקדמו לדיון: באותו יום נערך בבית הספר אריאל בתמר תרגיל חירום של מוסדות חינוך לכל מחוז ירושלים, בהשתתפות פיקוד העורף, משרד החינוך, יחידת המתנדבים \"סער\" לחילוץ ממבנים הרוסים, מכבי האש, מתנדבי המשטרה ומשטרת ישראל, מד\"א ואגף הביטחון, ובמקביל תורגלה ועדת מל\"ח יישובית; ושבועיים קודם לכן זיהו המוקדניות אדם המתקרב לאפרת, הכוחות הוקפצו, וכעשר דקות לאחר מכן הוא היה בידיהם לאחר בדיקה. לא התקיימה הצבעה על החוק בישיבה זו.", en: "A draft resolution on the community guard-levy by-law was presented, for which Lior, head of the security department, was invited with a presentation. The mayor opened with two events that had preceded the discussion: earlier that day an emergency exercise for educational institutions across the whole Jerusalem district was held at the Ariel school in Tamar, with the Home Front Command, the Education Ministry, the Sa’ar volunteer unit for extraction from collapsed buildings, the fire service, the police volunteers and the Israel Police, Magen David Adom and the security department taking part, while the local emergency committee drilled in parallel; and two weeks earlier the control-room operators identified a man approaching Efrat, forces were scrambled, and about ten minutes later he was in their hands after a check. No vote was held on the by-law at this meeting." } },
        { num: 7, he: "מינוי יו\"רים וחברי ועדות", en: "Appoint committee chairs and members",
          details: { he: "שני מינויים שאושרו פה אחד. דנה שפיגל מונתה ליו\"ר ועדת שפ\"ע — ראש המועצה ציין שהיא כבר השתתפה בשני סיורי מנכ\"לית בשטח לאיתור מפגעים, מה שהוביל את חנני פייגין להעיר בחיוך שהיא \"עשתה את התפקיד שלה בלי מינוי\". בנוסף אושר שוב הרכב המועצה הדתית — שבעה נציגים להצעה לשר לשירותי דת: שלומית בך, טוביה קנון, מאיר אליפור, אסתי מרגליות, בוב לנג, דוד מרקוס ושירה. ראש המועצה הסביר שהאישור חוזר משום ששמע הסתייגויות ממשרד הדתות בנוגע לחוקיות ההליך; חנני פייגין העיר שזו כבר ההצבעה הרביעית בנושא.", en: "Two appointments, both approved unanimously. Dana Spiegel was named chair of the sanitation and environment committee; the mayor noted she had already joined two of the director-general’s field tours looking for hazards, prompting Hanani Feigin to remark with a smile that she had \"done the job without an appointment.\" The composition of the religious council was also re-approved: seven names to be proposed to the minister for religious services: Shlomit Bach, Tuvia Kanon, Meir Elifur, Esti Margaliot, Bob Lang, David Marcus and Shira. The mayor explained the re-approval followed misgivings he had heard from the religious services ministry about the legality of the process; Hanani Feigin observed that this was already the fourth vote on the matter." } },
        { num: 8, he: "תב\"רים", en: "TaBaRs",
          details: { he: "ארבעה תב\"רים. 919 — \"ישן מול חדש\" של משרד השיכון, אושר פה אחד לאחר שנמצאו עודפים מתב\"רים אחרים להשלמת המקורות. 920 — מרכז אמנות: אבי חדידה ביקש לרשום לפרוטוקול שהוא \"מאוד בעד הפרויקט\" אך הצביע נגד, וחנני פייגין נמנע תוך שהוא מציין גילוי נאות ושאין לו התנגדות עקרונית להשקיע במרכז אמנות; אושר ברוב קולות — 8 בעד (דובי, מנחם, דנה, טליה, אריאלה, שלמה, ישי, אביטל), אבי חדידה נגד, חנני פייגין נמנע, לאחר אישור היועץ המשפטי. 921 — מרכז מחזור: ₪240 אלף מהמשרד להגנת הסביבה בתוספת מאצ’ינג של ₪26 אלף; אושר פה אחד. 918 — הצטיידות מתי\"א, אושר פה אחד.", en: "Four capital budgets. 919: the Housing Ministry’s \"old against new\" scheme, approved unanimously once surpluses from other capital budgets were found to complete the funding. 920 (an arts centre): Avi Hadida asked to record that he is \"very much in favour of the project\" but voted against, and Hanani Feigin abstained while noting a conflict of interest and that he has no objection in principle to investing in an arts centre; passed by majority, 8 in favour (Dovi, Menachem, Dana, Talia, Ariella, Shlomo, Yishai, Avital), Avi Hadida against, Hanani Feigin abstaining, following the legal adviser’s clearance. 921 (a recycling centre): ₪240K from the Environmental Protection Ministry plus ₪26K of matching; approved unanimously. 918: equipment for the MATIA special-education support centre, approved unanimously." } }
      ]
    },
    {
      id: "sep3",
      date: "2024-09-03",
      hebrew_date: "ל׳ באב תשפ\"ד",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 11,
      absent: [],
      total_speaker_turns: 390,
      agenda: [
        { num: 1, he: "התפטרות אורית סמואלס", en: "Resignation of Orit Samuels",
          details: { he: "ספיח מישיבת יולי: ראש המועצה דיווח אז על שני חברי מועצה שהתפטרו, ורק לאחר נעילת הישיבה גילה מכתב התפטרות נוסף — מחברת המועצה אורית סמואלס. ההתפטרות נכנסה לתוקף 48 שעות לאחר מכן.", en: "A loose end from the July meeting: the mayor had reported then on two council members resigning, and only after the meeting closed did he find a further resignation letter, from council member Orit Samuels. The resignation took effect 48 hours later." } },
        { num: 2, he: "הצגת חברי מועצה חדשים", en: "Introduction of new council members",
          details: { he: "שלושה חברי מועצה חדשים הצטרפו למליאה. מנחם שפיץ — קדנציה שישית במועצה ורביעית ברציפות, תושב שכונת הרימון מאז 1984, ששימש בשלוש הקדנציות האחרונות כסגן ראש המועצה. דנה שפיגל וטליה דיטשר מרכוס הצטרפו אף הן; ראש המועצה ציין שטליה עושה היסטוריה — חברת המועצה הראשונה באפרת שנולדה באפרת.", en: "Three new council members joined the plenum. Menachem Spitz: his sixth term on the council and fourth consecutive, a resident of the Rimon neighbourhood since 1984, who served as deputy mayor for the last three terms. Dana Spiegel and Talia Ditcher Marcus also joined; the mayor noted that Talia was making history as the first Efrat council member born in Efrat." } },
        { num: 3, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דברי תורה — ישי פליישר.", en: "A Torah teaching by Yishai Fleisher." } },
        { num: 4, he: "מקלטים ציבוריים ברימון", en: "Public shelters in Rimon",
          details: { he: "דיון לבקשת אבי חדידה על מצב המקלטים הציבוריים בשכונת הרימון. ללא הצבעה.", en: "A discussion at Avi Hadida’s request on the state of the public bomb shelters in the Rimon neighbourhood. No vote." } },
        { num: 5, he: "מינויים וחוקי עזר", en: "Appointments and by-laws",
          details: { he: "שלושה סעיפים. אושר פה אחד מינוי יפה שטרית כנציגת העובדים בחברה הכלכלית ובהנהלת המתנ\"ס. אושרה פה אחד הסדרת הצטרפות אפרת לאשכול יהודה ושומרון. והוארכו ברוב קולות חוקי העזר היטל שמירה והיטל שמירת פועלים עד 31.12.2025. בנוסף אושר מינויה וטווח שכרה של מהנדסת המועצה החדשה רחל אשר-הרוש — 85–95 אחוז משכר מנכ\"ל — ואישור עבודה נוספת; שלמה בן צבי נמנע ואביטל כהן יצאה מהישיבה.", en: "Three items. Yaffa Shitrit’s appointment as the employees’ representative on the economic development corporation and the community-centre board was approved unanimously. Efrat’s accession to the Judea and Samaria cluster was approved unanimously. The guard-levy and workers’-guard-levy by-laws were extended by majority to 31 December 2025. In addition, the appointment and salary range of the new council engineer, Rachel Asher-Harosh, 85 to 95 percent of the director-general’s salary, and approval of additional employment were confirmed; Shlomo Ben Tzvi abstained and Avital Cohen had left the meeting." } },
        { num: 6, he: "פתיחת שנת הלימודים", en: "School-year opening",
          details: { he: "מנהל מחלקת החינוך דיווח על פתיחת שנת הלימודים והציג את אגף החינוך. ללא הצבעה.", en: "The head of the education department reported on the opening of the school year and presented the department. No vote." } },
        { num: 7, he: "תאריכי ישיבות 2025", en: "2025 meeting dates",
          details: { he: "אושרו פה אחד תאריכי ישיבות המליאה לשנת 2025.", en: "The plenum meeting dates for 2025 were approved unanimously." } },
        { num: 8, he: "תב\"רים", en: "TaBaRs",
          details: { he: "שלושה-עשר תב\"רים. 572 — תוספת של ₪821 אלף ממשרד הפנים למרכז הספורט והבריכה, אושר פה אחד. 815 ו-900 — התייעלות אנרגטית וקולטים סולריים, שנדונו יחד: ₪461 אלף ממשרד הפנים, בתנאי שהמועצה תוסיף ₪405 אלף. צורי דותן טען שקירוי מגרשי ספורט בקולטים אינו רווחי, והמנכ\"לית השיבה שהכסף יופנה לגגות אחרים. 815 אושר ברוב קולות, כשכולם בעד מלבד שלמה בן צבי שהצביע נגד; 900 הורד תחילה מסדר היום בהחלטת המליאה, ובהמשך הישיבה הוחזר ואושר פה אחד. 836 — עמדות טעינה לרכב חשמלי: ₪110 אלף ממשרד האנרגיה וסכום זהה מהמועצה. 887 — פעילות לבטיחות בדרכים לנהגים צעירים, ₪17,500. 891 — סימון כבישים ומעברי חצייה ומתקני בטיחות, ₪116,480. 889, 892, 893 ו-895 — נגישות אקוסטית, שיפוץ כיתה שמקל על השמיעה בה, כ-₪30 אלף לכיתה באישור משרד החינוך: בגן ציון, באלומים, בנווה שמואל ובחטיבה הצעירה של אורות עציון. ראש המועצה העלה להצבעה גם נגישות אקוסטית בתיכון דרך אבות, בלי לנקוב במספר תב\"ר, וכולם הצביעו בעד. 894 — ₪495 אלף לשיפור השירות ברשויות בדיור מואץ, מענק שמעודד רשויות לקלוט תושבים ונכנס להכנסות השוטפות. 896 — גרור תאורה לשכונת הרימון, ₪50 אלף. 897 — רכב חדש לרבש\"צ, ₪150 אלף ממשרד הביטחון בתוספת תמורת מכירת רכב ישן. אביטל כהן הצביעה נגד וביקשה לרשום \"שזה לא אקולוגי להחליף רכב כל שלוש שנים\"; ההחלטה נרשמה בפרוטוקול פה אחד.", en: "Thirteen capital budgets. 572: an additional ₪821K from the Interior Ministry for the sports centre and pool, approved unanimously. 815 and 900: energy efficiency and solar panels, discussed together. The Interior Ministry offered ₪461K on condition that the council add ₪405K. Tzuri Dotan argued that roofing sports courts with panels is not profitable, and the director-general replied that the money would go to other roofs. 815 passed by majority, with everyone in favour except Shlomo Ben Tzvi, who voted against; 900 was first removed from the agenda by decision of the plenum, then brought back later in the meeting and approved unanimously. 836: electric-vehicle charging stations, ₪110K from the Energy Ministry and the same again from the council. 887: road-safety activities for young drivers, ₪17,500. 891: marking roads and pedestrian crossings, and safety devices, ₪116,480. 889, 892, 893 and 895: acoustic accessibility, refitting a classroom so it is easier to hear in, at about ₪30K a room and approved by the Education Ministry, at the Gan Zion kindergarten, Alumim, Neve Shmuel and the junior division of Orot Etzion. The mayor also put acoustic accessibility at the Derech Avot high school to a vote without giving a TaBaR number, and all were in favour. 894: ₪495K for service improvement in authorities with accelerated housing, a grant that encourages towns to take in residents and goes into the council’s regular income. 896: a lighting trailer for the Rimon neighbourhood, ₪50K. 897: a new vehicle for the security coordinator, ₪150K from the Defence Ministry plus the proceeds of selling an old one. Avital Cohen voted against and asked to have it recorded \"that it is not ecological to replace a vehicle every three years\"; the protocol records the decision as unanimous." } },
        { num: 9, he: "ארנונת חניון הקניון בזית", en: "Bazit mall-parking property tax",
          details: { he: "דיון לבקשת אבי חדידה בנושא הנחת הארנונה לחניון הקניון בזית — נושא שחזר למליאה גם באוקטובר ובנובמבר.", en: "A discussion at Avi Hadida’s request on the arnona discount for the Zayit mall car park, a subject that returned to the plenum in both October and November." } }
      ]
    },
    {
      id: "may7",
      date: "2024-05-07",
      hebrew_date: "כ\"ט ניסן התשפ\"ד",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Tzuri Dotan", "Menachem Spitz", "Tamar Amar"],
      total_speaker_turns: 366,
      agenda: [
        { num: 1, he: "עדכון בריכת השחייה", en: "Swimming-pool update",
          details: { he: "עדכון על מצב בריכת השחייה — הסעיף הראשון בסדר היום. ללא הצבעה.", en: "An update on the state of the swimming pool, the first item on the agenda. No vote." } },
        { num: 2, he: "אישור פרוטוקול 31.3.24", en: "Approval of the 31/03/24 protocol",
          details: { he: "אושר פה אחד.", en: "Approved unanimously." } },
        { num: 3, he: "אישור אורי צדוק כנציג המועצה", en: "Approve Uri Tzadok as council rep",
          details: { he: "אושר פה אחד המשך כהונתו של אורי צדוק כנציג המועצה באיגוד ערים לאיכות הסביבה יהודה.", en: "Uri Tzadok’s continued service as the council’s representative to the Judea environmental cities association was approved unanimously." } },
        { num: 4, he: "עדכונים והסדרת כוח אדם", en: "HR updates and staffing",
          details: { he: "אושר ברוב קולות קביעת שכר המנכ\"לית באופן קבוע על פי חוק, החל מ-1 במאי 2024; אורית סמואלס ועודד רביבי נמנעו.", en: "Fixing the director-general’s salary permanently in accordance with the law, from 1 May 2024, was approved by majority; Orit Samuels and Oded Revivi abstained." } },
        { num: 5, he: "תב\"רים", en: "TaBaRs",
          details: { he: "חמישה תב\"רים, כולם אושרו פה אחד: 493 — שיפוץ אנדרטת שביל הגבורה; 876 — הנגשה פרטנית טכנולוגית; 877 — הצטיידות חינוך מיוחד ומתי\"א; 878 — פעילות סל מדע, במימון משרד המדע; ו-880 — נגישות אקוסטית בבית ספר עשה חיל.", en: "Five capital budgets, all approved unanimously: 493: refurbishing the Heroism Path monument; 876: individual technological accessibility; 877: equipment for special education and the MATIA centre; 878: science-basket activity, funded by the Science Ministry; and 880: acoustic accessibility at the Ose Chayil school." } },
        { num: 6, he: "שונות", en: "Miscellaneous",
          details: { he: "הוקדם פה אחד מועד ישיבת המועצה הבאה.", en: "Bringing forward the date of the next council meeting was approved unanimously." } },
        { num: 7, he: "כניסת פועלים", en: "Workers entry",
          details: { he: "דיון בנושא כניסת פועלים ליישוב — נושא שחזר לדיון במליאה גם בישיבות הבאות. ללא הצבעה.", en: "A discussion on the entry of workers into the town, a subject that returned to the plenum at later meetings. No vote." } }
      ]
    },
    {
      id: "jul7",
      date: "2026-07-07",
      hebrew_date: "כ\"ב תמוז התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Menachem Spitz", "Shlomo Ben Tzvi"],
      total_speaker_turns: 508,
      agenda: [
        { num: 1, he: "דברי פתיחה — ברכה בך", en: "Opening remarks: Bracha Bach",
          details: { he: "ברכה בך, תושבת הדגן ונציגת הורי בית ספר אלומים, ביקשה לומר דברים לפרוטוקול לפני פתיחת הישיבה. היא הודתה למחלקת החינוך על שנה של עבודה צמודה עם ועד ההורים — \"זה תמיד נגמר ב’אוקיי, נדבר’\" — וציינה שלפני פחות משנה ביקשה מהמליאה לתמוך במינוי הסגנית צורית לניהול בית הספר בשנת השבתון של נטעיה. לדבריה חלפה שנה משמעותית וטובה, ונטעיה חוזר לתפקידו. ראש המועצה הודה לה ולכלל ההורים \"שיודעים לגלות מעורבות ויודעים גם לא להתערב איפה שלא צריך\".", en: "Bracha Bach, a Dagan resident and parents’ representative at the Alumim school, asked to address the plenum for the record before the meeting opened. She thanked the education department for a year of close work with the parents committee, \"it always ends with ‘OK, let’s talk’\", and recalled that less than a year earlier she had asked the plenum to back deputy head Tzurit as acting principal during Nata’ya’s sabbatical year. It had been a substantial and good year, she said, and Nata’ya is now returning. The mayor thanked her and Efrat parents generally, \"who know how to get involved and also know not to interfere where they shouldn’t.\"" } },
        { num: 2, he: "דבר תורה", en: "Torah teaching",
          details: { he: "חנני פייגין על פרשת מטות: בני גד ובני ראובן מבקשים ממשה נחלה בעבר הירדן למקנה הרב שלהם. פייגין עמד על כך שכאשר משה חוזר על בקשתם הוא הופך את סדר הדברים — הם הזכירו תחילה את הצאן ואחריו את הנשים והילדים — ביקורת ערכית על סדרי עדיפויות, ולצידה ביקורת לאומית גלויה על נטישת הכלל לטובת צורכי הפרט. הוא קשר זאת לעבודת חברי המועצה, המקבלים פניות רבות בעניינים פרטיים לצד צורכי ציבור, ולדילמה שבין סיוע לפונה הבודד לבין אחריות ציבורית רחבה.", en: "Hanani Feigin on Parashat Matot: the tribes of Gad and Reuben ask Moses for land east of the Jordan for their large herds. Feigin pointed out that when Moses repeats their request he reverses the order: they had named their flocks first and their wives and children second, a pointed critique of their priorities, alongside an open national criticism of abandoning the collective for private needs. He tied this to council work: members field many approaches on private matters alongside genuine public needs, and face the dilemma of helping the individual petitioner while holding the wider public responsibility." } },
        { num: 3, he: "אישור פרוטוקול 9.6.2026", en: "Approval of the 09/06/26 protocol",
          details: { he: "אושר פה אחד. ראש המועצה פתח בהתנצלות על כך שבישיבה הקודמת טען בטעות שחברי המועצה קיבלו את הפרוטוקול במייל — ולמעשה לא קיבלו אותו.", en: "Approved unanimously. The mayor opened with an apology for having wrongly stated at the previous meeting that members had received the protocol by email; they had not." } },
        { num: 4, he: "דיון על משרת רכז התנדבות", en: "Discussion on the volunteer-coordinator position",
          details: { he: "ברוך שוגרמן, יו\"ר ועדת הרווחה, הוזמן להציג את המלצת הוועדה. רקע: 44 שנות עבודה סוציאלית קהילתית, מהן 17 בניהול השירות לעבודה קהילתית הארצי במשרד הרווחה, וכשלוש שנים כמנהל המתנ\"ס באפרת. הנתונים שהציג מדצמבר 2024: 545 מתנדבים רשומים מעל גיל 20 באפרת, ועוד 442 בני נוער (נתון משותף לגוש) — כ-750 מתנדבים רשומים באפרת, לא כולל התנדבות ספונטנית — והכול רוכז בחצי משרה אחת. הרכזת הילה לוין עזבה במרץ 2025, ומאז נכשלו ניסיונות חוזרים לאייש חצי משרה. הוועדה המליצה שחצי משרה אינה הולמת את המשימות וכי יש לעבור למשרה מלאה; שוגרמן ציין גם היעדר תיאום בין מיפוי צורכי ההתנדבות של הנוער לזה של המבוגרים. אביטל כהן הסתייגה: המכרז פורסם ממש לפני הדיון, היא ביקשה יעדים מדידים לפני אישור 100% משרה, והזכירה שבדיוני התקציב הועלתה העלאה מ-60% ל-80% בעלות של פחות מ-₪72 אלף לשנה. אריאלה פרי, עובדת סוציאלית בהכשרתה, הבחינה בין \"דחוף\" ל\"חשוב\". לא התקיימה הצבעה.", en: "Baruch Shugarman, chair of the welfare committee, was invited to present its recommendation. His background: 44 years in community social work, 17 of them heading the Welfare Ministry’s national community-work service, and some three years running Efrat’s community centre. The figures he presented, from December 2024: 545 registered volunteers over 20 in Efrat, plus 442 teenagers (a Gush-wide count): roughly 750 registered volunteers in Efrat, excluding informal volunteering, all coordinated by a single half-time post. Coordinator Hila Levin left in March 2025, and repeated attempts to fill a half-time role since then have failed. The committee concluded that half a post does not match the work and recommended moving to full time; Shugarman also noted there is no coordination between the needs mapping done for youth volunteering and that done for adults. Avital Cohen was reserved: the tender had been published only just before the discussion, she wanted measurable targets before approving a full post, and recalled that budget talks had costed a rise from 60% to 80% at under ₪72K a year. Ariella Perry, a social worker by training, drew a distinction between \"urgent\" and \"important.\" No vote was held." } },
        { num: 5, he: "מחיקת קטע מפרוטוקול 9.6.2026", en: "Redacting a segment from the 09/06/26 protocol",
          details: { he: "במהלך הדיון על פרוטוקול 9.6.2026 עלה שם של יהודי שלימד באחד המוסדות ביישוב, בהקשר שהמועצה ראתה כמידע לא נכון שעלה בטעות, ובישיבה עצמה נשמעה מחאה על עצם האזכור. ראש המועצה ביקש מהמליאה למחוק את הקטע — כחצי עמוד — כדי לשמור על כבודו. צורי דותן הציע להשחיר את השם בלבד; בסופו של דבר הוחלט להסיר את הקטע כולו. חנני פייגין ביקש לרשום שהוא היה נגד, ושחילופי הדברים על המחיקה עצמה ייכנסו לפרוטוקול.", en: "During the discussion of the 09/06/26 protocol, the name of a Jewish man who had taught at one of Efrat’s institutions had come up in a context the council regarded as incorrect information raised in error, and objections were voiced at the meeting to its being mentioned at all. The mayor asked the plenum to delete the passage, about half a page, to protect his dignity. Tzuri Dotan suggested blacking out only the name; in the end the whole passage was removed. Hanani Feigin asked to record that he was opposed, and that the exchange about the deletion itself be entered in the protocol." } },
        { num: 6, he: "עדכון על הירידים בדגן", en: "Update on the Dagan fairs",
          details: { he: "הדר עזר, מנהלת מרכז האומנים, הציגה את מאזן הירידים: ₪100 אלף ממשרד החקלאות ו-₪50 אלף מימון מועצה לשלושת האירועים יחד, כאשר נכון למועד הישיבה ההשקעה נטו של המועצה עומדת על כ-₪38 אלף לאחר הכנסות מדוכנים — כ-₪5,000 לאירוע. דמי הדוכן הועלו מ-₪50 שגבו בעבר ל-₪200, והלוגיסטיקה (ובעיקר ההצללה) יקרה. על שאלת התזמון השיבה שהיריד תוכנן לאפריל, נדחה בשל המלחמה, הוצמד ללוח שבין ל\"ג בעומר לפסטיבל התנ\"ך ולמסיבות הסיום — וציינה שאין במועצה גאנט או לוח אירועים משותף שמאפשר לתאם בין המתנ\"ס, החוגים, הנוער והצעירים. טליה מרכוס, יו\"ר ועדת נוער, העלתה בהקשר המתחם את בעיית סניף הנוער הסמוך, שבו בני נוער יושבים עד 02:00 ומפריעים לשכנים, ושאלה אם ניתן להציב שם מבנה לנוער.", en: "Hadar Ezer, who runs the artists’ centre, set out the finances: ₪100K from the Agriculture Ministry and ₪50K of council funding for all three fairs together, with the council’s net outlay standing at roughly ₪38K at the time of the meeting once stall income is counted, about ₪5,000 an event. The stall fee has been raised from the ₪50 charged previously to ₪200, and logistics, shading above all, are expensive. On timing, she explained the fair had been planned for April, was postponed by the war, and then had to be fitted between Lag BaOmer, the Tanach festival and end-of-year ceremonies, noting that the council has no shared events calendar against which to coordinate the community centre, after-school classes, the youth department and the young-adults department. Talia Marcus, who chairs the youth committee, raised the adjoining youth branch, where teenagers sit outside until 02:00 and disturb neighbours, and asked whether a structure for them could be placed on the site." } },
        { num: 7, he: "תב\"רים", en: "TaBaRs",
          details: { he: "ארבעה תב\"רים. 515 (אחזקה ושיפוצים לביוב) ו-523 (שיקום צנרת) אושרו פה אחד: ₪1.5 מיליון מקרן התב\"ר לביוב ועוד ₪600 אלף מקרן שיקום הצנרת בתוספת ₪100 אלף שכבר בתקציב הרגיל, במסגרת עבודות שיקום מערכות המים בשכונת התאנה שבהן ממילא יורדים אל קווי הביוב. 945 — מבנה יביל לבית הספר \"אריאל\" בתמר: הביקוש גדל ותלמידים מגיעים משכונות אחרות, ומאחר שאין אזורי רישום אין למועצה שליטה על מספרי הנרשמים; מעבר לעלות המבנים נדרשים כ-₪100 אלף לכיתה לתשתיות. הדיון היה סוער — אביטל כהן דרשה \"מספרי אמת\" וטענה שהמליאה כבר הצביעה על כך בעבר, ואבי חדידה התעמת עם ראש המועצה על מדיניות חופש הבחירה בין בתי הספר. אושר ברוב קולות: 5 בעד, 2 נגד, 1 נמנע. 946 — שלושה מבנים יבילים ל\"אורות יהודה\": ₪500 אלף מגושרים מקרן מבני ציבור עד שיתקבלו ההכנסות שיוחזרו ישירות לקרן, סידור שצורי דותן תהה על עיתוי החזרתו. אושר ברוב קולות: 5 בעד, טליה מרכוס נגד, אביטל כהן נמנעה.", en: "Four capital budgets. 515 (sewage maintenance and repairs) and 523 (pipe rehabilitation) passed unanimously: ₪1.5M moved from the capital fund to the sewage TaBaR, plus ₪600K from the pipe-rehabilitation fund and ₪100K already in the regular budget, part of the Te’ena water-system works, where the contractors are already down at the sewage lines. 945 (a portable classroom block for the Ariel school in Tamar): demand has grown and pupils arrive from other neighbourhoods, and since Efrat has no catchment zones the council has no control over enrolment numbers; beyond the structures themselves, roughly ₪100K per classroom is needed for infrastructure. The debate was heated: Avital Cohen demanded \"real numbers\" and argued the plenum had already voted on this, and Avi Hadida clashed with the mayor over school-choice policy. Passed by majority: 5 for, 2 against, 1 abstention. 946 (three portable buildings for Orot Yehuda): ₪500K bridged from the public-buildings fund until income arrives and is returned directly to that fund, an arrangement whose repayment timing Tzuri Dotan questioned. Passed by majority: 5 for, Talia Marcus against, Avital Cohen abstaining." } },
        { num: 8, he: "בחירת נציג לאיגוד ערים לאיכות הסביבה", en: "Choose a rep to the environmental cities association",
          details: { he: "לאפרת לא היה נציג באיגוד ערים לאיכות הסביבה אזור יהודה: לאורך השנים כיהן בתפקיד מנהל אגף שפ\"ע, ומאחר שהמשרה מאוישת כעת רק בממלא מקום ביקש ראש המועצה שהמליאה תאשר אותו עצמו — לפחות לתקופת ביניים — כדי שלא להיעדר מהצבעות באיגוד. אביטל כהן שאלה אם אין מי שתואצל עליו הסמכות והגזבר הציע למנות גם ממלא מקום. אושר פה אחד.", en: "Efrat had no representative on the Judea regional environmental cities association: the post was historically held by the head of the sanitation department, and since that job is currently filled only by an acting appointee the mayor asked the plenum to approve him personally, at least on an interim basis, so Efrat is not absent from the association’s votes. Avital Cohen asked whether the authority could not be delegated to someone else and the treasurer suggested naming a deputy as well. Approved unanimously." } },
        { num: 9, he: "עדכוני ראש מועצה", en: "Mayor\u2019s updates",
          details: { he: "ראש המועצה דיווח שהשר עמיחי אליהו ביקר באפרת ובבריכות שלמה באותו יום, ושנעשית עבודה על החלטת ממשלה בנושא בריכות שלמה — במתכונת שנעשתה לארמונות החשמונאים — שתאפשר לאוצר לתקצב את האתר בעשרות מיליונים, מאמות המים ועד מרכז מורשת. ברקע, הרשות הפלסטינית הודיעה על הנחת אבן פינה למסגד באתר; לדבריו צה\"ל ומתפ\"ש מטפלים בעניין, והערכתו שמדובר בעיקר בכותרות ושהמיקום מחוץ למתחם. מורדות הזית: נותרה ועדה אחת, ובתקווה ששיווק יתחיל בתחילת אוגוסט — לא הכול, חלק יעבור שינוי תב\"ע — ותוך 45 עד 60 יום יהיו זוכים ואפשר יהיה לצאת לפיתוח. שגרירות ארה\"ב קיימה באפרת בשנית את אירוע 250 השנה לארה\"ב: הקונסול הכללי ו-50 מעובדי השגרירות, כ-70 משפחות; השגריר ביטל בשל פגישה אצל ראש הממשלה. לבסוף, בעקבות תלונות ודיון ציבורי בפייסבוק על אופן ההתנהלות של המודדים, נמסר שחברת מדידות נוספת שהובאה כדי לזרז את מדידות הארנונה התגלתה כבלתי מספקת לאחר כחודש וחצי: מדידותיה (כ-80 דירות) בוטלו וכ-200 בתי אב נמדדים מחדש.", en: "The mayor reported that Minister Amichai Eliyahu had visited Efrat and Solomon’s Pools that day, and that work is under way on a government decision on Solomon’s Pools, on the model used for the Hasmonean Palaces, which would let the Treasury fund the site in the tens of millions, from the aqueducts through to a heritage centre. Against that, the Palestinian Authority had announced a cornerstone-laying for a mosque at the site; he said the IDF and COGAT are handling it, and judged it mainly a bid for headlines with the location outside the compound itself. Mordot HaZayit: one committee remains, with marketing hoped for in early August (not of the whole site, as part will go through a zoning change) and winners within 45 to 60 days, after which development can start. The US Embassy held its 250th-anniversary event in Efrat for the second time: the Consul General and 50 embassy staff, some 70 families attending; the ambassador cancelled for a meeting with the prime minister. Finally, following complaints and a public row on Facebook about how surveyors were conducting themselves, it was reported that a second surveying firm brought in to speed up the arnona re-measurement proved unsatisfactory after about six weeks: its measurements, some 80 apartments, were scrapped and roughly 200 households are being re-measured." } }
      ]
    },
    {
      id: "nov3",
      date: "2026-11-03",
      hebrew_date: "כ\"ג חשוון התשפ\"ז",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Avi Hadida", "Dana Spiegel"],
      total_speaker_turns: 152,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "ישי פליישר, שחזר מסבב בחירות ברחבי הארץ, נשא דבר תורה לפרשת חיי שרה לקראת שבת חברון — שבת שאליה מגיעים לדבריו 30–40 אלף איש. הוא עמד על קניין מערת המכפלה בידי אברהם כקניין הראשון בארץ ישראל, והציע פרשנות ל\"ותיפול מעל הגמל\": רבקה ראתה את יצחק מתפלל מרחוק ונכנסה לאותו תדר, כמו קולן המרטיט קולן שני בלי מגע. מכאן, לדבריו, גם המועצה צריכה להיות קשובה לתושבים ולשדר בחזרה את אותו תדר.", en: "Yishai Fleisher, back from a nationwide election campaign tour, gave a teaching on Parashat Chayei Sarah ahead of Shabbat Chevron, a weekend that he said draws 30,000–40,000 people. He dwelt on Abraham’s purchase of the Cave of the Patriarchs as the first acquisition in the Land of Israel, and offered a reading of \"and she fell from the camel\": Rebecca saw Isaac praying in the distance and entered the same frequency, as a tuning fork sets a second fork ringing without touching it. The council, he argued, should likewise listen to residents and transmit the same frequency back." } },
        { num: 2, he: "יו\"ר מועצת הנוער", en: "Youth council chair",
          details: { he: "אריאל לאווי, תלמידת כיתה י\"ב באולפנת אוריה ותושבת תמר ודגן, הוצגה כיו\"ר מועצת הנוער החדשה לאחר שנתיים במועצת הנוער. סגן היו\"ר מרחביה אפרתי כבר בורך בישיבה הקודמת. לאווי מסרה שמשקיף קבוע מטעם מועצת הנוער ייבחר עד המליאה הבאה — תפקיד שנותר פנוי מאז סיום כהונתה של נילי.", en: "Ariel Lavi (a twelfth-grader at Ulpanat Oriya, a resident of Tamar and Dagan, and two years into youth-council work) was presented as the new youth-council chair; deputy chair Merhavia Efrati had been welcomed at the previous meeting. Lavi said a permanent youth-council observer would be chosen by the next plenum, a seat vacant since Nili’s term ended." } },
        { num: 3, he: "אישור פרוטוקול 6.10.2026", en: "Approval of the 06/10/26 protocol",
          details: { he: "אושר פה אחד. ראש המועצה ציין כאירוע נדיר שחנני פייגין, השולח בדרך כלל הערות מפורטות על נוסח הפרוטוקול, לא העיר הפעם דבר.", en: "Approved unanimously. The mayor noted as a rarity that Hanani Feigin, who usually sends detailed corrections to the draft protocol, had none this time." } },
        { num: 4, he: "הארכת תוקף חוקי עזר", en: "Extension of by-laws",
          details: { he: "שלושה חוקי עזר בשתי קבוצות, כולם אושרו פה אחד. היטל שמירה: המועצה הצהירה בעבר שאגרת השמירה לא תעלה עד 2029, ובמקום האישור השנתי שדורש משרד הפנים הוארך התוקף בבת אחת לשנתיים, עד 31.12.2028. מנחם שפיץ שאל מה יקרה אם תעריפי השמירה יעלו, שהרי תקציב השמירה סגור ואסור שייווצרו בו רווח או הפסד; הגזבר השיב שקב\"ט המועצה אישר שהיקף השמירה הנוכחי עומד בתקציב, ושההחלטה ניתנת לשינוי בכל עת — \"גם עוד חודש\". אגרת והיטל ביוב הוארכו אף הם עד 31.12.2028 ללא שינוי במחיר, על רקע כוונת המדינה להעביר את טיהור השפכים למפעל אזורי משותף לביתר עילית, צור הדסה, גוש עציון, אפרת ומטה יהודה דרך חברת \"מי שמש\" — מהלך שטרם ניתן להצביע עליו כי תקציבו אינו ידוע. הובהר שאגרת ביוב משולמת לפי צריכת מים ואילו היטל ביוב משולם בעת בנייה. בעקבות הדיון התחייב הגזבר להעביר לחברי המועצה דו\"ח קרנות מדורג לשנים 2023–2026, ובהמשך לבקשת חנני פייגין — גם בפילוח לפי שכונות. (סדר היום הנדפס נקב בטעות ב-2027.)", en: "Three by-laws in two groups, all approved unanimously. Shmira levy: the council had previously declared the levy would not rise before 2029, so rather than the annual re-approval the Interior Ministry requires, it was extended two years at once, to 31/12/2028. Menachem Spitz asked what happens if shmira rates rise, since the shmira budget is ring-fenced and may run neither profit nor loss; the treasurer replied that the council security officer had confirmed the current shmira provision fits the budget, and that the decision can be revisited at any time: \"even a month from now.\" The sewage fee and sewage levy were likewise extended to 31/12/2028 with no price change, against the backdrop of a state plan to move wastewater treatment to a regional plant shared by Beitar Illit, Tzur Hadassah, Gush Etzion, Efrat and Mateh Yehuda via the Mei Shemesh utility, a move not yet ready for a vote because its cost is unknown. It was clarified that the sewage fee is charged by water consumption while the sewage levy is paid when building. Following the discussion the treasurer undertook to give members a year-by-year funds report for 2023–2026, and at Hanani Feigin’s request a breakdown by neighbourhood as well. (The printed agenda mistakenly said 2027.)" } },
        { num: 5, he: "אישור תאריכי ישיבות 2027", en: "Approve the 2027 meeting dates",
          details: { he: "אושרו פה אחד אחד-עשר מועדי ישיבות ל-2027 — מעל המינימום הנדרש בחוק — מ-5.1 ועד 7.12, בדילוג על אוגוסט כמדי שנה. ראש המועצה ציין שישיבה שלא מן המניין לאישור תקציב 2027 צפויה ב-23.12.2026, ושטיוטת התקציב תישלח זמן רב מראש כדי לאפשר דיונים מוקדמים.", en: "Eleven meeting dates for 2027 were approved unanimously, above the statutory minimum, running from 5 January to 7 December, skipping August as usual. The mayor noted that an extraordinary meeting to approve the 2027 budget is expected on 23/12/2026, and that a draft budget would be circulated well in advance to allow discussion first." } },
        { num: 6, he: "הוספת חבר לוועדת עלייה וקליטה", en: "Add a member to the aliyah & absorption committee",
          details: { he: "נדחה לישיבה הבאה ולא התקיימה הצבעה. בעקבות החלטת המועצה שלא למנות בני זוג נשואים לשתי ועדות, סוכם שרחל יבלון תכהן בוועדת עלייה וקליטה ושוועד הורי צמי\"ד יציע שם אחר לוועדת הרווחה במקום שמואל יבלון — אך עד מועד הישיבה השם טרם התקבל.", en: "Deferred to the next meeting with no vote. Following the council’s decision not to seat a married couple on two committees, it was agreed that Rachel Yablon would serve on the aliyah and absorption committee and that the special-needs parents committee would nominate someone other than Shmuel Yablon for the welfare committee, but by the time of the meeting no name had arrived." } },
        { num: 7, he: "עדכוני ראש מועצה", en: "Mayor\u2019s updates",
          details: { he: "ראש המועצה דיווח שהתקבלה חתימת האלוף על דמ\"צ לגבעה ד’ (התקבלה במחיאות כפיים), ושכעת נעשה מאמץ להשיג לה תקציב. הקו העירוני הפנימי, קו 11, יידחה מנובמבר לדצמבר אך יופעל באוטובוס עירוני נמוך-רצפה — נגיש יותר, עלייה משלוש דלתות, ואסור לו לצאת מגבולות אפרת והגוש; הוא ייצא פעמיים בשעה מסובת התאנה ופעמיים מהדגן, בין 05:00 לחצות. קו 377 ישנה מסלול ויתחיל מכפר עציון, ושינויים צפויים ברכבת ישראל חייבו בקשה דחופה לעדכן את לוחות הזמנים של קו 409 המזין אליה. בנוסף: התקדמות ניכרת לקראת הסכם עם חוות עיטם לאחר שצומצמה הנוכחות בכוכב יהודה; הצבא הביע נכונות עקרונית לפריצת הדרך; קריית החינוך דרך אבות ונווה שמואל נקראה על שם משפחת מיצנר; חסימה של רבע שעה בש.ג. הדרומי נגרמה משופל שנכנס לחפור את בית המדרש החדש של נווה שמואל; נפתחו חוגי שחייה לכלל כיתות ה’ ביישוב; התקבלה מלוא השתתפות מפעל הפיס בבריכה (כ-₪900 אלף במנה האחרונה) והתרומה של 2.5 מיליון דולר; חוות נעלה תעבור לחורשת הזית רק בעוד כשלושה חודשים בשל הסדרה ורישוי, ועם המעבר השטח בתאנה יפונה לחלוטין; וכביש 60 נקרא מעתה \"דרך התנ\"ך\" והשילוט כבר מוצב.", en: "The mayor reported that the general had signed the plan for Giva D, greeted with applause, and that work is now on securing its budget. The internal town bus, line 11, slips from November to December but will run with a low-floor city bus: more accessible, boarding through three doors, and barred from leaving Efrat and the Gush. It will run twice an hour from the Te’ena roundabout and twice from Dagan, between 05:00 and midnight. Line 377 will be rerouted to start from Kfar Etzion, and pending Israel Railways changes forced an urgent request to revise the timetable of line 409, which feeds the train. Also reported: substantial progress toward an agreement with the Eitam farm after the presence at Kochav Yehuda was reduced; the army has agreed in principle to the road breakthrough; the Derech Avot and Neve Shmuel education campus was named for the Mitzner family; a fifteen-minute blockage at the southern gate was caused by a loader arriving to dig the foundations of Neve Shmuel’s new beit midrash; swimming classes opened for every fifth-grade class in Efrat; the full Mifal HaPayis contribution to the pool arrived (roughly ₪900K in the final instalment) along with the $2.5M donation; the Na’aleh therapeutic farm will move to Horshat HaZayit only in about three months because of surveying and licensing, and on moving, the Te’ena site will be cleared completely; and Route 60 is now named \"Derech HaTanach\", with signage already up." } },
        { num: 8, he: "הצגת דו\"ח רבעוני", en: "Quarterly report presentation",
          details: { he: "הגזבר שרון הורוביץ הציג כנדרש בחוק דו\"ח חציוני — ללא הצבעה. התקציב השוטף למחצית הראשונה של 2026 הסתיים בגירעון של ₪1,290,000, בלי שנלקחו כספים מהקרנות. הגזבר מנה את הסיבות: ההנחה התקציבית ששיווק מורדות הזית יניב היטלי השבחה לא התממשה; חריגה גדולה בהוצאות ניקיון בשטחים הפתוחים ובמוסדות החינוך; פיצוצי מים ופחת מים; וטעות חישובית בסעיף המים בהכנת התקציב. לשאלת מנחם שפיץ אם יש סיכוי לסיים את 2026 מאוזנים השיב הגזבר \"לא גבוה, אבל נראה\". ראש המועצה מסר שהדו’’ח הוצג שבועיים קודם לכן למנהלת מחוז במשרד הפנים יחד עם תוכנית לסגירת הפער, שהיא התרשמה לטובה וביקשה לקבל את טיוטת תקציב 2027 עוד לפני אישורה במועצה. הגזבר הזהיר ש-2027 תהיה שנה מאתגרת.", en: "Treasurer Sharon Horowitz presented the statutory half-year report, no vote. The operating budget for the first half of 2026 closed ₪1,290,000 in deficit, with no money drawn from the funds. He listed the causes: the budgeted assumption that marketing Mordot HaZayit would yield betterment levies did not materialise; a large overrun on cleaning, both in open areas and in school buildings; burst pipes and water loss; and a calculation error in the water line when the budget was drawn up. Asked by Menachem Spitz whether there was a chance of ending 2026 balanced, the treasurer answered \"not high, but we’ll see.\" The mayor said the report had been presented two weeks earlier to the Interior Ministry district director together with a plan to close the gap, that she was favourably impressed, and that she asked to see the draft 2027 budget before the council approves it. The treasurer warned that 2027 will be a challenging year." } }
      ]
    },
    {
      id: "oct6",
      date: "2026-10-06",
      hebrew_date: "כ\"ה תשרי התשפ\"ז",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 8,
      absent: ["Avi Hadida", "Yishai Fleisher", "Ariella Perry"],
      total_speaker_turns: 334,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "דבר תורה לפתיחת הישיבה.", en: "An opening Torah teaching." } },
        { num: 2, he: "אישור פרוטוקול 1.9.2026", en: "Approval of the 01/09/26 protocol",
          details: { he: "אושר ברוב קולות. טליה מרכוס לא השתתפה בהצבעה משום שלא נכחה בישיבת ספטמבר. חנני פייגין ציין שהפעם נפלו בפרוטוקול טעויות רבות מהרגיל.", en: "Approved by majority. Talia Marcus did not vote because she had not attended the September meeting. Hanani Feigin noted the protocol contained unusually many errors this time." } },
        { num: 3, he: "מכתב משרד הפנים - עדכון", en: "Interior Ministry letter: update",
          details: { he: "ראש המועצה הקריא מכתב שהתקבל באותו יום ממנכ\"ל משרד הפנים ישראל אוזן, ולפיו אפרת סווגה \"רשות יציבה\" על בסיס הדו\"ח הכספי המבוקר לשנת 2025. הגזבר שרון הורוביץ ציין שהסיווג מחייב גם דוחות ביקורת נקיים, אפס חריגות שכר והגשה בזמן, ושהדרגה היחידה שמעליה — \"רשות איתנה\" — פתוחה רק לרשות שאינה מקבלת מענק איזון.", en: "The mayor read out a letter received that afternoon from Interior Ministry director-general Israel Ozen classifying Efrat as a \"stable authority\" on the basis of its audited 2025 financial report. Treasurer Sharon Horowitz noted the classification also requires clean audit reports, zero payroll overruns and on-time filing, and that the only higher grade, \"robust authority\", is open only to authorities that receive no balancing grant." } },
        { num: 4, he: "ניקיון בבית ספר עשה חיל", en: "Cleaning at the Ose Chayil school",
          details: { he: "ארבע תושבות — אביטל מטלון, אירית רוזנפלד, אריאלה גבאי ודלית מרדכי — הוזמנו להציג את מצב הניקיון בבית הספר. לדבריהן מועסקת מנקה אחת בלבד לארבע שעות בבוקר על פני שטח גדול, השירותים אינם נקיים, ולעיתים בית הספר נמצא בבוקר פתוח ומואר. הגזבר הסביר שמשרד החינוך מתקצב ניקיון לפי מספר תלמידים וכיתות תקן ולא לפי שטח, ולכן המועצה מממנת בעשה חיל יותר מפי שניים מהתקן. לא התקיימה הצבעה.", en: "Four residents (Avital Matalon, Irit Rosenfeld, Ariella Gabai and Dalit Mordechai) were invited to describe the state of cleaning at the school. They said a single cleaner works four morning hours across a large campus, the toilets are not clean, and the building is sometimes found open and lit in the morning. The treasurer explained that the Education Ministry funds cleaning by pupil and classroom count rather than by floor area, so the council funds more than double the standard at Ose Chayil. No vote was held." } },
        { num: 5, he: "הצגת מזכירות מועצת הנוער החדשה", en: "The new youth-council secretariat",
          details: { he: "הוצגו חברי מזכירות מועצת הנוער הנבחרת. אורי שיין, יו\"ר מועצת הנוער היוצא, סיכם שנתיים בתפקיד, ומרחביה אפרתי, סגן היו\"ר הנכנס, הוצג למליאה. נמסר שתפקיד המשקיף במליאה ייבחר בשבועות הקרובים.", en: "The incoming youth-council secretariat was presented. Ori Shein, the outgoing youth-council chair, summed up two years in the role, and Merhavia Efrati, the incoming deputy chair, was introduced to the plenum. The plenum observer post was said to be due for election in the coming weeks." } },
        { num: 6, he: "צירוף הורי ילדי צמי\"ד לוועדות המועצה", en: "Adding parents of special-needs children to council committees",
          details: { he: "באפרת כ-200 משפחות של ילדי צמי\"ד. לאחר פגישה עם ועד ההורים סוכם שהוועד יציע נציגים לוועדות המועצה. אושרו פה אחד: שמואל יבלון לוועדת עלייה, רחל יבלון לוועדת רווחה, ואחינועם קלר ליברמן לוועדת חינוך כמשקיפה — משום שוועדת החינוך הוגדרה בתחילת הקדנציה כוועדה של בעלי תפקיד.", en: "Efrat has some 200 families of children with special needs. After a meeting with their parents committee it was agreed the committee would nominate representatives to council committees. Approved unanimously: Shmuel Yablon to the aliyah committee, Rachel Yablon to the welfare committee, and Achinoam Keller Liberman to the education committee as an observer, the education committee having been defined at the start of the term as a committee of office-holders." } },
        { num: 7, he: "דיון - הצבת שמות רחובות ומספרי בתים על הבניינים", en: "Discussion: street names and house numbers on buildings",
          details: { he: "ראש המועצה הציג את הנושא בעקבות פניות מתנדבי מד\"א, שמאבדים דקות יקרות באיתור בתים ללא מספר. עו\"ד מוטי מושלין מסר בשם היועמ\"ש עקיבא סילבצקי שהמועצה רשאית לקבוע מדיניות מספור (זוגי מול אי-זוגי) ולהטיל על התושב את האחריות והעלות. אושרה פה אחד הוצאת מכתב כללי לתושבים בנושא; לא נדרש חוק עזר חדש.", en: "The mayor raised the issue following approaches from Magen David Adom volunteers, who lose precious minutes locating unnumbered houses. Adv. Moti Mushlin, speaking for legal adviser Akiva Silvetzky, said the council may set a numbering policy (odd versus even sides) and place the duty and the cost on the resident. A general letter to residents was approved unanimously; no new by-law was required." } },
        { num: 8, he: "תב\"רים", en: "Capital projects (TaBaRs)",
          details: { he: "אושרו פה אחד שישה תב\"רים: 950 — שיפור המוכנות לחירום 2026, ₪59 אלף ממשרד הפנים (בעיקר גנרציה); 951 — מעלון הנגשה לתלמידה בעשה חיל, ₪112,100; 857 — תכנון צומת רחל אימנו, מוקטן מ-₪400 אלף ל-₪40 אלף לאחר שבישיבת יולי 2025 הוחלט על התוכנית המצומצמת של הזזת התחנה קדימה; 875 — שיפוץ אנדרטת שביל הגבורה, נסגר על ₪164,640 (ביטוח לאומי ₪42,640 במקום ₪51,440, בתוספת ₪10,000 מקרנות הרשות); 884 — תשתיות למטה הנוער, ₪25 אלף מוחזרים לקרן מבני ציבור מתוך ₪640 אלף שאושרו בעבר; 919 — קרנות ביוב, ₪1,311,000 ממשרד השיכון ועוד ₪1 מיליון מקרן הביוב, לאחר שמשרד הפנים דרש לסגור קרנות רב-שנתיות ולפתוח תב\"ר נפרד לכל פרויקט.", en: "Six TaBaRs were approved unanimously: 950: improving emergency readiness for 2026, ₪59K from the Interior Ministry (mainly generators); 951: an accessibility stair-lift for a pupil at Ose Chayil, ₪112,100; 857: planning for the Rachel Imenu junction, cut from ₪400K to ₪40K after the July 2025 meeting opted for the narrower plan of moving the bus stop forward; 875: refurbishing the Heroism Path monument, closed at ₪164,640 (National Insurance ₪42,640 instead of ₪51,440, plus ₪10,000 from council funds); 884: infrastructure for the youth headquarters, returning ₪25K to the public-buildings fund out of ₪640K previously approved; 919: sewage funds, ₪1,311,000 from the Housing Ministry plus ₪1M from the sewage fund, after the Interior Ministry required multi-year funds to be closed and a separate TaBaR opened per project." } },
        { num: 9, he: "מיתוג", en: "Branding",
          details: { he: "עדכון קצר בלבד: הצגת הסמל המוצע נדחתה משום שאיש המקצוע לא הגיע לישיבה. התקיים דיון קצר על ההבחנה בין סמל, לוגו וסלוגן.", en: "A brief update only: presentation of the proposed emblem was postponed because the professional did not arrive. A short exchange followed on the difference between an emblem, a logo and a slogan." } },
        { num: 10, he: "עדכוני ראש מועצה", en: "Mayor’s updates",
          details: { he: "הפינה החמה בדגן נפתחה כשבוע וחצי קודם לכן — פרויקט של תשעה חודשים של עמותת Just One חסד בהשקעה של למעלה מחצי מיליון שקל, פתוח 08:00-20:00; סלילת החניה באזור סיפתח ומרכז האומנים הושלמה. קו אוטובוס פנימי יחל לפעול בנובמבר לאחר שאפרת חצתה 20 אלף תושבים, בתדירות ממוצעת של כרבע שעה לשכונות. בציר 60 צפויה פתיחת שני הנתיבים מנווה דניאל צפונה, בכפוף לאישור המשטרה; שיקוע צומת שיירות עציון צפוי להיפתח בסוף דצמבר או בתחילת ינואר (בשלט מופיע פברואר). נחנך רחוב קדם בשכונת הקרוואנים בדקל — אביטל כהן ביקשה לרשום שהיא התנגדה לשם וביקשה \"מחר\". הועלתה ביקורת על הצבת מצלמות מהירות בכביש בגין ללא יידוע הציבור. נחנכה מועדונית בבית ספר עשה חיל בשיתוף עמותת שלווה.", en: "The Hapina Hachama warm corner in Dagan opened a week and a half earlier, a nine-month project by the Just One Chesed association with over half a million shekels invested, open 08:00–20:00; paving of the parking area by Siftach and the Artists Center was completed. An internal bus line will start running in November, now that Efrat has passed 20,000 residents, at an average of one service every quarter hour into the neighbourhoods. On Route 60, both northbound lanes from Neve Daniel are due to open once the police approve the traffic plan; the Shayarot Etzion junction underpass is expected around the end of December or early January (the sign says February). Kedem Street in the Dekel caravan neighbourhood was dedicated; Avital Cohen asked to record that she objected to the name and had requested \"Machar\". Criticism was raised over speed cameras installed on Begin road without notice to the public. An after-school club opened at the Ose Chayil school in cooperation with the Shalva association." } }
      ]
    },
    {
      id: "sep1",
      date: "2026-09-01",
      hebrew_date: "י\"ט אלול התשפ\"ו",
      title: { he: "ישיבת מועצה מן המניין", en: "Regular Council Meeting" },
      attendance_count: 9,
      absent: ["Shlomo Ben Tzvi", "Talia Marcus"],
      total_speaker_turns: 667,
      agenda: [
        { num: 1, he: "דבר תורה", en: "Torah teaching",
          details: { he: "צורי דותן, שבנו הבכור חוגג בר מצווה בשבת הקרובה (פרשות ניצבים-וילך), עסק בפסוק \"ולא אתכם לבדכם אנכי כרת את הברית הזאת... ואת אשר איננו פה עמנו היום\": הברית נכרתת גם עם הדורות שעוד לא נולדו. מכאן למועצה: ההחלטות שמתקבלות סביב השולחן, בתכנון ובבנייה במיוחד, ישפיעו על המקום עוד 50 ו-100 שנה, ולכן צריך לקבל אותן בענווה ובראייה רחוקה.", en: "Tzuri Dotan, whose eldest son was to celebrate his bar mitzvah that Shabbat (Nitzavim-Vayelech), spoke on the verse \"not with you alone do I make this covenant... but also with him who is not here with us this day\": the covenant binds generations not yet born. He applied it to the council: decisions taken around this table, on planning and building above all, will shape the town 50 and 100 years on, and should be made with humility and a long view." } },
        { num: 2, he: "אישור פרוטוקול 7.7.2026", en: "Approval of the 07/07/26 protocol",
          details: { he: "אושר ברוב קולות. אבי חדידה נמנע ואמר שלא הספיק לקרוא את הפרוטוקול. ראש המועצה ציין שהשיב להערות שהעביר חנני פייגין.", en: "Approved by majority. Avi Hadida abstained, saying he had not managed to read it. The mayor noted he had answered the comments Hanani Feigin sent in." } },
        { num: 3, he: "עדכון על פתיחת שנת הלימודים", en: "School-year opening update",
          details: { he: "מנהל אגף החינוך אמיר בן גל הציג שלושה עקרונות לעבודת האגף: מערכת מאורגנת שמאפשרת למידה, הון אנושי ורלוונטיות פדגוגית. מספר הילדים במערכת ממשיך לרדת, בעיקר ביסודי (כמעט 200 תלמידים פחות בשנתיים), בעוד שבעל-יסודי עדיין יש גידול; גנים נסגרים בכל שנה. בעשה חיל ירד מספר התלמידים מ-600 בתשפ\"ד ל-440 בתשפ\"ז, באריאל הוא עלה ל-437, ובאלומים נפתחו השנה שתי כיתות א' מתלמידי אפרת בלבד. מספר ילדי אפרת בישיבת אורות יהודה עלה מ-97 ל-146. בין היוזמות לשנה: תוכנית להטמעת בינה מלאכותית, מסגרת לתלמידים שנפלטו מכמה בתי ספר (כרגע לבנים בלבד), חיזוק צוותי ההוראה, מרכז חדשנות רשותי בשיתוף המרכז האקדמי גורדון, ואמנה שגיבשו ועדי ההורים וועדת החינוך להגבלת טלפונים בבתי הספר היסודיים. אביטל כהן אמרה שכל בתי הספר באפרת צריכים לקלוט תלמידי חינוך מיוחד. עיקר הוויכוח היה על הניקיון בבתי הספר: ראש המועצה תיאר מחסור חמור במנקים מאז המלחמה וסיפר שביקש מהחטיבה לאשר פיילוט של עובדות מוואדי ניס, ושהבקשה לא אושרה; אבי חדידה טען שהחברה המבצעת התחייבה במכרז שלא להסתמך על עובדים כאלה; ישי פליישר ביקש לרשום בפרוטוקול שהוא מתנגד לעובדים כאלה בבתי הספר; אביטל כהן ביקשה שמנהל אגף שפ\"ע יגיע לישיבה הבאה; ואריאלה פרי אמרה שהתשובות אינן מקובלות עליה, הצביעה בעיקר על עשה חיל והציעה ועדת היגוי שתתחיל להיערך לשנה הבאה כבר במאי. צורי דותן ציין שבן גל הכין את פתיחת השנה בזמן שירות מילואים בלבנון. ללא הצבעה.", en: "Education director Amir Ben Gal set out three principles for the department: an organised system that enables learning, human capital, and pedagogical relevance. The number of children in the system keeps falling, mainly in primary schools (nearly 200 fewer pupils in two years), while secondary numbers are still growing, and kindergartens close every year. Ose Chayil fell from 600 pupils in 2023-24 to 440 in 2026-27, Ariel grew to 437, and this year Alumim opened two first-grade classes from Efrat pupils alone. The number of Efrat pupils at the Orot Yehuda yeshiva rose from 97 to 146. Plans for the year include an AI programme in the schools, a framework for pupils who have dropped out of several schools (boys only for now), support for teaching staff, a municipal innovation centre with Gordon Academic College, and a charter drawn up by parents' committees and the education committee to restrict phones in primary schools. Avital Cohen said every school in Efrat should take special-education pupils. Most of the debate was about cleaning in the schools: the mayor described a severe shortage of cleaners since the war and said he had asked the brigade to approve a pilot bringing in women workers from Wadi Nis, which was not approved; Avi Hadida argued the contractor had committed in its tender not to rely on such workers; Yishai Fleisher asked to record that he opposes such workers in the schools; Avital Cohen asked for the head of the sanitation department to attend the next meeting; and Ariella Perry said the answers were not acceptable to her, pointed above all to Ose Chayil, and proposed a steering committee to start preparing for next year as early as May. Tzuri Dotan noted that Ben Gal prepared the opening while on reserve duty in Lebanon. No vote." } },
        { num: 4, he: "עדכון חוות עיטם - אפשרויות משפטיות", en: "Eitam Farm update: legal options",
          details: { he: "לבקשת מנחם שפיץ סקר היועמ\"ש עקיבא סילבצקי את האפשרויות המשפטיות מול חוות עיטם ומול אתר הקרוואנים של מכינת נטע שורק בתמר. בתמר: לדבריו התיק הועבר לפרקליטות דרך משרד הביטחון, אך טרם הוגש כתב תביעה. ראש המועצה הסביר שמכרז השיווק בתמר מוכן, והמדינה ממתינה רק לוודאות שהקרוואנים יפונו; לדבריו, מאחר שהמכינה עצמה אינה פועלת זו השנה השלישית ומבניה מושכרים לכ-15 משפחות, המחויבות שלו כלפיה פגה. מנחם שפיץ אמר שתמר מעכבת 110 יחידות דיור כבר כמה שנים. בעיטם: נבנה שם שלד של בית כנסת קבע מבטון, ולפי מהנדסת המועצה משרד השיכון הודיע שלא יממן תכנון באזורים שבהם נבנה שלא כדין. סילבצקי הציג שלוש דרכים: צו הריסה מנהלי בסמכות המועצה לאחר שימוע, הליך פלילי בבית משפט, שאורך זמן רב יותר, או פנייה למנהל האזרחי, שהודיע שיפעל אם יתבקש. הוא המליץ גם להחליט שכל בנייה חדשה שם טעונה אישור המליאה. ראש המועצה אמר שהחווה חשובה לאחיזה בקרקע, שאנשיה הצהירו שיתפנו ביום שיגיעו המכרזים, ושצווי ההריסה נועדו רק ליתר ביטחון. אביטל כהן אמרה שהריסת מבנה בגבעה ליד אפרת היא \"אירוע שיזכיר פה תקופות חשוכות בהיסטוריה של הציונות\", וישי פליישר הציע להוסיף שם קרוואנים בניהול המועצה. אושרה ברוב קולות (7 מול 2) הצעת מנחם שפיץ להקים ועדה מצומצמת לטיפול בעיטם ובמכינת נטע שורק: שפיץ, חנני פייגין, צורי דותן ואבי חדידה, יחד עם ראש המועצה. ישי פליישר ואביטל כהן הצביעו נגד.", en: "At Menachem Spitz's request, legal adviser Akiva Silvetzky reviewed the council's legal options regarding Eitam Farm and the caravan site of the Neta Sorek pre-army academy in Tamar. On Tamar: the case has been passed to the State Attorney's Office through the Defence Ministry, but no claim has been filed. The mayor explained that the marketing tender for Tamar is ready and the state is waiting only for certainty that the caravans will be removed; since the academy itself has not operated for a third year and its buildings are rented out to some 15 families, he said, his commitment to it has lapsed. Menachem Spitz said Tamar has held up 110 housing units for several years. On Eitam: the concrete skeleton of a permanent synagogue has gone up, and according to the council engineer the Housing Ministry said it will not fund planning in areas with unlawful building. Silvetzky set out three routes: an administrative demolition order, within the council's powers after a hearing; criminal proceedings in court, which take longer; or asking the Civil Administration, which has said it will act if asked. He also recommended deciding that any new building there needs the plenum's approval. The mayor said the farm matters for holding the land, that its people have declared they will leave the day the tenders arrive, and that demolition orders are only a safeguard. Avital Cohen said demolishing a structure on a hill near Efrat would \"recall dark periods in the history of Zionism\", and Yishai Fleisher proposed adding council-run caravans there. Menachem Spitz's proposal to set up a small committee on Eitam and the Neta Sorek academy passed by majority, 7 to 2: Spitz, Hanani Feigin, Tzuri Dotan and Avi Hadida, together with the mayor. Yishai Fleisher and Avital Cohen voted against." } },
        { num: 5, he: "קרן אבלו לוועדת החינוך במקום יאיר דיטשר", en: "Keren Avlo to the education committee in place of Yair Ditcher",
          details: { he: "אושר פה אחד מינויה של קרן אבלו, נציגת הסיעה של דנה שפיגל, לוועדת החינוך במקום יאיר דיטשר. שפיגל ציינה שקרן היא שהציעה את אמנת הטלפונים. צורי דותן ביקש שהיו\"רים החדשים שייבחרו בבתי הספר יצורפו לוועדה אוטומטית; ראש המועצה אמר שאפשר יהיה לעשות זאת כשיתקבלו שמותיהם.", en: "Approved unanimously: Keren Avlo, representing Dana Spiegel's faction, joins the education committee in place of Yair Ditcher. Spiegel noted that Avlo proposed the phone charter. Tzuri Dotan asked that the new chairs chosen by the schools join the committee automatically; the mayor said that could be done once their names are in." } },
        { num: 6, he: "צירוף משה זרצקי לוועדת צעירים", en: "Moshe Zaretsky joins the young-adults committee",
          details: { he: "אושר פה אחד, לפי הצעת טליה מרכוס. צורי דותן וחנני פייגין העירו שהוועדה אינה סטטוטורית (היא ועדת משנה של ועדת החינוך) ואין חובה לאשר את המינוי במליאה.", en: "Approved unanimously, on Talia Marcus's proposal. Tzuri Dotan and Hanani Feigin remarked that the committee is not statutory (it is a subcommittee of the education committee), so the appointment did not strictly need the plenum." } },
        { num: 7, he: "מינוי יו\"ר לוועדת הרווחה", en: "Welfare committee chair",
          details: { he: "אושר פה אחד מינויה של אריאלה פרי ליו\"ר ועדת הרווחה, במקום ברוך שוגרמן שנפרד מהתפקיד בישיבה הקודמת. פרי אמרה שתכנס את הוועדה כארבע פעמים בשנה.", en: "Ariella Perry was approved unanimously as chair of the welfare committee, succeeding Baruch Shugarman, who stepped down at the previous meeting. Perry said she would convene it about four times a year." } },
        { num: 8, he: "אישור לקיחת אשראי להשלמה וסגירה של תב\"רים ולפיתוח", en: "Approval of credit to complete and close TaBaRs and for development",
          details: { he: "הגזבר שרון הורוביץ ביקש אישור ללקיחת אשראי של עד 17 מיליון ש\"ח, הלוואת הפיתוח הראשונה בקדנציה מלבד ההלוואה לתשלום פסק הדין. הרכיבים: השלמת חוסרים בתב\"רים ותיקים, ובהם תב\"ר שפ\"ע שנפתח ב-2009 (637 אלף ש\"ח) ומרכז הספורט והבריכה, שצפוי להיסגר בחוסר של כ-2.8 מיליון ש\"ח מתוך פרויקט של כ-45 מיליון (ראש המועצה: בתחילת הקדנציה עמד החוסר על יותר מ-5 מיליון); חידוש הפחים המוטמנים; תב\"עות; סניף עזרא בתמר, שחסר לו כמיליון וחצי ש\"ח מעבר ל-1.8 מיליון ממשרד החינוך ולתרומה; גני משחקים; חניות ברחוב בית הבחירה בתמר; והלוואות עבור החברה הכלכלית, שעליה חוב עבר של 2 מיליון ש\"ח במורדות התאנה (קירות תמך שנבנו ללא אישור משרד השיכון), הפסד של 1.4 מיליון ש\"ח בדוחות 2025 וחוב שוטף של 880 אלף ש\"ח למועצה. לדברי הגזבר ההלוואה תוחזר מהתקציב השוטף לאורך 15 שנה, וחלק גדול מההחזר צפוי להיות ממומן במענק האיזון החל מ-2028. ראש המועצה הדגיש שמדובר בתקרה, שהכסף יילקח רק לסעיפים שיאושרו, ושהחלק של החברה הכלכלית מותנה באישור הדירקטוריון שלה. אבי חדידה אמר שהחומר לא נשלח מראש, ביקש לדחות את ההצבעה ולקבל את דוח סגירת התב\"רים של 2023, ויצא לפני ההצבעה. מנחם שפיץ אמר שהריבית על האוברדראפט בבנק גבוהה בערך פי שניים מעלות ההלוואה, וישי פליישר שאל איך היא תוחזר. אושר ברוב קולות; אביטל כהן הצביעה נגד. במהלך הדיון אמר ראש המועצה שאת הפיתוח במורדות הזית תבצע חברת ערים ולא המועצה (\"לצערנו הרב\"); המנכ\"לית הסבירה שהדבר טרם פורסם משום שהם עדיין ממתינים לאישור, ואבי חדידה וחנני פייגין אמרו שלא עודכנו.", en: "Treasurer Sharon Horowitz asked for approval to take credit of up to ₪17M, the first development loan of this term apart from the loan taken to pay a court judgment. The components: closing shortfalls in old TaBaRs, among them a sanitation-department TaBaR opened in 2009 (₪637K) and the sports centre and pool, expected to close about ₪2.8M short on a project of some ₪45M (the mayor: at the start of the term the shortfall was over ₪5M); renewing the underground bins; zoning plans; the Ezra branch in Tamar, which still needs about ₪1.5M beyond ₪1.8M from the Education Ministry and a donation; playgrounds; parking on Beit HaBechira Street in Tamar; and loans for the economic company, which carries a ₪2M past debt at Mordot HaTe'ena (retaining walls built without Housing Ministry approval), a ₪1.4M loss in its 2025 accounts and ₪880K owed to the council. The treasurer said the loan would be repaid from the operating budget over 15 years, with much of the repayment expected to be covered by the balancing grant from 2028. The mayor stressed that this is a ceiling, that money will be drawn only for items that are approved, and that the economic company's share depends on its board's approval. Avi Hadida said the material had not been sent in advance, asked to defer the vote and to see the 2023 TaBaR closing report, and left before the vote. Menachem Spitz said the interest on the bank overdraft is about twice what the loan will cost, and Yishai Fleisher asked how it would be repaid. Approved by majority; Avital Cohen voted against. During the discussion the mayor said the development at Mordot HaZayit will be carried out by the Arim company rather than the council (\"unfortunately\"); the director-general explained this had not been announced because approval was still pending, and Avi Hadida and Hanani Feigin said they had not been told." } },
        { num: 9, he: "שינוי מורשה חתימה בבית ספר אלומים", en: "Change of signatory at the Alumim school",
          details: { he: "אושר פה אחד: נטעיה, ששבה משנת שבתון, חוזרת להיות מורשית החתימה במקום צורית, שסיימה את תפקידה כמנהלת וחוזרת להיות סגנית.", en: "Approved unanimously: Nata'ya, back from her sabbatical year, becomes the signatory again in place of Tzurit, who has finished as acting principal and returns to being deputy." } },
        { num: 10, he: "המלצות ועדת השמות", en: "Names committee recommendations",
          details: { he: "ועדת השמות, שהתכנסה ב-14 ביולי, המליצה על השם \"קדם\" לאתר הקרוואנים בדקל (ראש המועצה שאל אם זה ראשי תיבות של \"קרוואנים דקל מזרח\"). אביטל כהן אמרה ש-40 קרוואנים אינם שכונה והציעה \"רחוב המחר\"; בעקבות זאת הועלה להצבעה \"רחוב קדם\" במקום \"שכונת קדם\". אושר ברוב קולות: 4 בעד, 3 נגד (אביטל כהן, ישי פליישר, צורי דותן), וחנני פייגין נמנע.", en: "The names committee, which met on 14 July, recommended the name \"Kedem\" for the Dekel caravan site (the mayor asked whether it stood for \"Karavanim Dekel Mizrach\", Dekel East caravans). Avital Cohen said 40 caravans are not a neighbourhood and proposed \"HaMachar Street\"; the vote was then put as \"Kedem Street\" rather than \"Kedem neighbourhood\". Passed by majority: 4 for, 3 against (Avital Cohen, Yishai Fleisher, Tzuri Dotan), with Hanani Feigin abstaining." } },
        { num: 11, he: "עדכוני שכר", en: "Salary updates",
          details: { he: "המנכ\"לית יפה שטרית הביאה לאישור עדכוני שכר בחוזים אישיים, הנמדדים כאחוז משכר המנכ\"ל: יהודית אפללו, מנהלת אגף השירותים החברתיים, אחרי שנתיים (5%, פה אחד); אמיר בן גל, מנהל אגף החינוך, אחרי שנה (2.5%; אריאלה פרי נמנעה תחילה ושינתה את הצבעתה, ואושר פה אחד); אביטל ביטן, סגנית מנהל אגף החינוך, החל מינואר 2027 (פה אחד); ורחל אשר-הרוש, מהנדסת המועצה (5%), שאושר ברוב קולות: חנני פייגין וצורי דותן נגד ואריאלה פרי נמנעה. פרי אמרה שהיא מתבקשת להצביע בלי שנאמר לה \"חמישה אחוז ממה\", והמנכ\"לית השיבה שאי אפשר לפרט בפומבי את שכר העובדים.", en: "Director-general Yafa Shetrit brought salary updates on personal contracts, which are set as a percentage of the director-general's salary: Yehudit Aflalo, head of social services, after two years (5%, unanimous); Amir Ben Gal, education director, after one year (2.5%; Ariella Perry first abstained, then changed her vote, so it passed unanimously); Avital Bitan, deputy education director, from January 2027 (unanimous); and Rachel Asher-Harosh, the council engineer (5%), passed by majority with Hanani Feigin and Tzuri Dotan against and Ariella Perry abstaining. Perry said she was being asked to vote without being told \"five percent of what\", and the director-general replied that staff salaries cannot be detailed in public." } },
        { num: 12, he: "תב\"רים", en: "Capital budgets (TaBaRs)",
          details: { he: "חנני פייגין יצא מהישיבה לפני הדיון. ארבעה תב\"רים אושרו פה אחד: 947, פרויקט אנרגיה ברשות, תב\"ר חדש של 300 אלף ש\"ח (210 אלף ממשרד האנרגיה ו-90 אלף מקרן העודפים); 948, מכונה לאיסוף מכלי משקה ליד שער הפועלים, 152,831 ש\"ח, מתוכם 145 אלף שהמשרד להגנת הסביבה משלם ישירות לספק (אריאלה פרי העירה שהמכונה אינה עובדת חצי מהזמן, וראש המועצה השיב שהיא מתמלאת מהר); 523, שיקום צנרת, אישור מחדש לאחר שמשרד הפנים ביקש שכל 700 אלף הש\"ח יגיעו מהקרן במקום 100 אלף מהתקציב הרגיל; ו-949, רכב ביטחון לקרקעות במקום רכב שהתהפך בכביש הביטחון (הנהג לא נפגע): טויוטה היילקס משומשת ב-168 אלף ש\"ח, במימון כספי הביטוח (146 אלף) ותוספת מקרן מכירת ציוד.", en: "Hanani Feigin left the meeting before this item. Four TaBaRs were approved unanimously: 947, an energy project for the council, a new ₪300K TaBaR (₪210K from the Energy Ministry and ₪90K from the surplus fund); 948, a drink-container collection machine by the workers' gate, ₪152,831, of which ₪145K is paid by the Environmental Protection Ministry directly to the supplier (Ariella Perry remarked that it is out of order half the time; the mayor replied that it fills up fast); 523, pipe rehabilitation, re-approved after the Interior Ministry asked for all ₪700K to come from the fund instead of ₪100K from the regular budget; and 949, a security vehicle for the council's lands, replacing one that overturned on the security road (the driver was unhurt): a used Toyota Hilux for ₪168K, funded by the insurance payout (₪146K) plus a top-up from the equipment-sale fund." } },
        { num: 13, he: "עדכוני ראש המועצה", en: "Mayor’s updates",
          details: { he: "ראש המועצה שיבח את היועמ\"ש עקיבא סילבצקי על פתרון יצירתי שהביא להסכמה עם הקבלן במורדות התאנה ב', שם נתקע הפיתוח בגלל חובות, ויכוחים עם הקבלן ואיום בתביעות של מיליונים רבים; הקבלן ייכנס לעבודות הפיתוח. הוא הזכיר את מר לונברג משכונת הרימון, שהלך לעולמו, ולדבריו היה האדם היחיד באפרת שעבר את גיל 100. הממשלה אישרה, דרך משרד המורשת ובתקצוב משרד האוצר, 10 מיליון ש\"ח למרכז המורשת בריכות שלמה (לשעבר \"שער העיר\"): 8 מיליון בשנת התקציב הנוכחית ו-2 מיליון ב-2027; ראש המועצה זקף את ההישג בעיקר ליונתן מרקוס. בנופי כרמים (דקל מערב) לקחה הפרקליטות על עצמה לנהל משא ומתן על הפשרה שהציעה המועצה; לדבריו, המטרה הראשונה היא שהשכונה תיבנה.", en: "The mayor praised legal adviser Akiva Silvetzky for a creative solution that produced an agreement with the contractor at Mordot HaTe'ena B, where development had stalled over debts, disputes with the contractor and the threat of multi-million-shekel claims; the contractor will now start the development works. He remembered Mr. Lunberg of the Rimon neighbourhood, who had died and who was, he said, the only person in Efrat over 100. The government approved ₪10M, through the Heritage Ministry with Finance Ministry funding, for the Solomon's Pools heritage centre (formerly \"City Gate\"): ₪8M in the current budget year and ₪2M in 2027; the mayor credited Yonatan Marcus above all. On Nofei Kramim (Dekel West), the State Attorney's Office has taken on negotiating the compromise the council proposed; the first aim, he said, is that the neighbourhood gets built." } },
        { num: 14, he: "פרידה ממשקיפת מועצת הנוער נילי רשלבך", en: "Farewell to youth-council observer Nili Reshelbach",
          details: { he: "ראש המועצה הודה לנילי רשלבך, המשקיפה הראשונה מטעם מועצת הנוער, על שנתיים של השתתפות קבועה בישיבות והעניק לה תעודת הוקרה; הבחירות למועצת הנוער נקבעו לשבוע שאחרי. רשלבך אמרה שהתפקיד נתן לה הזדמנות לראות איך הדברים עובדים, ושהנוער מופתע לגלות שלחברי המועצה אכפת מדעתו. בסיום הודה ראש המועצה לחברי המועצה ואמר שהוא מעדיף מועצה שמתווכחת, דנה ומציעה הצעות על פני מועצה של \"כן, לא, והולכים הביתה\".", en: "The mayor thanked Nili Reshelbach, the first youth-council observer, for two years of steady attendance and presented her with a certificate of appreciation; youth-council elections were set for the following week. Reshelbach said the role let her see how things work, and that teenagers are surprised to find council members care what they think. The mayor closed by thanking the members, saying he prefers a council that argues, debates and makes proposals to one of \"yes, no, and home we go\"." } }
      ]
    }
  ],

  // Each vote records position for every voting member. Possible values: "for", "against", "abstain", "not_voting", "absent"
  votes: [
    {
      id: "vnv3a",
      meeting: "nov3", item: 3,
      title: { he: "אישור פרוטוקול 6.10.2026", en: "Approval of the 06/10/26 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vnv3b",
      meeting: "nov3", item: 4,
      title: { he: "חוק עזר היטל שמירה — הארכה עד 31.12.2028", en: "Shmira-levy by-law: extended to 31/12/2028" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vnv3c",
      meeting: "nov3", item: 4,
      title: { he: "חוקי עזר אגרת והיטל ביוב — הארכה עד 31.12.2028", en: "Sewage fee and sewage levy by-laws: extended to 31/12/2028" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vnv3d",
      meeting: "nov3", item: 5,
      title: { he: "אישור תאריכי ישיבות המועצה לשנת 2027", en: "Approve the 2027 council meeting dates" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vjl7a",
      meeting: "jul7", item: 3,
      title: { he: "אישור פרוטוקול 9.6.2026", en: "Approval of the 09/06/26 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vjl7b",
      meeting: "jul7", item: 5,
      title: { he: "מחיקת קטע מפרוטוקול 9.6.2026", en: "Redact a segment from the 09/06/26 protocol" },
      result: { he: "עבר; חנני פייגין נגד", en: "Passed; Hanani Feigin against" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "against", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vjl7c",
      meeting: "jul7", item: 7,
      title: { he: "תב\"ר 515 — אחזקה ושיפוצים לביוב", en: "TaBaR 515: sewage maintenance and repairs" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vjl7d",
      meeting: "jul7", item: 7,
      title: { he: "תב\"ר 523 — שיקום צנרת", en: "TaBaR 523: pipe rehabilitation" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vjl7e",
      meeting: "jul7", item: 7,
      title: { he: "תב\"ר 945 — מבנה יביל לביה\"ס \"אריאל\" בתמר", en: "TaBaR 945: portable building for the Ariel school in Tamar" },
      result: { he: "עבר; אביטל כהן ואבי חדידה נגד, דנה שפיגל נמנעה", en: "Passed; Avital Cohen and Avi Hadida against, Dana Spiegel abstained" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "against", "dana-spiegel": "abstain", "menachem-spitz": "absent", "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "not_voting", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vjl7f",
      meeting: "jul7", item: 7,
      title: { he: "תב\"ר 946 — 3 מבנים יבילים לביה\"ס \"אורות יהודה\"", en: "TaBaR 946: 3 portable buildings for the Orot Yehuda school" },
      result: { he: "עבר; טליה מרכוס נגד, אביטל כהן נמנעה", en: "Passed; Talia Marcus against, Avital Cohen abstained" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "abstain", "ariella-perry": "for", "yishai-fleisher": "not_voting", "shlomo-bentzvi": "absent", "talia-marcus": "against" }
    },
    {
      id: "vjl7g",
      meeting: "jul7", item: 8,
      title: { he: "מינוי דובי שפלר כנציג לאיגוד ערים לאיכות הסביבה", en: "Appoint Dovi Shefler as rep to the environmental cities association" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10a",
      meeting: "mar10", item: 3,
      title: { he: "אישור פרוטוקול 6.1.26", en: "Approval of the 06/01/26 protocol" },
      result: { he: "עבר; צורי דותן לא השתתף", en: "Passed; Tzuri Dotan not voting" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "not_voting", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10b",
      meeting: "mar10", item: 4,
      title: { he: "אישור פרוטוקול 3.2.26", en: "Approval of the 03/02/26 protocol" },
      result: { he: "עבר; צורי דותן לא השתתף", en: "Passed; Tzuri Dotan not voting" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "not_voting", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10c",
      meeting: "mar10", item: 5,
      title: { he: "מינוי ישי פליישר לועדת תנועה וגריעתו מועדת ביטחון", en: "Appoint Yishai Fleisher to transport committee, remove from security" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10d",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 937", en: "TaBaR 937: agriculture-restoring events" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10e",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 938", en: "TaBaR 938: roads and sidewalks" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10f",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 939", en: "TaBaR 939: public-space restoration" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10g",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 942", en: "TaBaR 942: aqueducts observation post" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10h",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 943", en: "TaBaR 943: Dagan technology systems" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr10i",
      meeting: "mar10", item: 6,
      title: { he: "תב\"ר 773", en: "TaBaR 773: agricultural-farm maintenance" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "for" }
    },
    {
      id: "vmr4a",
      meeting: "mar4", item: 5,
      title: { he: "אישור פרוטוקול 4.2.25", en: "Approval of the 04/02/25 protocol" },
      result: { he: "עבר; אבי חדידה ושלמה בן צבי נמנעו", en: "Passed; Avi Hadida and Shlomo Ben Tzvi abstained" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "abstain", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "abstain", "talia-marcus": "for" }
    },
    {
      id: "vmr4b",
      meeting: "mar4", item: 7,
      title: { he: "מינוי דנה שפיגל ליו\"ר ועדת שפ\"ע", en: "Appoint Dana Spiegel chair of the Shefa committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmr4c",
      meeting: "mar4", item: 7,
      title: { he: "אישור הרכב המועצה הדתית", en: "Approve the religious-council composition" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmr4d",
      meeting: "mar4", item: 8,
      title: { he: "תב\"ר 919 — תוכנית \"ישן מול חדש\", משרד השיכון", en: "TaBaR 919: \"old against new\" scheme, Housing Ministry" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmr4e",
      meeting: "mar4", item: 8,
      title: { he: "תב\"ר 920 — מרכז אומנות", en: "TaBaR 920: art center" },
      result: { he: "עבר; אבי חדידה נגד, חנני פייגין נמנע", en: "Passed; Avi Hadida against, Hanani Feigin abstained" },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "abstain", "avi-hadida": "against", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmr4f",
      meeting: "mar4", item: 8,
      title: { he: "תב\"ר 921 — מחזור", en: "TaBaR 921: recycling" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmr4g",
      meeting: "mar4", item: 8,
      title: { he: "תב\"ר 918 — מתי\"א", en: "TaBaR 918: MATIA equipment" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3a",
      meeting: "sep3", item: 5,
      title: { he: "מינוי יפה שטרית כנציגת עובדים", en: "Appoint Yaffa Shetrit employee rep" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3b",
      meeting: "sep3", item: 5,
      title: { he: "הצטרפות לאשכול יהודה ושומרון", en: "Regularize joining the Judea & Samaria cluster" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3c",
      meeting: "sep3", item: 5,
      title: { he: "הארכת חוק היטל שמירת פועלים", en: "Extend the workers-guard-levy by-law" },
      result: { he: "עבר ברוב קולות", en: "Passed by majority" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3d",
      meeting: "sep3", item: 5,
      title: { he: "הארכת חוק היטל שמירה", en: "Extend the guard-levy by-law" },
      result: { he: "עבר ברוב קולות", en: "Passed by majority" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3e",
      meeting: "sep3", item: 5,
      title: { he: "מינוי מהנדסת המועצה רחל אשר-הרוש", en: "Appoint council engineer Rachel Asher-Harush" },
      result: { he: "עבר; שלמה בן צבי נמנע, אביטל כהן יצאה", en: "Passed; Shlomo Ben Tzvi abstained, Avital Cohen stepped out" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "not_voting", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "abstain", "talia-marcus": "for" }
    },
    {
      id: "vsp3f",
      meeting: "sep3", item: 7,
      title: { he: "אישור תאריכי ישיבות 2025", en: "Approve the 2025 meeting dates" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3g",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 572", en: "TaBaR 572: Interior Ministry addition" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3h",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 815 — התייעלות אנרגטית", en: "TaBaR 815: energy efficiency" },
      result: { he: "עבר; שלמה בן צבי נגד", en: "Passed; Shlomo Ben Tzvi against" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "talia-marcus": "for" }
    },
    {
      id: "vsp3i",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 836 — עמדות טעינה לרכב חשמלי", en: "TaBaR 836: electric-vehicle charging stations" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3j",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 887 — בטיחות בדרכים לנהגים צעירים", en: "TaBaR 887: road safety for young drivers" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3k",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 889 — נגישות אקוסטית בגן ציון", en: "TaBaR 889: acoustic accessibility, Gan Zion kindergarten" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3l",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 891 — סימון כבישים ומתקני בטיחות", en: "TaBaR 891: road markings and safety devices" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3m",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 892 — נגישות אקוסטית באלומים", en: "TaBaR 892: acoustic accessibility, Alumim" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3n",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 893 — נגישות אקוסטית בנווה שמואל", en: "TaBaR 893: acoustic accessibility, Neve Shmuel" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3o",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 894 — שיפור השירות ברשויות בדיור מואץ", en: "TaBaR 894: service improvement (accelerated-housing grant)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3p",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 895 — נגישות אקוסטית באורות עציון, חטיבה צעירה", en: "TaBaR 895: acoustic accessibility, Orot Etzion junior division" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3q",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 896 — גרור תאורה", en: "TaBaR 896: lighting trailer" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3r",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 897 — רכב חדש לרבש\"צ", en: "TaBaR 897: new vehicle for the security coordinator" },
      result: { he: "עבר ברוב קולות; נגד: אביטל כהן", en: "Passed by majority; against: Avital Cohen" },
      note: { he: "ההחלטה בפרוטוקול נרשמה פה אחד, אך לפי התמלול אביטל כהן הצביעה נגד.", en: "The protocol records the decision as unanimous, but in the transcript Avital Cohen votes against." },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vsp3s",
      meeting: "sep3", item: 8,
      title: { he: "תב\"ר 900 — קולטים סולריים והתייעלות אנרגטית", en: "TaBaR 900: solar panels and energy efficiency" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vmy7a",
      meeting: "may7", item: 2,
      title: { he: "אישור פרוטוקול 31.3.24", en: "Approval of the 31/03/24 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7b",
      meeting: "may7", item: 3,
      title: { he: "אישור אורי צדוק כנציג המועצה", en: "Approve Uri Tzadok continuing as council rep" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7c",
      meeting: "may7", item: 4,
      title: { he: "שכר מנכ\"לית קבוע על פי חוק", en: "Permanent statutory CEO salary" },
      result: { he: "עבר; אורית סמואלס ועודד רביבי נמנעו", en: "Passed; Orit Samuels and Oded Ravivi abstained" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "abstain", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "abstain" }
    },
    {
      id: "vmy7d",
      meeting: "may7", item: 5,
      title: { he: "תב\"ר 493", en: "TaBaR 493: Heroism Path monument" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7e",
      meeting: "may7", item: 5,
      title: { he: "תב\"ר 876", en: "TaBaR 876: technological accessibility" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7f",
      meeting: "may7", item: 5,
      title: { he: "תב\"ר 877", en: "TaBaR 877: special-education equipment" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7g",
      meeting: "may7", item: 5,
      title: { he: "תב\"ר 878", en: "TaBaR 878: science basket" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7h",
      meeting: "may7", item: 5,
      title: { he: "תב\"ר 880", en: "TaBaR 880: acoustic accessibility" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vmy7i",
      meeting: "may7", item: 6,
      title: { he: "הקדמת מועד ישיבת המועצה הבאה", en: "Advance the next meeting date" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "oded-ravivi": "for", "avital-cohen": "for", "avi-hadida": "for", "menachem-spitz": "absent", "tzuri-dotan": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "ariella-perry": "for", "hanani-feigin": "for", "tamar-amar": "absent", "orit-samuels": "for" }
    },
    {
      id: "vjn9a",
      meeting: "jun9", item: 2,
      title: { he: "אישור פרוטוקול ישיבת מועצה 12.5.26", en: "Approval of the May 12, 2026 protocol" },
      result: { he: "עבר; טליה מרכוס לא הצביעה (נעדרה מ-12.5)", en: "Passed; Talia Marcus not voting (missed the May 12 meeting)" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "not_voting" }
    },
    {
      id: "vjn9b",
      meeting: "jun9", item: 3,
      title: { he: "אישור תב\"ר 944 — קידום החינוך הסביבתי", en: "Approve TaBaR 944: environmental-education promotion" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vjn9c",
      meeting: "jun9", item: 3,
      title: { he: "אישור תב\"ר 936 — קידום החינוך הסביבתי", en: "Approve TaBaR 936: environmental-education promotion" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "absent", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vm12a",
      meeting: "may12", item: 2,
      title: { he: "אישור פרוטוקול ישיבת מועצה 14.4.26", en: "Approval of the Apr 14, 2026 protocol" },
      result: { he: "עבר; חנני פייגין נמנע", en: "Passed; Hanani Feigin abstained" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "abstain", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vm12b",
      meeting: "may12", item: 3,
      title: { he: "עדכון שכר רויטל קולין ב-2.5%", en: "2.5% salary update for Reuvital Kolin" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vm12c",
      meeting: "may12", item: 4,
      title: { he: "אישור תב\"ר 941 — פעילות נגד אלימות במשפחה", en: "Approve TaBaR 941: domestic-violence prevention" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vm12d",
      meeting: "may12", item: 5,
      title: { he: "אישור העסקת קבלן לגרירת רכבים נטושים (ללא מכרז)", en: "Approve hiring a vehicle-towing contractor (no tender)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vm12e",
      meeting: "may12", item: 6,
      title: { he: "אישור תיקון חוק עזר אגרת מבני ציבור", en: "Approve amendment to the public-buildings fee by-law" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vs26",
      meeting: "sep26", item: 1,
      title: { he: "אישור נסיעת ראש המועצה לארה\"ב (משלחת מועצת יש\"ע)", en: "Approve the mayor's trip to the USA (Yesha Council delegation)" },
      result: { he: "עבר; אבי חדידה ומנחם שפיץ נמנעו", en: "Passed; Avi Hadida and Menachem Spitz abstained" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "abstain",
        "dana-spiegel": "for",
        "menachem-spitz": "abstain",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj6b1",
      meeting: "jan6b", item: 2,
      title: { he: "אישור פרוטוקול ישיבת מועצה 2.12.25", en: "Approval of the Dec 2, 2025 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj6b2",
      meeting: "jan6b", item: 3,
      title: { he: "אישור הקצאת קרקע לבית כנסת על גג גן הילדים ברחוב נחמיה", en: "Approve land allocation for a synagogue on the kindergarten roof (Nehemiah St.)" },
      result: { he: "עבר (7 בעד); אריאלה פרי נגד", en: "Passed (7 for); Ariella Perry against" },
      controversy: 3,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "against",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "va14",
      meeting: "apr14", item: 2,
      title: { he: "אישור פרוטוקול ישיבת המועצה מן המניין 10.3.26", en: "Approval of the Mar 10, 2026 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf1",
      meeting: "feb4", item: 4,
      title: { he: "מינוי אבי חדידה ליו\"ר ועדת ביקורת ושלמה בן צבי כחבר", en: "Appoint Avi Hadida audit committee chair, Shlomo Ben Tzvi as member" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf2",
      meeting: "feb4", item: 5,
      title: { he: "מינוי אבי וישי לוועדת הפיקוח", en: "Appoint Avi and Yishai to oversight committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf3",
      meeting: "feb4", item: 6,
      title: { he: "אישור פרוטוקול 23.12.2024", en: "Approval of Dec 23, 2024 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf4",
      meeting: "feb4", item: 7,
      title: { he: "אישור פרוטוקול 07.01.2025", en: "Approval of Jan 7, 2025 protocol" },
      result: { he: "עבר; אבי חדידה וחנני פייגין נמנעו", en: "Passed; Avi Hadida and Hanani Feigin abstained" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "abstain",
        "avi-hadida": "abstain",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf5",
      meeting: "feb4", item: 8,
      title: { he: "התנגדות לשינוי שמות רחובות", en: "Opposition to street-name changes" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf6",
      meeting: "feb4", item: 9,
      title: { he: "חוק עזר אגרת שילוט", en: "Signage fee by-law" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf7",
      meeting: "feb4", item: 10,
      title: { he: "אישור מסכי פרסום", en: "Approval of advertising screens" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf8",
      meeting: "feb4", item: 12,
      title: { he: "תב\"ר 888 - רכב קב\"ט", en: "TaBaR 888: security officer vehicle" },
      result: { he: "עבר; אביטל נגד", en: "Passed; Avital against" },
      controversy: 3,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "against",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vf9",
      meeting: "feb4", item: 12,
      title: { he: "תב\"ר 903 - טרקטורון כיבוי אש", en: "TaBaR 903: firefighting ATV" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "va1",
      meeting: "apr8", item: 4,
      title: { he: "אישור פרוטוקול 4.3.25", en: "Approval of Mar 4 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "absent",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "va2",
      meeting: "apr8", item: 5,
      title: { he: "פתיחת חשבון בנק לבית ספר החווה החקלאית", en: "Open bank account for Agricultural Farm school" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "absent",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "va3",
      meeting: "apr8", item: 6,
      title: { he: "אישור יו\"ר וחברי ועדת שמות", en: "Approve Names Committee chair and members" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "absent",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "va4",
      meeting: "apr8", item: 9,
      title: { he: "תוספת לקריטריונים להנצחה - שביל הגבורה", en: "Additional memorial criteria: Heroism Path" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "absent",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "va5",
      meeting: "apr8", item: 12,
      title: { he: "צירוף אריאלה פרי לוועדת הנצחה", en: "Add Ariella Perry to memorial committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "absent",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm1",
      meeting: "may6", item: 3,
      title: { he: "אישור פרוטוקול 8.4.25", en: "Approval of Apr 8 protocol" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm2",
      meeting: "may6", item: 4,
      title: { he: "מיחזור הלוואה 14.5 מ ש\"ח", en: "Refinance ₪14.5M loan" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm3",
      meeting: "may6", item: 5,
      title: { he: "תב\"ר 11.26 מ ש\"ח לשיקום דרכים", en: "TaBaR ₪11.26M road rehabilitation" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm4",
      meeting: "may6", item: 6,
      title: { he: "תב\"ר עיצוב ושיפור חזית", en: "TaBaR: facade design and improvement" },
      result: { he: "עבר (7 בעד, 2 נמנעו)", en: "Passed (7 for, 2 abstain)" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "abstain",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "abstain",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm5",
      meeting: "may6", item: 7,
      title: { he: "החלפת מזכירת בית הספר תמר", en: "Replace Tamar school secretary" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm6",
      meeting: "may6", item: 8,
      title: { he: "שינויים בוועדת שמות", en: "Changes to Names Committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm7",
      meeting: "may6", item: 9,
      title: { he: "החלפת חבר הנהלת המתנ\"ס", en: "Replace community-center board member" },
      result: { he: "עבר; שלמה נמנע", en: "Passed; Shlomo abstained" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "abstain",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm8",
      meeting: "may6", item: 10,
      title: { he: "מינוי שלמה וצורי לוועדת מכרזים", en: "Appoint Shlomo and Tzuri to selection committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm9",
      meeting: "may6", item: 11,
      title: { he: "הארכת חוק עזר ביוב עד 31.12.2025", en: "Extend sewage by-law through Dec 31, 2025" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vm10",
      meeting: "may6", item: 12,
      title: { he: "אישור חברי ועדת כספים", en: "Approve finance committee members" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "absent",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "for",
        "talia-marcus": "for"
      }
    },
    {
      id: "vg1",
      meeting: "jun10", item: 8,
      title: { he: "אישור פרוטוקול ישיבת 6.5.25", en: "Approval of May 6 meeting protocol" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "absent",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vg2",
      meeting: "jun10", item: 9,
      title: { he: "תב\"ר 1.84M ש\"ח לתנועת העזרא בתמר", en: "TaBaR ₪1.84M for Ezra youth movement in Tamar" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "absent",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vg3",
      meeting: "jun10", item: 10,
      title: { he: "תוכנית פעולה מול מכינת נטע שורק (3 מישורים)", en: "Netah Sorek pre-army academy action plan (3 fronts)" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "absent",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vg4",
      meeting: "jun10", item: 11,
      title: { he: "דחיית ישיבת המועצה הבאה ל-15.7", en: "Push next meeting to July 15" },
      result: { he: "עבר 7-1 (1 נמנע)", en: "Passed 7-1 (1 abstain)" },
      controversy: 2,
      note: { he: "הוויכוח היחיד של הישיבה. אחר כך הוחלט על 22.7 בהסכמה כללית.", en: "The meeting's only split vote. Later rescheduled to July 22 by consent." },
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "against", "hanani-feigin": "abstain",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "absent",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vg5",
      meeting: "jun10", item: 12,
      title: { he: "הארכת כהונת יוסי קרוטמר ראש אגף חינוך עד סוף דצמבר 2025", en: "Extend Yossi Krotmer (Education Dept head) tenure through Dec 2025" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "absent",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vj1",
      meeting: "jul22", item: 4,
      title: { he: "הסדרת תנועה בצומת דוד המלך-רחל אימנו", en: "Traffic regulation at David HaMelech-Rachel Imenu junction" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj2",
      meeting: "jul22", item: 5,
      title: { he: "אישור פרוטוקול 10.6.25", en: "Approval of June 10 protocol" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj3",
      meeting: "jul22", item: 6,
      title: { he: "אישור מינוי ושכר אמיר בן גל - מנהל אגף חינוך", en: "Approval of Amir Ben Gal as Education Department head" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj4",
      meeting: "jul22", item: 7,
      title: { he: "אישור מינוי ושכר נעה דניאל - מבקרת המועצה", en: "Approval of Noa Daniel as council auditor" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj5",
      meeting: "jul22", item: 8,
      title: { he: "עדכון תאריך ישיבת מועצה ל-9.9", en: "Reschedule next meeting to Sep 9" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj6",
      meeting: "jul22", item: 9,
      title: { he: "תב\"ר 924 - הנגשת אמות המים", en: "TaBaR 924: Roman aqueducts accessibility" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vj7",
      meeting: "jul22", item: 10,
      title: { he: "תב\"ר 869 - השמשת קומת המועצה בסנטר אפרת", en: "TaBaR 869: fit out the council floor at Efrat Center" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "absent",
        "hanani-feigin": "for",
        "avi-hadida": "absent",
        "dana-spiegel": "for",
        "menachem-spitz": "for",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vsp1",
      meeting: "sep9", item: 5,
      title: { he: "אישור פרוטוקול 22.7.25", en: "Approval of July 22 protocol" },
      result: { he: "עבר; אבי חדידה נמנע", en: "Passed; Avi Hadida abstained" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "abstain",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "absent",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vsp2",
      meeting: "sep9", item: 6,
      title: { he: "תב\"ר 927 - 12K ש\"ח מזהירות בדרכים", en: "TaBaR 927: ₪12K from Road Safety Authority" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "for",
        "ariella-perry": "for",
        "yishai-fleisher": "absent",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vsp3",
      meeting: "sep9", item: 7,
      title: { he: "תב\"ר 928-111508 - קייטנות חופש קיץ", en: "TaBaR 928-111508: summer camp funding" },
      result: { he: "עבר; אביטל נגד", en: "Passed; Avital against" },
      controversy: 3,
      note: { he: "אביטל כהן הצביעה נגד בטענה שהרישום בשיטת \"כל הקודם זוכה\" לא הוגן לחד-הוריות, ילדים עם צרכים מיוחדים, ומחוננים.", en: "Avital Cohen voted against, arguing that first-come-first-served registration is unfair to single-parent families, special-needs and gifted children." },
      positions: {
        "dovi-shefler": "for",
        "tzuri-dotan": "for",
        "hanani-feigin": "for",
        "avi-hadida": "for",
        "dana-spiegel": "for",
        "menachem-spitz": "absent",
        "avital-cohen": "against",
        "ariella-perry": "for",
        "yishai-fleisher": "absent",
        "shlomo-bentzvi": "absent",
        "talia-marcus": "for"
      }
    },
    {
      id: "vs1",
      meeting: "sep30", item: 4,
      title: { he: "עדכון תקציב 2025 - קיצוץ ל-137.79M ש\"ח", en: "2025 Budget Update: cut to ₪137.79M" },
      result: { he: "עבר 5-2 (2 נמנעו)", en: "Passed 5-2 (2 abstain)" },
      controversy: 4,
      note: { he: "הצבעה משמעותית; שני חברים הצביעו נגד ועוד שניים נמנעו. ראש המועצה ואביטל נעדרו.", en: "A meaningful split; two members voted against and two abstained. Mayor and Avital were absent." },
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "against", "dana-spiegel": "abstain", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "against", "talia-marcus": "abstain"
      }
    },
    {
      id: "vs2",
      meeting: "sep30", item: 6,
      title: { he: "הצטרפות לתוכנית ערים בריאות", en: "Joining the Healthy Cities program" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vs3",
      meeting: "sep30", item: 7,
      title: { he: "שינוי מורשי חתימה", en: "Change of authorized signatories" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vs4",
      meeting: "sep30", item: 8,
      title: { he: "תמר שרייגר ליו\"ר ועדת תחבורה ותנועה", en: "Tamar Schreiger as chair of Transportation Committee" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vs5",
      meeting: "sep30", item: 9,
      title: { he: "אישור פרוטוקול ישיבת 25.9.25", en: "Approval of Sep 25 extraordinary protocol" },
      result: { he: "עבר", en: "Passed" },
      controversy: 1,
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vs6",
      meeting: "sep30", item: 10,
      title: { he: "תב\"ר 929 - מערכות LPR לשערי היישוב", en: "TaBaR 929: LPR systems at settlement gates" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "absent", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vn1",
      meeting: "nov4", item: 4,
      title: { he: "אישור עבודה נוספת של נעה דניאל (קריית ארבע)", en: "Approval of Noa Daniel's additional work at Kiryat Arba" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn2",
      meeting: "nov4", item: 5,
      title: { he: "אישור פרוטוקול ישיבת 9.9.25", en: "Approval of Sep 9 meeting protocol" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn3",
      meeting: "nov4", item: 6,
      title: { he: "אישור פרוטוקול ישיבת 30.9.25", en: "Approval of Sep 30 meeting protocol" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn4",
      meeting: "nov4", item: 7,
      title: { he: "חברים נוספים לוועדת רווחה", en: "Additional welfare committee members" },
      result: { he: "אושר", en: "Approved" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn5",
      meeting: "nov4", item: 8,
      title: { he: "חוק עזר היטל שמירה 2026-2029 (₪13.18/מ\"ר)", en: "Shmira-levy by-law 2026–2029 (₪13.18/m²)" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn6",
      meeting: "nov4", item: 9,
      title: { he: "8 נציגי ציבור (להצעה לשר לבחירת רב)", en: "8 public representatives (proposed to the minister for rabbi selection)" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "vn7",
      meeting: "nov4", item: 10,
      title: { he: "תב\"ר 930 - רכישת זכויות למבנה קומת המועצה", en: "TaBaR 930: rights purchase for the council-floor building" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "absent"
      }
    },
    {
      id: "v1",
      meeting: "dec2", item: 3,
      title: { he: "אישור פרוטוקול 4.11.25", en: "Approval of Nov 4 protocol" },
      result: { he: "פה אחד", en: "Unanimous (of those present at original meeting)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "not_voting"
      }
    },
    {
      id: "v2",
      meeting: "dec2", item: 4,
      title: { he: "אישור תאריכי ישיבות 2026", en: "Approval of 2026 meeting dates" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v3",
      meeting: "dec2", item: 5,
      title: { he: "דוח ועדת ביקורת - משרד הפנים 2024", en: "Audit committee report - Interior Ministry 2024" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v4",
      meeting: "dec2", item: 5,
      title: { he: "דוח מבקר 2022-23 כולל המלצה למניעת קיזוזי חובות לספקים וארנונה", en: "Audit report 2022-23 INCLUDING the controversial recommendation against debt-offsets" },
      result: { he: "עבר (7-4)", en: "Passed 7-4: the mayor lost this vote" },
      controversy: 5,
      note: { he: "המלצה זו אומצה בניגוד לעמדת המבקרת. ראש המועצה הצביע נגד.", en: "The committee's recommendation contradicted the (then) auditor's opinion. The mayor and 3 others voted against; 7 members supported the recommendation." },
      positions: {
        "dovi-shefler": "against", "tzuri-dotan": "for", "hanani-feigin": "against",
        "avi-hadida": "for", "dana-spiegel": "against", "menachem-spitz": "for",
        "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v5",
      meeting: "dec2", item: 5,
      title: { he: "דוח מבקר 2023 - נושא מלאי / אינוונטר", en: "Audit report 2023 - inventory issue" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v6",
      meeting: "dec2", item: 6,
      title: { he: "חידוש מסגרת חח\"ד 5.5 מ' ש\"ח", en: "Renew ₪5.5M credit facility for 2026" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v7",
      meeting: "dec2", item: 7,
      title: { he: "חוק עזר אגרת ביוב 2026", en: "Sewage by-law for 2026" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v8",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 840 - שיקום כבישים ₪270K", en: "TaBaR 840 - road rehabilitation ₪270K" },
      result: { he: "עבר; נמנע: צורי דותן", en: "Passed; abstain: Tzuri Dotan" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "abstain", "hanani-feigin": "for",
        "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v9",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 873 - חניון מול הבריכה ₪280K", en: "TaBaR 873 - parking lot opposite the pool ₪280K" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v10",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 919 - שיקום צנרת ישן/חדש ₪2.4M", en: "TaBaR 919 - old-vs-new pipe rehabilitation ₪2.4M" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v11",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 931 - תוכניות מניעת התמכרויות ₪167K", en: "TaBaR 931 - addiction-prevention programs ₪167K" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v12",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 572 - מרכז ספורט ₪39.1M", en: "TaBaR 572 - sports center ₪39.1M" },
      result: { he: "עבר", en: "Passed" },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v13",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 809 - פעולות למען קהילות ₪838K", en: "TaBaR 809 - community-actions support ₪838K" },
      result: { he: "עבר", en: "Passed" },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v14",
      meeting: "dec2", item: 9,
      title: { he: "תב\"ר 932 - מוגנות ₪120K", en: "TaBaR 932 - protection ₪120K" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v15",
      meeting: "dec2", item: 8,
      title: { he: "שימוש בכספי מפעל הפיס לצמצום הגירעון", en: "Use Mifal HaPais funds to reduce the deficit" },
      result: { he: "עבר", en: "Passed" },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v16",
      meeting: "dec2", item: 10,
      title: { he: "5 נציגי הנהגת הורים בוועדת החינוך", en: "5 parent representatives on the education committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "v17",
      meeting: "jan6", item: 1,
      title: { he: "אישור תקציב המועצה לשנת 2026 (144,258,000 ₪)", en: "Approval of 2026 council budget (₪144,258,000)" },
      result: { he: "עבר; 7 בעד, 1 נגד (אבי חדידה)", en: "Passed; 7 for, 1 against (Avi Hadida)" },
      controversy: 4,
      note: { he: "ההצבעה היחידה כנגד התקציב; שלושה חברים נעדרו (צורי, חנני, שלמה)", en: "The single dissenting vote on the budget; three members absent (Tzuri, Hanani, Shlomo)." },
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "absent",
        "avi-hadida": "against", "dana-spiegel": "for", "menachem-spitz": "for",
        "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "absent", "talia-marcus": "for"
      }
    },
    {
      id: "v18",
      meeting: "feb3", item: 1,
      title: { he: "אישור פרוטוקול ישיבת תקציב 6.1.26", en: "Approval of Jan 6 budget protocol" },
      result: { he: "עבר; נמנע: חנני; לא משתתף: שלמה", en: "Passed; abstain: Hanani; not participating: Shlomo" },
      controversy: 2,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "abstain",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "not_voting", "talia-marcus": "for"
      }
    },
    {
      id: "v19",
      meeting: "feb3", item: 2,
      title: { he: "הנחה בארנונה לנכים (תיקון 20)", en: "Property-tax disability discount (amendment 20)" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v20",
      meeting: "feb3", item: 3,
      title: { he: "מדיניות עמדות פרטיות לטעינת רכב חשמלי", en: "Private EV charging-station policy" },
      result: { he: "עבר; נמנע: שלמה בן צבי", en: "Passed; abstain: Shlomo Ben Tzvi" },
      controversy: 3,
      note: { he: "דיון נרחב לגבי החלת הגבלת 8 שעות, שבסופו הוסרה. אריאלה העלתה את שאלת הנגישות לדוברי אנגלית.", en: "Substantial debate over an 8-hour parking restriction (later removed). Ariella raised the issue of accessibility for English-speaking residents." },
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "abstain", "talia-marcus": "for"
      }
    },
    {
      id: "v21",
      meeting: "feb3", item: 4,
      title: { he: "תב\"ר 572 - מרכז ספורט/בריכה", en: "TaBaR 572 - sports center/pool" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v22",
      meeting: "feb3", item: 4,
      title: { he: "תב\"ר 934 - מצלמות ומרכיבים טכנולוגיים", en: "TaBaR 934 - cameras and tech components" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v23",
      meeting: "feb3", item: 4,
      title: { he: "תב\"ר 935 - הצטיידות חינוך מיוחד ומתי\"א", en: "TaBaR 935 - special-education and resource-center equipment" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "v24",
      meeting: "feb3", item: 4,
      title: { he: "תב\"ר 936 - שיפור מוכנות לחירום", en: "TaBaR 936 - emergency-readiness improvement" },
      result: { he: "פה אחד", en: "Unanimous (of those present)" },
      controversy: 1,
      positions: {
        "dovi-shefler": "for", "tzuri-dotan": "absent", "hanani-feigin": "for",
        "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "absent",
        "avital-cohen": "absent", "ariella-perry": "for", "yishai-fleisher": "for",
        "shlomo-bentzvi": "for", "talia-marcus": "for"
      }
    },
    {
      id: "vj30_1", meeting: "jun30", item: 1,
      title: { he: "צו ארנונה — תעריף לחניון מקורה בקניון (45 ש״ח/מ״ר)", en: "Property-tax order: covered mall-parking tariff (NIS 45/sqm)" },
      result: { he: "עבר (7 בעד, נגד 1, נמנע 1)", en: "Passed (7 for, 1 against, 1 abstain)" },
      note: { he: "עודד רביבי נגד; אבי חדידה נמנע.", en: "Oded Ravivi against; Avi Hadida abstained." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "abstain", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "against" }
    },
    {
      id: "vj9_1", meeting: "jul9", item: 2,
      title: { he: "דו״ח ביקורת 2021–2022 — אבטחת מידע ופרוטוקולים", en: "Audit report 2021–2022: information security & protocols" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_2", meeting: "jul9", item: 3,
      title: { he: "תב״ר 881 — פעולות למען קהילות", en: "TaBaR 881: community actions" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_3", meeting: "jul9", item: 3,
      title: { he: "תב״ר 883 — בטיחות בדרכים 2024", en: "TaBaR 883: road safety 2024" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_4", meeting: "jul9", item: 3,
      title: { he: "תב״ר 886 — סיוע לרשויות לצורכי הגנה", en: "TaBaR 886: assistance to authorities for defense" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_5", meeting: "jul9", item: 3,
      title: { he: "תב״ר נוסף (כ-640 אלף ש״ח)", en: "Further TaBaR (~NIS 640K)" },
      result: { he: "עבר; צורי דותן נמנע", en: "Passed; Tzuri Dotan abstained" },
      note: { he: "אביטל כהן לא נכחה בהצבעה זו.", en: "Avital Cohen was not present for this vote." },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "abstain", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "not_voting", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_6", meeting: "jul9", item: 4,
      title: { he: "פתיחת חשבון בנק בבנק המזרחי", en: "Open a bank account at Bank Mizrahi" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_7", meeting: "jul9", item: 5,
      title: { he: "אישור פרוטוקול 3.6.2024", en: "Approval of the June 3, 2024 protocol" },
      result: { he: "עבר; אבי חדידה לא השתתף (נעדר מישיבת 3.6)", en: "Passed; Avi Hadida not voting (was absent from the June 3 meeting)" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vj9_8", meeting: "jul9", item: 8,
      title: { he: "מינוי תושבים לחברי ועדות", en: "Appoint residents to committees" },
      result: { he: "עבר; אבי חדידה ושלמה בן צבי נמנעו", en: "Passed; Avi Hadida and Shlomo Ben Tzvi abstained" }, controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "abstain", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "abstain", "oded-ravivi": "for", "tamar-amar": "for" }
    },
    {
      id: "vo8_1", meeting: "oct8", item: 6,
      title: { he: "אישור פרוטוקול ישיבת 3.9.2024", en: "Approval of the Sep 3, 2024 protocol" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_2", meeting: "oct8", item: 8,
      title: { he: "החלפת מורשי חתימה — אורות עציון בנים", en: "Change of signatories: Orot Etzion Boys" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_3", meeting: "oct8", item: 11,
      title: { he: "מינוי אביטל כהן ליו״ר ועדה", en: "Appoint Avital Cohen as committee chair" },
      result: { he: "עבר; מנחם שפיץ ודנה שפיגל נמנעו", en: "Passed; Menachem Spitz and Dana Spiegel abstained" }, controversy: 2,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "abstain", "menachem-spitz": "abstain", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_4", meeting: "oct8", item: 11,
      title: { he: "הסמכת ועדת הנצחה", en: "Authorize the commemoration committee" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_5", meeting: "oct8", item: 11,
      title: { he: "מינוי נציגים למועצה הדתית (4 שמות)", en: "Appoint Religious-Council representatives (4 names)" },
      result: { he: "עבר (נגד 2, נמנע 1)", en: "Passed (2 against, 1 abstain)" },
      note: { he: "מנחם שפיץ ושלמה בן צבי נגד; טליה מרכוס נמנעה.", en: "Menachem Spitz and Shlomo Ben Tzvi against; Talia Marcus abstained." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "against", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "talia-marcus": "abstain" }
    },
    {
      id: "vo8_6", meeting: "oct8", item: 12,
      title: { he: "תב״ר 493 — חידוש מבני ציבור", en: "TaBaR 493: public-building renewal" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_7", meeting: "oct8", item: 12,
      title: { he: "תב״ר 548 — אורות עציון בנים", en: "TaBaR 548: Orot Etzion Boys" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_8", meeting: "oct8", item: 12,
      title: { he: "תב״ר 773 — חווה חקלאית", en: "TaBaR 773: agricultural farm" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_9", meeting: "oct8", item: 12,
      title: { he: "תב״ר 795 — הנגשת ראייה פרטנית", en: "TaBaR 795: individual vision accessibility" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_10", meeting: "oct8", item: 12,
      title: { he: "תב״ר 823 — כיתת ותיקים", en: "TaBaR 823: seniors classroom" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_11", meeting: "oct8", item: 12,
      title: { he: "תב״ר 875 — שביל הגבורה", en: "TaBaR 875: Heroism Trail" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vo8_12", meeting: "oct8", item: 5,
      title: { he: "תב״ר 902 — הלוואת נופי כרמים", en: "TaBaR 902: Nofei Kramim loan" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_1", meeting: "nov5", item: 3,
      title: { he: "אישור פרוטוקול ישיבת 8.10.2024", en: "Approval of the Oct 8, 2024 protocol" },
      result: { he: "עבר; אבי חדידה לא השתתף (נעדר מישיבת 8.10)", en: "Passed; Avi Hadida not voting (was absent from the Oct 8 meeting)" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_2", meeting: "nov5", item: 4,
      title: { he: "תב״ר חמ״לי צח״ש", en: "TaBaR: emergency command posts" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_3", meeting: "nov5", item: 4,
      title: { he: "תב״ר 905 — מערכת תצפית ניידת", en: "TaBaR 905: mobile observation post" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_4", meeting: "nov5", item: 4,
      title: { he: "תב״ר 906 — גרור סולר", en: "TaBaR 906: diesel trailer" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_5", meeting: "nov5", item: 4,
      title: { he: "תב״ר 907 — ציוד לצח״י אפרת", en: "TaBaR 907: Efrat rescue equipment" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_6", meeting: "nov5", item: 4,
      title: { he: "תב״ר 908 — רפורמה ברישוי עסקים", en: "TaBaR 908: business-licensing reform" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vn5_7", meeting: "nov5", item: 7,
      title: { he: "מינוי אריאלה פרי ליו״ר ועדת הנחות", en: "Appoint Ariella Perry chair of the discounts committee" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "hanani-feigin": "for", "avi-hadida": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vj3_1", meeting: "jun3", item: 1,
      title: { he: "אישור פרוטוקול ישיבת 7.5.2024", en: "Approval of the May 7, 2024 protocol" },
      result: { he: "עבר", en: "Passed" },
      note: { he: "עודד רביבי ואורית סמואלס הגיעו לאחר ההצבעה.", en: "Oded Ravivi and Orit Samuels arrived after the vote." },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avital-cohen": "for", "ariella-perry": "for", "oded-ravivi": "not_voting", "orit-samuels": "not_voting" }
    },
    {
      id: "vj25app_1", meeting: "jun25app", item: 1,
      title: { he: "קביעת יו״ר לוועדות השונות", en: "Appoint chairs of the various committees" },
      result: { he: "עבר (6 בעד, 2 נגד, נמנע 1)", en: "Passed (6 for, 2 against, 1 abstain)" },
      note: { he: "עודד רביבי ושלמה בן צבי נגד; תמר עמר נמנעה.", en: "Oded Ravivi and Shlomo Ben Tzvi against; Tamar Amar abstained." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "oded-ravivi": "against", "tamar-amar": "abstain" }
    },
    {
      id: "vj25app_2", meeting: "jun25app", item: 2,
      title: { he: "מינוי חברי דירקטוריון לחכ״ל ולמתנ״ס", en: "Appoint board directors (CHC & community center)" },
      result: { he: "עבר", en: "Passed" },
      note: { he: "עודד רביבי נגד; תמר עמר נמנעה.", en: "Oded Ravivi against; Tamar Amar abstained." },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "against", "tamar-amar": "abstain" }
    },
    {
      id: "vj25app_3", meeting: "jun25app", item: 3,
      title: { he: "מינוי יו״ר ועדת רפואה (יהונתן מרקוס)", en: "Appoint medical-committee chair (Yonatan Marcus)" },
      result: { he: "עבר", en: "Passed" },
      note: { he: "עודד רביבי נגד; שלמה בן צבי ותמר עמר נמנעו.", en: "Oded Ravivi against; Shlomo Ben Tzvi and Tamar Amar abstained." },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "abstain", "oded-ravivi": "against", "tamar-amar": "abstain" }
    },
    {
      id: "vj25app_4", meeting: "jun25app", item: 4,
      title: { he: "מינוי סגן וממלא מקום ראש המועצה (צורי דותן)", en: "Appoint deputy/acting mayor (Tzuri Dotan)" },
      result: { he: "עבר (5 בעד, 3 נגד)", en: "Passed (5 for, 3 against)" },
      note: { he: "עודד רביבי, תמר עמר ושלמה בן צבי נגד.", en: "Oded Ravivi, Tamar Amar and Shlomo Ben Tzvi against." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "not_voting", "hanani-feigin": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "oded-ravivi": "against", "tamar-amar": "against" }
    },
    {
      id: "vj25arn_1", meeting: "jun25arn", item: 1,
      title: { he: "תוספת חריגה לארנונת מגורים ועסקים", en: "Exceptional surcharge on residential & business property tax" },
      result: { he: "עבר (6 בעד, 3 נגד, נמנע 1)", en: "Passed (6 for, 3 against, 1 abstain)" },
      note: { he: "שלמה בן צבי, אבי חדידה ועודד רביבי נגד; תמר עמר נמנעה.", en: "Shlomo Ben Tzvi, Avi Hadida and Oded Ravivi against; Tamar Amar abstained." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "against", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "oded-ravivi": "against", "tamar-amar": "abstain" }
    },
    {
      id: "vj25bud_1", meeting: "jun25bud", item: 1,
      title: { he: "אישור תקציב 2024", en: "Approval of the 2024 budget" },
      result: { he: "עבר (6 בעד, 4 נגד)", en: "Passed (6 for, 4 against)" },
      note: { he: "עודד רביבי, תמר עמר, אבי חדידה ושלמה בן צבי נגד.", en: "Oded Ravivi, Tamar Amar, Avi Hadida and Shlomo Ben Tzvi against." },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "against", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "against", "oded-ravivi": "against", "tamar-amar": "against" }
    },
    {
      id: "va15_1", meeting: "apr15", item: 2,
      title: { he: "אישור פרוטוקול ישיבת 4.12.2023", en: "Approval of the Dec 4, 2023 protocol" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },
    {
      id: "va15_2", meeting: "apr15", item: 3,
      title: { he: "אישור פרוטוקול ישיבת 1.1.2024", en: "Approval of the Jan 1, 2024 protocol" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },
    {
      id: "va15_3", meeting: "apr15", item: 4,
      title: { he: "אישור דובי שפלר כנציג לאשכול יו״ש", en: "Approve Dovi Shefler as rep to the J&S cluster" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },
    {
      id: "va15_4", meeting: "apr15", item: 5,
      title: { he: "אישור תאריכי ישיבות מועצה 2024", en: "Approve the 2024 council-meeting schedule" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },
    {
      id: "va15_5", meeting: "apr15", item: 6,
      title: { he: "חוקי עזר — אגרה והיטל ביוב", en: "By-laws: sewage fee and levy" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },
    {
      id: "va15_6", meeting: "apr15", item: 7,
      title: { he: "תב״רים", en: "Capital budgets (TaBaRs)" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "for", "oded-ravivi": "for", "tamar-amar": "for", "menachem-spitz": "absent" }
    },

    /* ===== Dec 3, 2024 meeting ===== */
    {
      id: "vd3_1", meeting: "dec3", item: 4,
      title: { he: "מינוי יו\"רים וחברי הוועדות", en: "Appointment of committee chairs and members" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_2", meeting: "dec3", item: 4,
      title: { he: "אישור הרכב ועדת ההנהלה", en: "Approval of the executive committee composition" },
      result: { he: "עבר ברוב קולות; נגד: אביטל כהן", en: "Passed by majority; against: Avital Cohen" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "against", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_3", meeting: "dec3", item: 5,
      title: { he: "מינוי חברי המועצה הדתית", en: "Appointment of Religious Council members" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_4", meeting: "dec3", item: 6,
      title: { he: "מינוי חברי ועדת החינוך", en: "Appointment of education committee members" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_5", meeting: "dec3", item: 7,
      title: { he: "אישור פרוטוקול ישיבת המליאה 15.04.2024", en: "Approval of the 15-04-24 plenum protocol" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_6", meeting: "dec3", item: 8,
      title: { he: "אישור פרוטוקול ישיבת המליאה 05.11.2024", en: "Approval of the 05-11-24 plenum protocol" },
      result: { he: "עבר ברוב קולות; נגד: חנני פייגין, צורי דותן, אביטל כהן", en: "Passed by majority; against: Hanani Feigin, Tzuri Dotan, Avital Cohen" }, controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "against", "hanani-feigin": "against", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "against", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_7", meeting: "dec3", item: 9,
      title: { he: "הארכת תוקף חוקי עזר אגרת ביוב והיטל ביוב עד 30.06.2025", en: "Extension of sewage fee & levy by-laws to 30-06-25" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_8", meeting: "dec3", item: 10,
      title: { he: "החלפת מורשה חתימה — בית ספר חטיבה צעירה", en: "Change of signatory: young-division school" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_9", meeting: "dec3", item: 11,
      title: { he: "תב\"ר 909 — שיקום חמ\"לי צח\"ש אפרת", en: "TaBaR 909: Efrat emergency-squad command-post renewal" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_10", meeting: "dec3", item: 11,
      title: { he: "תב\"ר 910 — פיתוח יחידות צעירים", en: "TaBaR 910: young-adult units development" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },
    {
      id: "vd3_11", meeting: "dec3", item: 12,
      title: { he: "אישור נתן ירון כחבר ועדת התנועה", en: "Approve Natan Yaron as traffic-committee member" },
      result: { he: "עבר ברוב קולות; נגד: צורי דותן", en: "Passed by majority; against: Tzuri Dotan" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "against", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "absent", "shlomo-bentzvi": "absent", "yishai-fleisher": "absent" }
    },

    /* ===== Dec 23, 2024 special budget meeting ===== */
    {
      id: "vd23_1", meeting: "dec23", item: 1,
      title: { he: "אישור תקציב המועצה לשנת 2025 — 138.66 מיליון ש\"ח (תקן 233.45 משרות)", en: "Approval of the 2025 budget: ₪138.66M (233.45 staff positions)" },
      result: { he: "עבר (8 בעד, 2 נגד); נגד: אבי חדידה ושלמה בן צבי; ישי פליישר (בזום) לא השתתף בהצבעה", en: "Passed (8 for, 2 against); against: Avi Hadida and Shlomo Ben Tzvi; Yishai Fleisher (on Zoom) did not vote" }, controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "ariella-perry": "for", "talia-marcus": "for", "menachem-spitz": "for", "dana-spiegel": "for", "avital-cohen": "for", "avi-hadida": "against", "shlomo-bentzvi": "against", "yishai-fleisher": "not_voting" }
    },

    /* ===== Jan 7, 2025 meeting ===== */
    {
      id: "vj7_1", meeting: "jan7", item: 4,
      title: { he: "אישור פרוטוקול ישיבת מליאה 3.12", en: "Approval of the 03-12-24 plenum protocol" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "for", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_2", meeting: "jan7", item: 8,
      title: { he: "המשך העסקת מנהל אגף החינוך עד אוגוסט 2025", en: "Continued employment of the education-department head to Aug 2025" },
      result: { he: "עבר ברוב קולות; נגד: אביטל כהן", en: "Passed by majority; against: Avital Cohen" }, controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "against", "yishai-fleisher": "for", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_3", meeting: "jan7", item: 6,
      title: { he: "צירוף דנה שפיגל לוועדת מכרזים", en: "Adding Dana Spiegel to the tenders committee" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "for", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_4", meeting: "jan7", item: 6,
      title: { he: "מינוי חברים לוועדת כספים", en: "Appointment of finance-committee members" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "for", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_5", meeting: "jan7", item: 5,
      title: { he: "דחיית ישיבת המועצה של אפריל מ-1.4 ל-8.4", en: "Moving the April council meeting from Apr 1 to Apr 8" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "for", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_6", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 911 — תוכנית המראה ארגונית (250 אלף ש\"ח, משרד הפנים)", en: "TaBaR 911: organizational take-off program (₪250K, Interior Ministry)" },
      result: { he: "פה אחד; ישי פליישר עזב לפני ההצבעות", en: "Unanimous; Yishai Fleisher left before the votes" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_7", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 912 — מצלמות ביטחון חיצוניות (150 אלף ש\"ח, משרד הביטחון)", en: "TaBaR 912: external security cameras (₪150K, Defence Ministry)" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_8", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 913 — מצלמות ביטחון חיצוניות", en: "TaBaR 913: external security cameras" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_9", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 914 — מצלמות ביטחון חיצוניות", en: "TaBaR 914: external security cameras" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_10", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 915 — מערכת מצלמות למורדות התאנה", en: "TaBaR 915: camera system for Mordot HaTe'ena" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_11", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 916 — הכיכר בכניסה לאפרת", en: "TaBaR 916: roundabout at the entrance to Efrat" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "vj7_12", meeting: "jan7", item: 10,
      title: { he: "תב\"ר 917 — שיפור מוכנות לחירום (71 אלף ש\"ח, משרד הפנים)", en: "TaBaR 917: emergency-readiness upgrade (₪71K, Interior Ministry)" },
      result: { he: "פה אחד", en: "Unanimous" }, controversy: 0,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "dana-spiegel": "for", "avital-cohen": "for", "yishai-fleisher": "not_voting", "talia-marcus": "for", "menachem-spitz": "for", "ariella-perry": "for", "hanani-feigin": "absent", "avi-hadida": "absent", "shlomo-bentzvi": "absent" }
    },
    {
      id: "voc6a",
      meeting: "oct6", item: 2,
      title: { he: "אישור פרוטוקול ישיבת מועצה מן המניין 1.9.2026", en: "Approval of the 01/09/26 council protocol" },
      result: { he: "עבר ברוב קולות; טליה מרכוס לא השתתפה בהצבעה (לא נכחה בישיבת ספטמבר)", en: "Passed by majority; Talia Marcus did not vote (she was not present at the September meeting)" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "not_voting" }
    },
    {
      id: "voc6b",
      meeting: "oct6", item: 6,
      title: { he: "צירוף נציגי הורי ילדי צמי\"ד לוועדות המועצה", en: "Adding special-needs parent representatives to council committees" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6c",
      meeting: "oct6", item: 7,
      title: { he: "הוצאת מכתב בנושא הצבת מספרי בתים על הבניינים", en: "Issuing a letter on placing house numbers on buildings" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6d",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 950 - שיפור המוכנות לחירום 2026 (₪59 אלף)", en: "TaBaR 950: emergency readiness 2026 (₪59K)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6e",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 951 - מעלון הנגשה בעשה חיל (₪112,100)", en: "TaBaR 951: accessibility stair-lift at Ose Chayil (₪112,100)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6f",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 857 - תכנון צומת רחל אימנו (מוקטן ל-₪40 אלף)", en: "TaBaR 857: Rachel Imenu junction planning (reduced to ₪40K)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6g",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 875 - שיפוץ אנדרטת שביל הגבורה (₪164,640)", en: "TaBaR 875: Heroism Path monument refurbishment (₪164,640)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6h",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 884 - תשתיות למטה הנוער (₪25 אלף מוחזרים לקרן)", en: "TaBaR 884: youth-headquarters infrastructure (₪25K returned to the fund)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "voc6i",
      meeting: "oct6", item: 8,
      title: { he: "תב\"ר 919 - קרנות ביוב (₪1,311,000 משרד השיכון + ₪1 מיליון מקרן הביוב)", en: "TaBaR 919: sewage funds (₪1,311,000 Housing Ministry + ₪1M from the sewage fund)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "absent", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "absent", "yishai-fleisher": "absent", "shlomo-bentzvi": "for", "talia-marcus": "for" }
    },
    {
      id: "vse1a",
      meeting: "sep1", item: 2,
      title: { he: "אישור פרוטוקול 7.7.2026", en: "Approval of the 07/07/26 protocol" },
      result: { he: "עבר ברוב קולות; נמנע: אבי חדידה (לא הספיק לקרוא); דנה שפיגל אינה מופיעה ברשימת המצביעים", en: "Passed by majority; abstained: Avi Hadida (had not managed to read it); Dana Spiegel is not listed among the voters" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "abstain", "dana-spiegel": "not_voting", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1b",
      meeting: "sep1", item: 4,
      title: { he: "הקמת ועדה לטיפול בחוות עיטם ובמכינת נטע שורק בתמר", en: "Set up a committee on Eitam Farm and the Neta Sorek academy site in Tamar" },
      result: { he: "עבר ברוב קולות; נגד: ישי פליישר, אביטל כהן", en: "Passed by majority; against: Yishai Fleisher, Avital Cohen" },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "against", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1c",
      meeting: "sep1", item: 5,
      title: { he: "מינוי קרן אבלו לוועדת החינוך", en: "Appoint Keren Avlo to the education committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1d",
      meeting: "sep1", item: 6,
      title: { he: "צירוף משה זרצקי לוועדת צעירים", en: "Add Moshe Zaretsky to the young-adults committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1e",
      meeting: "sep1", item: 7,
      title: { he: "מינוי אריאלה פרי ליו\"ר ועדת הרווחה", en: "Appoint Ariella Perry chair of the welfare committee" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "for", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1f",
      meeting: "sep1", item: 8,
      title: { he: "לקיחת אשראי של עד 17 מיליון ש\"ח להשלמה וסגירה של תב\"רים ולפיתוח", en: "Take credit of up to ₪17M to complete and close TaBaRs and for development" },
      result: { he: "עבר ברוב קולות; נגד: אביטל כהן; אבי חדידה יצא לפני ההצבעה", en: "Passed by majority; against: Avital Cohen; Avi Hadida left before the vote" },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1g",
      meeting: "sep1", item: 9,
      title: { he: "שינוי מורשה חתימה בבית ספר אלומים", en: "Change of signatory at the Alumim school" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1h",
      meeting: "sep1", item: 10,
      title: { he: "המלצת ועדת השמות: רחוב קדם", en: "Names committee recommendation: Kedem Street" },
      result: { he: "עבר ברוב קולות (4 בעד, 3 נגד); נגד: אביטל כהן, ישי פליישר, צורי דותן; נמנע: חנני פייגין", en: "Passed by majority (4 for, 3 against); against: Avital Cohen, Yishai Fleisher, Tzuri Dotan; abstained: Hanani Feigin" },
      controversy: 3,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "against", "hanani-feigin": "abstain", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "against", "ariella-perry": "for", "yishai-fleisher": "against", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1i",
      meeting: "sep1", item: 11,
      title: { he: "עדכון שכר: יהודית אפללו", en: "Salary update: Yehudit Aflalo" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1j",
      meeting: "sep1", item: 11,
      title: { he: "עדכון שכר: אמיר בן גל", en: "Salary update: Amir Ben Gal" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1k",
      meeting: "sep1", item: 11,
      title: { he: "עדכון שכר: אביטל ביטן (מינואר 2027)", en: "Salary update: Avital Bitan (from January 2027)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "for", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1l",
      meeting: "sep1", item: 11,
      title: { he: "עדכון שכר: רחל אשר-הרוש", en: "Salary update: Rachel Asher-Harosh" },
      result: { he: "עבר ברוב קולות; נגד: חנני פייגין, צורי דותן; נמנעה: אריאלה פרי", en: "Passed by majority; against: Hanani Feigin, Tzuri Dotan; abstained: Ariella Perry" },
      controversy: 2,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "against", "hanani-feigin": "against", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "abstain", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1m",
      meeting: "sep1", item: 12,
      title: { he: "תב\"ר 947: פרויקט אנרגיה ברשות (300 אלף ש\"ח)", en: "TaBaR 947: council energy project (₪300K)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "not_voting", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1n",
      meeting: "sep1", item: 12,
      title: { he: "תב\"ר 948: מכונה לאיסוף מכלי משקה", en: "TaBaR 948: drink-container collection machine" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "not_voting", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1o",
      meeting: "sep1", item: 12,
      title: { he: "תב\"ר 523: שיקום צנרת (אישור מחדש)", en: "TaBaR 523: pipe rehabilitation (re-approval)" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "not_voting", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    },
    {
      id: "vse1p",
      meeting: "sep1", item: 12,
      title: { he: "תב\"ר 949: רכב ביטחון לקרקעות", en: "TaBaR 949: security vehicle for council lands" },
      result: { he: "פה אחד", en: "Unanimous" },
      controversy: 1,
      positions: { "dovi-shefler": "for", "tzuri-dotan": "for", "hanani-feigin": "not_voting", "avi-hadida": "not_voting", "dana-spiegel": "for", "menachem-spitz": "for", "avital-cohen": "for", "ariella-perry": "for", "yishai-fleisher": "for", "shlomo-bentzvi": "absent", "talia-marcus": "absent" }
    }
  ],

  // Estimated words spent per topic, computed offline from the official meeting
  // transcripts (~461K words total): discussion turns matched by topic keywords,
  // extended over the surrounding exchange. Re-run analysis when adding meetings.
  topic_words: {
    "capital-projects": 21630,
    "education-youth": 20037,
    "mall-parking-arnona": 10058,
    "rabbi-selection": 9101,
    "youth-dept-review": 10711,
    "social-services": 8507,
    "credit-sewage": 7992,
    "budget": 4782,
    "council-committees": 8027,
    "tamar-water": 5723,
    "palestinian-workers": 5622,
    "budget-rounds": 4475,
    "efrat-beclick": 4438,
    "welfare-dept-review": 3251,
    "budget-2025-approval": 3161,
    "mordot-hazayit": 3076,
    "post-election-2024": 3037,
    "eitam-farm": 4191,
    "synagogue-allocation": 1685,
    "audit-disputes": 1620,
    "procedure": 2166,
    "youth-prayer": 1344,
    "security-gates": 1335,
    "ev-charging": 1198,
    "social-solidarity": 858,
    "mifal-hapais": 794,
    "audit-change": 576,
    "mayor-us-trip": 0,
    "education-director-extension": 0,
    "cleanliness": 15505
  },

  topics: [
    {
      id: "synagogue-allocation",
      priority: 2,
      he: "הקצאת קרקע לבית כנסת על גג גן ילדים",
      en: "Synagogue land allocation on a kindergarten roof",
      summary: { he: "המועצה אישרה (7-1) להעביר את גג גן הילדים ברחוב נחמיה לוועדת הקצאות לטובת בית כנסת, לאחר פנייה של אנשי חב\"ד. אריאלה פרי הצביעה נגד מתוך התנגדות עקרונית לערבוב גן ילדים פעיל עם בית כנסת.", en: "The council approved (7-1) transferring the kindergarten roof on Nehemiah St. to the allocations committee for a synagogue, following a request from the local Chabad community. Ariella Perry voted against, opposing on principle the mixing of an active kindergarten with a synagogue." },
      meetings: ["jan6b"],
      speakers: ["dovi-shefler", "ariella-perry", "hanani-feigin", "avi-hadida", "yishai-fleisher"],
      detail: {
        he: "באפרת כבר אושרו בעבר שלושה בתי כנסת על גגות גני ילדים. בינואר 2026 ביקש ראש המועצה לאשר עוד אחד — על גג גן ברחוב נחמיה פינת דוד המלך, מול המרכז המסחרי בדקל — לאחר פנייה של אנשי חב\"ד שצר להם המקום במקלט הדקל. ההצבעה היא רק על העברת הקרקע לוועדת הקצאות, שתפרסם קריטריונים פתוחים לכל עמותה. ההצבעה עברה 7-1. אריאלה פרי הייתה היחידה שהתנגדה, מטעמים עקרוניים של הפרדת מרחבים. חנני פייגין תמך אך דרש שהחוזה יבהיר מראש את העלויות הנוספות שבבנייה מעל גן מתפקד (מנופים, שעות עבודה מוגבלות) ואת פירוק והעברת המערכת הסולארית על חשבון העמותה. הגזבר שרון הורוביץ הוסיף שצריך לגבות את הכסף מהעמותה מראש ולהבהיר שלא תהיה תמיכה נוספת מקרן מבני ציבור.",
        en: "Efrat had previously approved three synagogues on kindergarten rooftops. In January 2026 the mayor asked to approve another (on a kindergarten roof at Nehemiah/David HaMelech, opposite the Dekel commercial center), after a request from the local Chabad community, whose space in the Dekel shelter had long been too small. The vote was only on transferring the plot to the allocations committee, which would publish criteria open to any association. It passed 7-1. Ariella Perry was the lone objector, on the principle of keeping spaces separate. Hanani Feigin supported it but demanded the contract spell out in advance the extra costs of building above a working kindergarten (cranes, restricted work hours) and the dismantling and relocation of the rooftop solar array at the association's expense. Treasurer Sharon Horowitz added that the money should be collected from the association up front, and that it should be made clear there would be no further support from the public-buildings fund."
      },
      speaker_positions: [
        { speaker_id: "ariella-perry",
          position: { he: "ההצבעה היחידה נגד. אמרה שגן ילדים צריך להישאר גן ילדים, ושהמרחב צריך להיות ברור; הזכירה גם את ההורים, הילדים והפועלים הערבים באתר. הדגישה שאין לזה דבר נגד חב\"ד אלא התנגדות עקרונית.", en: "The only 'no' vote. Said a kindergarten should stay a kindergarten and the space should be unambiguous; also raised the parents, the children, and the Arab workers on site. Stressed it was nothing against Chabad but a matter of principle." },
          quote: { he: "אני לא חושבת שצריך לערבב שמחה בשמחה.", en: "I don't think you should mix one good thing into another." } },
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את הבקשה. סיפר שכבר 6-7 שנים הוא מחפש פתרונות קרקע לבית הכנסת, ושברוב המקומות זה נכשל בגלל התנגדויות תושבים — ולכן שמח שכאן נמצא פתרון ללא התנגדות.", en: "Brought the request. Said he had spent 6-7 years looking for land solutions for the synagogue, and that most options failed over residents' objections, so he was glad to find one here with no opposition." } },
        { speaker_id: "hanani-feigin",
          position: { he: "תמך, אך דרש שהחוזה יכלול מראש את העלויות הנוספות של בנייה מעל גן מתפקד ואת פירוק המערכת הסולארית על חשבון העמותה, כדי שלא יהיו הפתעות.", en: "Supported it, but insisted the contract include up front the extra costs of building over a working kindergarten and the relocation of the solar array at the association's expense, to avoid surprises." } },
        { speaker_id: "yishai-fleisher",
          position: { he: "תמך בחום. סיפר שהוא מתפלל במקום, שהוא מלא בשבתות ומביא שמחה ואור ליישוב, ושחב\"ד תורם הרבה לקהילה.", en: "Warmly supportive. Said he prays there, that it is packed on Shabbat and brings joy and light to the community, and that Chabad contributes much to the town." } }
      ]
    },
    {
      id: "mayor-us-trip",
      priority: 1,
      he: "נסיעת ראש המועצה לארה\"ב",
      en: "Mayor's trip to the USA",
      summary: { he: "ישיבה מיוחדת שכונסה בספטמבר 2025 כדי לאשר את נסיעת ראש המועצה לארה\"ב במסגרת משלחת מועצת יש\"ע לקידום נושא הריבונות. אושר ברוב קולות (9 בעד), אבי חדידה ומנחם שפיץ נמנעו.", en: "A special meeting convened in September 2025 to approve the mayor's trip to the USA as part of a Yesha Council delegation promoting the sovereignty cause. Approved by majority (9 for); Avi Hadida and Menachem Spitz abstained." },
      meetings: ["sep26"],
      speakers: ["dovi-shefler", "hanani-feigin", "avi-hadida", "menachem-spitz"],
      detail: {
        he: "על פי הנהלים, נסיעת ראש מועצה לחו\"ל מחייבת אישור מליאה. הנסיעה הוצגה כחלק ממשלחת רשמית של מועצת יש\"ע במטרה לקדם את נושא הריבונות, וחלקה של מועצת אפרת בעלות נאמד בכ-10,000 ש\"ח. הדיון היה קצר; חנני פייגין שאל על העלות. ההצבעה הסתיימה ב-9 בעד ו-2 נמנעים (אבי חדידה ומנחם שפיץ).",
        en: "By regulation, a mayor's trip abroad requires plenum approval. The trip was presented as part of an official Yesha Council delegation aimed at advancing the sovereignty cause, with Efrat's share of the cost estimated at roughly ₪10,000. The discussion was brief; Hanani Feigin asked about the cost. The vote ended 9 in favor with 2 abstentions (Avi Hadida and Menachem Spitz)."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "ביקש את אישור המליאה לנסיעה, והציג אותה כחלק ממשלחת מועצת יש\"ע לקידום הריבונות.", en: "Asked the plenum to approve the trip, presenting it as part of a Yesha Council delegation to advance sovereignty." } },
        { speaker_id: "avi-hadida",
          position: { he: "נמנע בהצבעה.", en: "Abstained in the vote." } },
        { speaker_id: "menachem-spitz",
          position: { he: "נמנע בהצבעה.", en: "Abstained in the vote." } }
      ]
    },
    {
      id: "palestinian-workers",
      priority: 3,
      he: "פועלים פלסטינים במרחב הציבורי",
      en: "Palestinian workers in the public space",
      summary: { he: "האם פועלים פלסטינים נכנסים שוב לאפרת ולעסקים מקומיים? חנני פייגין דרש דיון ציבורי שקוף בנושא; ראש המועצה השיב שמדיניות ההכנסה לאתרי בנייה כבר הוכרזה ושלעת עתה אף חנות לא נעזרה בהיתר.", en: "Are Palestinian workers being permitted back into Efrat businesses? Hanani Feigin demanded a public, transparent discussion; the mayor responded that the construction-site policy was already announced and that, as of the meeting, no shop has used the new shop-and-renovation permission." },
      meetings: ["feb4", "dec2", "jan6b", "sep3", "may7", "sep1"],
      speakers: ["hanani-feigin", "dovi-shefler", "yishai-fleisher", "avital-cohen"],
      detail: {
        he: "אחד הנושאים השנויים ביותר במחלוקת באפרת — וגם אחד שהציבור הכי פחות יודע עליו. בפברואר 2025 חנני פייגין העלה אותו במפורש לפרוטוקול: יש מגמה — מהמח\"ט, מבעלי עסקים מקומיים, ומראש המועצה עצמו — להחזיר פועלים ערבים למרחב הציבורי באפרת. הוא לא התנגד עקרונית, אבל דרש שהמהלך יקרה בגלוי, על דרך המלך, בידיעת התושבים. ראש המועצה השיב שהמדיניות לגבי אתרי בנייה כבר הוכרזה ולא השתנתה, ושכשיתחיל ביצוע של הכנסת פועלים לחנויות ולשיפוצים תצא הודעה לתושבים מראש — אבל נכון לפברואר 2025, אף חנות לא ניצלה את ההיתר שהמח\"ט נתן. בדצמבר 2025 צצו אזכורים נוספים: בדיון על תב\"ר 809 (פעולות בשיבת ציון) שאל ישי פליישר אם הקבלן יעסיק \"ערבים או סינים\". יפה שטרית ענתה: \"ערבים ישראלים\". חנני העיר: \"בדגן זה עובדים זרים — הודים, סרילנקים\". בדיון על חוות עיטם הגזבר ציין שיש פלסטינים בסמיכות לחווה ושהבאת מים אליה היא \"סיכון מחושב\". בספטמבר 2026, בדיון על הניקיון בבתי הספר, סיפר ראש המועצה שביקש מהחטיבה לאשר פיילוט של עובדות מוואדי ניס ושהבקשה לא אושרה, וישי פליישר ביקש לרשום בפרוטוקול שהוא מתנגד לעובדים כאלה בבתי הספר.",
        en: "One of Efrat's most charged topics, and one residents seem to know least about. In February 2025 Hanani Feigin put it on the record: there is a trend (from the IDF brigade commander, from local business owners, and from the mayor himself) to re-introduce Arab workers into Efrat's public space. He did not oppose it on principle but demanded the move happen openly, with residents' knowledge. The mayor replied that the construction-site policy had already been announced and was unchanged, and that when workers start being brought into shops and renovations a public notice will go out first, but as of February 2025 no shop had used the brigade commander's new permission. In December 2025 the issue surfaced again: during the discussion of TaBaR 809 (community works in Shivat Tzion), Yishai Fleisher asked whether the contractor would employ \"Arabs or Chinese.\" CEO Yaffa Shetrit answered \"Israeli Arabs.\" Hanani added: \"In Dagan it's foreign workers: Indians, Sri Lankans.\" In the Eitam Farm discussion the treasurer noted that Palestinians are nearby and that delivering water to the farm is \"a calculated risk.\" In September 2026, in the debate on school cleaning, the mayor said he had asked the brigade to approve a pilot bringing in women workers from Wadi Nis and that it had not been approved; Yishai Fleisher asked to record that he opposes such workers in the schools."
      },
      speaker_positions: [
        { speaker_id: "hanani-feigin",
          position: { he: "העלה את הנושא במפורש לפרוטוקול בפברואר 2025. ביקש שהמהלך יהיה שקוף ובידיעת התושבים, לא בשקט. הוא לא התנגד עקרונית אלא דרש שקיפות.", en: "Put the issue on the record in February 2025. Asked for the policy move to be transparent and known to residents, not done quietly. He did not oppose it on principle; he demanded openness." },
          quote: { he: "המהלך הזה קורה עכשיו, בשקט.", en: "The whole thing is happening now, quietly." } },
        { speaker_id: "dovi-shefler",
          position: { he: "התעקש שהמדיניות לגבי אתרי בנייה כבר הוכרזה בעבר ולא השתנתה. אמר שאם יתחיל ביצוע של הכנסת פועלים לחנויות ולשיפוצים תצא הודעה מראש — אבל לטענתו אף חנות לא ביקשה לעשות זאת בפועל.", en: "Insisted that the construction-site policy had been publicly announced in the past and not changed. Said a notice would go out before any shop actually started using the new permission, but argued that no shop had actually asked to do so." },
          quote: { he: "אז בכוח אני אודיע שמכניסים פועלים אפילו שאף חנות לא מכניסה?", en: "Should I forcibly announce that workers are being brought in when no shop is bringing any in?" } },
        { speaker_id: "yishai-fleisher",
          position: { he: "בדיון על תב\"ר 809 בדצמבר 2025 שאל אם הקבלן יעסיק \"ערבים או סינים\". הוסיף שילדיו פוחדים מקבלנים שעובדים בקצה הרחוב שלו.", en: "In the December 2025 TaBaR 809 discussion asked whether the contractor would employ \"Arabs or Chinese.\" Added that his children were afraid of construction workers at the end of his street." } },
        { speaker_id: "avital-cohen",
          position: { he: "הגיבה לחנני בדיון על חוות עיטם בנושא תושבים שמשלמים ארנונה ובמרחב הציבורי שצמוד לפלסטינים.", en: "Engaged with Hanani during the Eitam Farm discussion on the question of who pays property tax and the proximity of public space to Palestinian residents." } }
      ]
    },
    {
      id: "budget",
      priority: 2,
      he: "תקציב 2026",
      en: "2026 Budget",
      summary: { he: "תקציב 144.258 מיליון ש\"ח, גידול של 20% מ-2023, עם דגש על שיפור פני העיר ונטיעת הכנסות עסקיות. אושר ברוב 7-1.", en: "₪144.258M total budget, 20% growth since 2023, emphasizing city beautification and growing business-tax revenue. Approved 7-1." },
      meetings: ["jan6", "feb3"],
      speakers: ["dovi-shefler", "avi-hadida", "menachem-spitz", "talia-marcus"],
      detail: {
        he: "התקציב לשנת 2026 הוא התקציב השלישי שאושר תוך 21 חודשים — דבר חריג שהמועצה התלוננה עליו בעצמה. תקציב 2025 הסתיים בלי גירעון ובלי שימוש בקרנות. הדגשים בתקציב 2026: שיפור פני העיר (אגף שפע — ניקיון, גינון, מים), הגדלת הכנסות מארנונת עסקים (כיום רק 3%), וגיוס מענקים. ההצבעה התקיימה ב-6.1.2026 עם 8 נוכחים מתוך 11. הצבעת אישור הפרוטוקול ב-3.2.2026 הוסיפה רבדים של מחלוקת.",
        en: "The 2026 budget is the third the council has had to approve within 21 months, an unusual cadence the members themselves complained about. The 2025 budget closed with no deficit and without drawing on reserves. 2026 emphases: city beautification (Shefa department, cleaning, gardening, water), growing business-tax revenue (currently only 3%), and grant-raising. The vote happened on Jan 6, 2026, with 8 of 11 members present. The Feb 3 vote on whether to approve the meeting protocol added another layer of dissent."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את התקציב, הדגיש את הגידול של 20% מ-2023 ואת הסיום ללא גירעון של 2025. הביע אכזבה מחבר מועצה שמתנגד לתקציב מבלי להשתתף בעבודת ההכנה.", en: "Presented the budget, emphasized the 20% growth since 2023 and the deficit-free 2025 closing. Expressed disappointment at a member opposing the budget without joining the prep work." },
          quote: { he: "כל חבר מועצה שלא משקיע זמן בתקציב, מאכזב אותי.", en: "Any council member who doesn't invest time in the budget disappoints me." } },
        { speaker_id: "avi-hadida",
          position: { he: "ההצבעה היחידה נגד. טען שלא הוזמן לישיבת ההכנה (\"זו ישיבת קואליציה?\") ולא קיבל מספיק זמן ללמוד את המסמך. הציג את עצמו במפורש כאופוזיציה.", en: "Cast the only \"no\" vote. Said he wasn't invited to the prep meeting (\"is this a coalition meeting?\") and wasn't given enough time to study the document. Explicitly positioned himself as opposition." },
          quote: { he: "אם אתה רוצה את התמיכה שלי... אבל להזמין לפחות שאני אכנס לדבר הזה. ואם זו ההתייחסות לאופוזיציה, בסדר.", en: "If you want my support… at least invite me into the discussion. If this is the way the opposition is treated, fine." } },
        { speaker_id: "menachem-spitz",
          position: { he: "הצביע בעד, אך העלה הסתייגויות — בעיקר ייעוץ תיירותי של 64,000 ש\"ח על גבי 5 מיליון שכבר הושקעו, ושאלה על השקעות בעתיד באמות המים.", en: "Voted in favor, but raised reservations, particularly a ₪64K tourism consultant fee on top of ₪5M already invested, and questions about future spending on the Roman aqueducts." } },
        { speaker_id: "talia-marcus",
          position: { he: "הצביעה בעד, אך ביקשה שבעתיד יישלח דף התקציב מוקדם יותר, \"כי לי אישית עכשיו קשה לעבור על זה\".", en: "Voted in favor, but asked that future budget documents be sent earlier, \"because it's hard for me personally to go through this now.\"" } }
      ]
    },
    {
      id: "eitam-farm",
      priority: 3,
      he: "חוות עיטם",
      en: "Eitam Farm",
      summary: { he: "דיון נרחב לבקשת מנחם שפיץ ואבי חדידה על מעמד החווה, התושבים, הישיבה והפעילות בה. החווה מוחזקת מאז 2022, כיום 11 משפחות, ישיבה (15 בחורים), מדרשה (17 בנות), חקלאות וכבשים. בספטמבר 2026 אישרה המליאה הקמת ועדה מצומצמת לטיפול בחווה, לאחר שהחל להיבנות בה בית כנסת קבע.", en: "Extensive discussion requested by Menachem Spitz and Avi Hadida about the farm's status. Held since 2022, now home to ~11 families, a yeshiva (~15 students), a women's midrasha (~17), agriculture and livestock. In September 2026 the plenum set up a small committee to deal with the farm, after work began on a permanent synagogue there." },
      meetings: ["dec2", "apr14", "sep1"],
      speakers: ["dovi-shefler", "menachem-spitz", "avi-hadida"],
      detail: {
        he: "חוות עיטם היא נקודת התיישבות סמוכה לאפרת. מאז 2022 פועלת בה קבוצה בראשות יהודה שרבף, ובהדרגה צמחו בה מבנים: ישיבת בוגרי שמינית, מדרשת בנות, בריכה, חדר לחזיון אור-קולי, מבנה לחתונות, חקלאות (מאות דונמים), ודיר עם 100-150 ראש כבשים ועיזים. הדיון התמקד בעובדות, ולא הסתיים בהצבעה. עלו דאגות לגבי בנייה חדשה ולגבי מי בעצם נמצא בחווה כיום. בספטמבר 2026, לאחר שהחל להיבנות בחווה שלד של בית כנסת קבע מבטון, הציג היועמ\"ש את האפשרויות: צו הריסה מנהלי, הליך בבית משפט או פנייה למנהל האזרחי. ראש המועצה אמר שאנשי החווה הצהירו שיתפנו ביום שיגיעו המכרזים ושצווי הריסה נועדו רק ליתר ביטחון. המליאה אישרה ברוב קולות (ישי פליישר ואביטל כהן נגד) הקמת ועדה מצומצמת לטיפול בעיטם ובאתר הקרוואנים של מכינת נטע שורק בתמר.",
        en: "Eitam Farm is an outpost-style settlement adjacent to Efrat. Since 2022 it has been run by a group led by Yehuda Sherbaf, and has grown gradually: a pre-army yeshiva, a women's midrasha, a swimming pool, an audio-visual room, a wedding hall, hundreds of dunams of agriculture, and 100–150 sheep and goats. The discussion focused on facts and did not end in a vote. Concerns were raised about new construction and about who is actually living there now. In September 2026, after the concrete skeleton of a permanent synagogue went up at the farm, the legal adviser set out the options: an administrative demolition order, court proceedings, or asking the Civil Administration to act. The mayor said the farm's residents have declared they will leave the day the tenders arrive and that demolition orders are only a safeguard. The plenum voted by majority (Yishai Fleisher and Avital Cohen against) to set up a small committee on Eitam and the Neta Sorek academy caravan site in Tamar."
      },
      speaker_positions: [
        { speaker_id: "menachem-spitz",
          position: { he: "ביקש את הדיון יחד עם אבי חדידה. הציג עמדה ביקורתית-זהירה: ביקש להבין כמה משפחות בדיוק, כמה קרוואנים, כמה בנים בישיבה.", en: "Co-requested the discussion. Cautious-critical stance: asked exactly how many families, caravans, and yeshiva students." } },
        { speaker_id: "avi-hadida",
          position: { he: "ביקש את הדיון יחד עם מנחם. שאל על המבנים החדשים, על האולם שנבנה לאחרונה, ועל סך תושבי החווה.", en: "Co-requested the discussion. Asked about new structures, a hall that was recently built, and total population." } },
        { speaker_id: "dovi-shefler",
          position: { he: "הציג נתונים מפורטים על החווה וסקר את צמיחתה בתקופה של 3.5 שנים.", en: "Provided detailed data on the farm and reviewed its growth over 3.5 years." } }
      ]
    },
    {
      id: "audit-disputes",
      priority: 2,
      he: "דוחות מבקר וקיזוזי חובות",
      en: "Audit reports and debt offsets",
      summary: { he: "הצבעה שנויה במחלוקת 7-4: רוב המועצה אימץ את המלצת ועדת הביקורת למניעת קיזוזי חובות לספקים מול חובות ארנונה, בניגוד לדעת המבקרת. ראש המועצה הצביע נגד.", en: "Split 7-4: a majority adopted the audit committee's recommendation against offsetting supplier debts against property-tax debts, contradicting the (then) auditor's opinion. The mayor voted against." },
      meetings: ["dec2"],
      speakers: ["dovi-shefler", "avi-hadida", "hanani-feigin", "tzuri-dotan", "menachem-spitz"],
      detail: {
        he: "ההמלצה השנויה במחלוקת: כאשר ספק נותן שירות למועצה ובמקביל חייב למועצה ארנונה, האם המועצה רשאית 'לקזז' את החוב מהתשלום לספק? המבקרת אמרה שכן; ועדת הביקורת בראשות אבי חדידה המליצה לא. ההצבעה הסתיימה 7-4: ראש המועצה, חנני, אביטל ודנה הצביעו עם המבקרת; השאר עם הוועדה. זה היה ההצבעה היחידה ב-3 הישיבות שבה ראש המועצה היה במיעוט.",
        en: "The contested recommendation: when a supplier owes property tax to the council, may the council 'offset' the debt from the supplier payment? The auditor said yes; the audit committee chaired by Avi Hadida recommended no. Vote split 7-4: Mayor, Hanani, Avital, Dana sided with the auditor; the other seven sided with the committee. The only vote in the 3 meetings where the Mayor was in the minority."
      },
      speaker_positions: [
        { speaker_id: "avi-hadida",
          position: { he: "כיו\"ר ועדת ביקורת, הניע את ההמלצה נגד הקיזוזים.", en: "As audit committee chair, drove the recommendation against offsetting." } },
        { speaker_id: "dovi-shefler",
          position: { he: "הצביע נגד ההמלצה והעדיף את עמדת המבקרת. איבד את ההצבעה.", en: "Voted against the recommendation, siding with the auditor. Lost the vote." } },
        { speaker_id: "hanani-feigin",
          position: { he: "הצביע נגד ההמלצה (עם ראש המועצה).", en: "Voted against the recommendation (with the Mayor)." },
          quote: { he: "אני בעד לקזז.", en: "I'm in favor of offsetting." } },
        { speaker_id: "tzuri-dotan",
          position: { he: "הצביע בעד ההמלצה (נגד ראש המועצה).", en: "Voted for the recommendation (against the Mayor)." } },
        { speaker_id: "menachem-spitz",
          position: { he: "הצביע בעד ההמלצה.", en: "Voted for the recommendation." } }
      ]
    },
    {
      id: "ev-charging",
      priority: 2,
      he: "מדיניות טעינת רכב חשמלי",
      en: "EV charging-station policy",
      summary: { he: "דיון על מדיניות חדשה לעמדות טעינה פרטיות במרחב הציבורי. אושר עם הסרת תנאי 8 השעות. שלמה בן צבי נמנע.", en: "New policy for private EV charging stations on public ground. Approved after the 8-hour rule was removed. Shlomo Ben Tzvi abstained." },
      meetings: ["feb3"],
      speakers: ["dovi-shefler", "hanani-feigin", "dana-spiegel", "shlomo-bentzvi", "ariella-perry", "yishai-fleisher"],
      detail: {
        he: "המסמך נכתב על ידי רחל המהנדסת על בסיס הצעת מדיניות ארצית. הדיון התמקד בשתי שאלות: כמה זמן רכב יכול לחנות בעמדה כזו (8 שעות הוצע, בסוף נמחק), ומה לעשות עם תושבים שכבר הקימו עמדות.",
        en: "The document was drafted by Rachel the council engineer based on a national draft. The debate had two axes: how long a car may stay at such a station (8 hours was proposed and dropped), and what to do about existing installations."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הניע את אישור המסמך. הסכים להוריד את ההגבלה של 8 שעות.", en: "Drove the policy through. Agreed to drop the 8-hour limit." } },
        { speaker_id: "hanani-feigin",
          position: { he: "הצביע בעד, אך הוביל את הביקורת על מגבלת 8 השעות.", en: "Voted in favor but led criticism of the 8-hour clause." } },
        { speaker_id: "ariella-perry",
          position: { he: "הצביעה בעד אך העלתה שאלה חשובה: איך מנגישים את ההחלטה לתושב דובר האנגלית?", en: "Voted in favor but raised the English-speaker accessibility question." },
          quote: { he: "איך אתה מנגיש את ההחלטה הזאת עכשיו פה, לתושב הפשוט, דובר האנגלית?", en: "How do you make this decision accessible to the ordinary English-speaking resident?" } },
        { speaker_id: "dana-spiegel",
          position: { he: "הצביעה בעד אך הקשתה על יכולת האכיפה.", en: "Voted in favor but pressed on enforcement capacity." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "נמנע.", en: "Abstained." } },
        { speaker_id: "yishai-fleisher",
          position: { he: "הצביע בעד.", en: "Voted in favor." } }
      ]
    },
    {
      id: "mordot-hazayit",
      priority: 3,
      he: "מורדות הזית - מאבק תכנוני",
      en: "Mordot HaZayit: planning battle",
      summary: { he: "פרויקט הבנייה הגדול של אפרת תקוע: משרד השיכון אישר לשיווק אך הודיע שחסר 200 מיליון ש\"ח לפיתוח. המועצה דורשת להעביר את הפרויקט אליה.", en: "Efrat's major construction project is stuck: Housing Ministry approved for marketing but reported a ₪200M shortfall. Council demands the project be transferred to it." },
      meetings: ["nov4", "jan6b", "may12"],
      speakers: ["dovi-shefler", "avi-hadida", "hanani-feigin", "dana-spiegel", "yishai-fleisher"],
      detail: {
        he: "פרויקט בנייה גדול בדרום אפרת. אושר רשמית לשיווק, אך משרד השיכון הודיע שחסר 200 מיליון ש\"ח לפיתוח התשתיות. בחודש 9 שלחה המועצה מכתב עם דרישה: תוך 30 יום או פתרון, או שמעבירים את הפרויקט אליה (יחד עם רמ\"י). פוטנציאל של ~80 מיליון ש\"ח למבני ציבור ותשתיות. תאריך פרסום המכרז התעדכן מ-15.9 ל-15.11. בספטמבר 2026 אמר ראש המועצה, בהערת אגב בדיון על האשראי, שאת הפיתוח תבצע חברת ערים ולא המועצה (\"לצערנו הרב\"); המנכ\"לית אמרה שהדבר טרם פורסם משום שהם עדיין ממתינים לאישור.",
        en: "Major construction project in southern Efrat. Officially approved for marketing, but the Housing Ministry announced a ₪200M shortfall for infrastructure. In September the council sent a letter demanding either a solution within 30 days, or the project be transferred to the council (jointly with RAMI). Potential ~₪80M for public buildings and infrastructure. Tender date slipped from Sep 15 to Nov 15. In September 2026, in passing during the credit discussion, the mayor said the development will be carried out by the Arim company rather than the council (\"unfortunately\"); the director-general said this had not been announced because approval was still pending."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את המהלך להעביר את הפרויקט מידי משרד השיכון. ראה בכך הזדמנות לרווח של ~80 מיליון ש\"ח למועצה.", en: "Led the move to transfer the project from the Housing Ministry. Saw it as an opportunity for ~₪80M to the council." } },
        { speaker_id: "avi-hadida",
          position: { he: "אזהרה חריפה: \"זו טעות גדולה מאוד — זה יכול להביא אותנו לחדלות פירעון\". דרש דיון רשמי לפני קבלת ההחלטה.", en: "Strong warning: \"this would be a huge mistake, it could bring us to insolvency.\" Demanded formal debate before any decision." } },
        { speaker_id: "hanani-feigin",
          position: { he: "הזהיר את הציבור: \"כל מי שמוכר היום דירות שם הוא שרלטן\".", en: "Warned the public: \"anyone selling apartments there today is a fraud.\"" } },
        { speaker_id: "dana-spiegel",
          position: { he: "שאלה אם העיכוב קשור גם בממצאים הארכיאולוגיים. תשובה: לא, רק לסיפור 200 המיליון.", en: "Asked if the delay related to archaeological findings. Answer: no, only to the ₪200M issue." } },
        { speaker_id: "yishai-fleisher",
          position: { he: "הביע הפתעה: \"לא ידעתי שאפשר להתנתק ממשרד השיכון\".", en: "Expressed surprise: \"I didn't know we could disconnect from the Housing Ministry.\"" } }
      ]
    },
    {
      id: "budget-rounds",
      priority: 2,
      he: "סבבי תקציב — 2025 ו-2026",
      en: "Budget rounds: 2025 and 2026",
      summary: { he: "המועצה הצביעה על תקציב פעמיים בתוך 3 חודשים: עדכון תקציב 2025 בסוף ספטמבר (5-2-2) ותקציב 2026 בינואר (7-1). שניהם היו הצבעות שנויות במחלוקת.", en: "The council voted on budget twice in 3 months: 2025 update in late September (5-2-2) and 2026 budget in January (7-1). Both rounds were contested." },
      meetings: ["dec23", "sep30", "jan6", "feb3"],
      speakers: ["dovi-shefler", "tzuri-dotan", "avi-hadida", "menachem-spitz", "talia-marcus", "shlomo-bentzvi", "dana-spiegel"],
      detail: {
        he: "בשלוש ישיבות נדון התקציב: (1) ספטמבר 30 — עדכון תקציב 2025 בקיצוץ ל-137.79 מיליון ש\"ח (5 בעד, 2 נגד, 2 נמנעו). ראש המועצה ואביטל נעדרו. (2) ינואר 6 — אישור תקציב 2026 בסך 144.258 מיליון ש\"ח (7-1, אבי חדידה נגד). שלושה נעדרו. (3) פברואר 3 — אישור פרוטוקול 6.1.26 (5-1 עם חנני נמנע). תקציב 2025 הסתיים ללא גירעון.",
        en: "Three meetings dealt with the budget: (1) Sep 30: 2025 budget update cut to ₪137.79M (5-2 with 2 abstaining). Mayor and Avital were absent. (2) Jan 6: 2026 budget of ₪144.258M (7-1, Avi Hadida against). Three members absent. (3) Feb 3: protocol approval (5-1 with Hanani abstaining). The 2025 budget closed without deficit."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הניע את אישור תקציב 2026, הצביע נגד עדכון 2025 (לא נכח). ביטא תסכול מחבר מועצה שמתנגד מבלי להשתתף בעבודה.", en: "Drove the 2026 budget approval; did not vote on the 2025 update (absent). Expressed frustration at a member opposing without participating." },
          quote: { he: "כל חבר מועצה שלא משקיע זמן בתקציב, מאכזב אותי.", en: "Any council member who doesn't invest time in the budget disappoints me." } },
        { speaker_id: "tzuri-dotan",
          position: { he: "ניהל את הצבעת קיצוץ 2025. נעדר מאישור 2026.", en: "Chaired the 2025-cut vote. Missed the 2026 approval." } },
        { speaker_id: "avi-hadida",
          position: { he: "התנגד עקבית: הצביע נגד עדכון 2025 ונגד תקציב 2026.", en: "Consistent opposition: voted against the 2025 update AND against the 2026 budget." },
          quote: { he: "אם זו ההתייחסות לאופוזיציה, בסדר.", en: "If this is the way the opposition is treated, fine." } },
        { speaker_id: "menachem-spitz",
          position: { he: "הצביע בעד שני התקציבים, אך העלה הסתייגויות תקציביות לגבי תיירות.", en: "Voted for both budgets, but raised tourism-spending reservations." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "הצביע נגד עדכון 2025; נעדר מאישור 2026.", en: "Voted against the 2025 update; absent from the 2026 approval." } },
        { speaker_id: "dana-spiegel",
          position: { he: "נמנעה בעדכון 2025, הצביעה בעד תקציב 2026.", en: "Abstained on the 2025 update, voted for the 2026 budget." } },
        { speaker_id: "talia-marcus",
          position: { he: "נמנעה בעדכון 2025, הצביעה בעד תקציב 2026.", en: "Abstained on the 2025 update, voted for the 2026 budget." } }
      ]
    },
    {
      id: "capital-projects",
      priority: 2,
      he: "תב\"רים ופרויקטים",
      en: "Capital projects (TaBaRs)",
      summary: { he: "ב-24 הישיבות אושרו 40+ תב\"רים מתועדים. הגדול ביניהם: מרכז ספורט ובריכה ₪39.1 מ' ש\"ח. כולל גם שיקום כבישים (₪11.26M + ₪270K), צנרת (₪2.4M), LPR לשערים, מצלמות, חינוך מיוחד, ומוכנות לחירום.", en: "Across the 24 meetings, 40+ documented TaBaRs were approved. Largest: sports center &amp; pool ₪39.1M. Others include road rehab (₪11.26M + ₪270K), pipes (₪2.4M), LPR gates, cameras, special education, and emergency readiness." },
      meetings: ["apr15", "jul9", "oct8", "nov5", "dec3", "jan7", "sep30", "nov4", "dec2", "feb3", "may12", "jun9", "mar10", "mar4", "sep3", "may7", "jul7", "oct6", "sep1"],
      speakers: ["dovi-shefler", "tzuri-dotan", "avi-hadida"],
      detail: {
        he: "כל תב\"ר שנדון ב-14 הישיבות, לפי סדר כרונולוגי:<br><ul style='margin:8px 0 0 0;padding-right:18px;line-height:2;'><li><strong>תב\"ר 888</strong> — רכב לקב\"ט (פבר׳ 2025) — עלות לא פורטה — ברוב קולות (אביטל נגד)</li><li><strong>תב\"ר 903</strong> — טרקטורון כיבוי אש (פבר׳ 2025) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר שיקום דרכים</strong> — ₪11.26 מיליון (אפר׳ 2025) — פה אחד</li><li><strong>תב\"ר עיצוב חזית</strong> — עלות לא פורטה (אפר׳ 2025) — ברוב (7 בעד, 2 נמנעו)</li><li><strong>תב\"ר תנועת העזרא בתמר</strong> — ₪1,844,375 (יוני 2025) — פה אחד</li><li><strong>תב\"ר 927</strong> — מענק זהירות בדרכים ₪12,000 (ספט׳ 2025) — פה אחד</li><li><strong>תב\"ר 928</strong> — קייטנות חופש קיץ (ספט׳ 2025) — ברוב (אביטל נגד)</li><li><strong>תב\"ר 929</strong> — מערכות LPR לשערי היישוב (ספט׳ 2025) — פה אחד</li><li><strong>תב\"ר 924</strong> — הנגשת אמות המים העתיקות (נוב׳ 2025) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר 869</strong> — השמשת קומת המועצה בסנטר אפרת (נוב׳ 2025) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר 930</strong> — רכישת זכויות בבניין קומת המועצה (נוב׳ 2025) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר 840</strong> — שיקום כבישים ₪270,000 (דצמ׳ 2025) — צורי נמנע</li><li><strong>תב\"ר 873</strong> — חניון מול הבריכה ₪280,000 (דצמ׳ 2025) — פה אחד</li><li><strong>תב\"ר 919</strong> — שיקום צנרת ישן/חדש ₪2,400,000 (דצמ׳ 2025) — פה אחד</li><li><strong>תב\"ר 931</strong> — תוכניות מניעת התמכרויות ₪167,000 (דצמ׳ 2025) — פה אחד</li><li><strong>תב\"ר 572</strong> — מרכז ספורט ובריכה ₪39,100,000 (דצמ׳ 2025 + פבר׳ 2026) — פה אחד</li><li><strong>תב\"ר 809</strong> — פעולות למען קהילות ₪838,000 (דצמ׳ 2025) — פה אחד</li><li><strong>תב\"ר 932</strong> — מוגנות ₪120,000 (דצמ׳ 2025) — פה אחד</li><li><strong>מקדמת מפעל הפיס</strong> — ₪1,840,000 לצמצום גירעון (דצמ׳ 2025) — פה אחד</li><li><strong>תב\"ר 934</strong> — מצלמות ומרכיבים טכנולוגיים (פבר׳ 2026) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר 935</strong> — הצטיידות חינוך מיוחד ומתי\"א (פבר׳ 2026) — עלות לא פורטה — פה אחד</li><li><strong>תב\"ר 936</strong> — שיפור מוכנות לחירום (פבר׳ 2026) — עלות לא פורטה — פה אחד</li></ul>",
        en: "All TaBaRs (capital budgets) discussed across the 14 meetings, in chronological order:<br><ul style='margin:8px 0 0 0;padding-left:18px;line-height:2;'><li><strong>TaBaR 888</strong>: Security officer vehicle (Feb 2025), cost not specified, majority (Avital against)</li><li><strong>TaBaR 903</strong>: Firefighting ATV (Feb 2025), cost not specified, unanimous</li><li><strong>TaBaR road rehabilitation</strong>: ₪11,260,000 (Apr 2025), unanimous</li><li><strong>TaBaR facade design &amp; improvement</strong>: cost not specified (Apr 2025), majority (7 for, 2 abstain)</li><li><strong>TaBaR Ezra Youth Movement, Tamar</strong>: ₪1,844,375 (Jun 2025), unanimous</li><li><strong>TaBaR 927</strong>: Road Safety Authority grant ₪12,000 (Sep 2025), unanimous</li><li><strong>TaBaR 928</strong>: Summer camp funding (Sep 2025), majority (Avital against)</li><li><strong>TaBaR 929</strong>: LPR license-plate recognition at settlement gates (Sep 2025), unanimous</li><li><strong>TaBaR 924</strong>: Roman aqueducts accessibility (Nov 2025), cost not specified, unanimous</li><li><strong>TaBaR 869</strong>: Fit-out of council floor at Efrat Center (Nov 2025), cost not specified, unanimous</li><li><strong>TaBaR 930</strong>: Purchase of building rights, council floor (Nov 2025), cost not specified, unanimous</li><li><strong>TaBaR 840</strong>: Road rehabilitation ₪270,000 (Dec 2025), Tzuri abstained</li><li><strong>TaBaR 873</strong>: Parking lot opposite the pool ₪280,000 (Dec 2025), unanimous</li><li><strong>TaBaR 919</strong>: Pipe rehabilitation (old/new network) ₪2,400,000 (Dec 2025), unanimous</li><li><strong>TaBaR 931</strong>: Addiction-prevention programs ₪167,000 (Dec 2025), unanimous</li><li><strong>TaBaR 572</strong>: Sports center &amp; pool ₪39,100,000 (Dec 2025 + Feb 2026), unanimous</li><li><strong>TaBaR 809</strong>: Community-actions support ₪838,000 (Dec 2025), unanimous</li><li><strong>TaBaR 932</strong>: Protection ₪120,000 (Dec 2025), unanimous</li><li><strong>Mifal HaPais advance</strong>: ₪1,840,000 for deficit reduction (Dec 2025), unanimous</li><li><strong>TaBaR 934</strong>: Cameras &amp; technology components (Feb 2026), cost not specified, unanimous</li><li><strong>TaBaR 935</strong>: Special-education &amp; resource-center equipment (Feb 2026), cost not specified, unanimous</li><li><strong>TaBaR 936</strong>: Emergency-readiness improvement (Feb 2026), cost not specified, unanimous</li></ul>"
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הניע את כל אישורי התב\"רים יחד עם הגזבר.", en: "Drove all TaBaR approvals alongside the treasurer." } },
        { speaker_id: "tzuri-dotan",
          position: { he: "ההסתייגות היחידה — נמנע בתב\"ר 840 (כבישים).", en: "The only holdout: abstained on TaBaR 840 (roads)." } },
        { speaker_id: "avi-hadida",
          position: { he: "הצביע בעד רוב התב\"רים. שאל שאלות פרטניות ודרש דיוק רישום.", en: "Voted for most TaBaRs. Asked detailed questions and insisted on accurate transcription." } }
      ]
    },
    {
      id: "social-services",
      priority: 2,
      he: "רווחה והנחות",
      en: "Welfare and discounts",
      summary: { he: "הנחה בארנונה לנכים (תיקון 20), חברים נוספים לוועדת רווחה. שני הסעיפים אושרו פה אחד.", en: "Property-tax disability discount (amendment 20), additional welfare committee members. Both approved unanimously." },
      meetings: ["nov4", "feb3", "jun9", "jul7"],
      speakers: ["dovi-shefler", "hanani-feigin", "ariella-perry", "yishai-fleisher", "shlomo-bentzvi"],
      detail: {
        he: "תיקון 20 לחוק ההסדרים מרחיב זכאות מעבר לגיל 18 ומבטל את הצורך בגמלת ילד נכה כתנאי. המדינה מטילה את העלות במלואה על הרשות (~4 מיליון ש\"ח לשנה).",
        en: "Amendment 20 expands eligibility past age 18 and removes the National Insurance allowance requirement. The state imposes the cost in full on the local authority (~₪4M/year)."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "\"רק הרשות. המדינה לא שמה שקל\" — לגבי מימון ההנחות.", en: "\"Only the local authority. The state doesn't put in a shekel\" (on funding)." } },
        { speaker_id: "hanani-feigin",
          position: { he: "שאל אם זה מוסיף תקציבית.", en: "Asked about budgetary impact." } },
        { speaker_id: "ariella-perry",
          position: { he: "הסבירה שביטוח לאומי מיידע את הרשות אוטומטית.", en: "Explained that National Insurance informs the authority automatically." } },
        { speaker_id: "yishai-fleisher",
          position: { he: "הקשה על המצב שבו המדינה מחייבת אך לא משלמת.", en: "Pressed on the state mandating but not paying." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "שאל מי מממן.", en: "Asked who funds it." } }
      ]
    },
    {
      id: "rabbi-selection",
      priority: 2,
      he: "בחירת רב לאפרת",
      en: "Chief rabbi selection",
      summary: { he: "תהליך בחירת רב לאפרת. אסיפת הבחירה: 24 חברים (4 נציגי מועצה + 8 נציגי השר + 8 נציגי ציבור). 50 מועמדים נרשמו כנציגי ציבור.", en: "Process for selecting Efrat's chief rabbi. Selection assembly: 24 members (4 council reps + 8 ministerial + 8 public). 50 candidates registered as public reps." },
      meetings: ["nov4", "may12", "mar4"],
      speakers: ["dovi-shefler", "hanani-feigin"],
      detail: {
        he: "בנובמבר אישרה המועצה את 8 הנציגים שיציעו לשר הדתות. ראש המועצה ציין שש\"ס \"החל לדחוף את הסיפור הזה קדימה אחרי שהרדימו אותו בעבר\".",
        en: "In November the council approved the 8 reps it will propose to the Religious Services Minister. Mayor noted Shas \"started pushing this forward after letting it sleep.\""
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את הסעיף; הסביר את המבנה המספרי של 24 הנציגים.", en: "Led the item; explained the 24-rep structure." } },
        { speaker_id: "hanani-feigin",
          position: { he: "הוסיף: \"פנינו לציבור וניגשו 50 אנשים להציע את עצמם\".", en: "Added: \"a public call yielded 50 candidate self-nominations.\"" } }
      ]
    },
    {
      id: "credit-sewage",
      priority: 2,
      he: "אשראי וחוקי עזר",
      en: "Credit & by-laws",
      summary: { he: "חידוש מסגרת אשראי ₪5.5M, חוק עזר אגרת ביוב 2026, חוק עזר היטל שמירה 2026-2029. כולם אושרו פה אחד. בספטמבר 2026 אושרה ברוב קולות מסגרת אשראי של עד 17 מיליון ש\"ח לתב\"רים ולפיתוח.", en: "₪5.5M credit facility renewal, 2026 sewage by-law, 2026-2029 watch-tax by-law. All approved unanimously. In September 2026 credit of up to ₪17M for TaBaRs and development was approved by majority." },
      meetings: ["nov4", "dec2", "may12", "sep3", "mar4", "jul7", "nov3", "oct6", "sep1"],
      speakers: ["dovi-shefler", "hanani-feigin", "avi-hadida", "shlomo-bentzvi"],
      detail: {
        he: "סעיפים תפעוליים: (1) מסגרת אשראי — בנק מזרחי בפריים מינוס 0.2%. (2) חוק העזר לאגרת ביוב — חברת \"מי שמש\" עומדת לקבל את הביוב במקום כפר עציון. (3) חוק עזר היטל שמירה — תעריף ₪13.18 למ\"ר עד 2029. בספטמבר 2026 אישרה המליאה ברוב קולות (אביטל כהן נגד) לקיחת אשראי של עד 17 מיליון ש\"ח להשלמה וסגירה של תב\"רים ולפיתוח, בכפוף לאישור משרד הפנים; ההלוואה תוחזר לאורך 15 שנה.",
        en: "Operational items: (1) Credit facility: Mizrahi Bank at prime minus 0.2%. (2) Sewage by-law: Mei Shemesh Corp will receive sewage instead of Kfar Etzion. (3) Watch-tax by-law: ₪13.18/m² rate through 2029. In September 2026 the plenum approved by majority (Avital Cohen against) credit of up to ₪17M to complete and close TaBaRs and for development, subject to Interior Ministry approval, to be repaid over 15 years."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את הסעיפים והסביר את הרקע התפעולי.", en: "Presented the items and explained operational background." } },
        { speaker_id: "hanani-feigin",
          position: { he: "שאל שאלות על תנאי ההלוואה וההיטל.", en: "Asked questions about the banking terms and the watch-tax rate." } },
        { speaker_id: "avi-hadida",
          position: { he: "התעניין במצב הביוב והעלה שאלות פרקטיות.", en: "Asked about sewage plant fate and practical issues." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "שאל אם המתקן בכפר עציון ימשיך לקבל מים.", en: "Asked whether the Kfar Etzion plant will still receive flow." } }
      ]
    },
    {
      id: "tamar-water",
      priority: 3,
      he: "משבר המים בשכונת תמר",
      en: "Tamar neighborhood water crisis",
      summary: { he: "בימי שישי בין 13:00 ל-16:00 לחץ המים בשכונת תמר צונח מ-4.5 ל-1 אטמוספירות. לפי המהנדס היה צריך להקדים בריכת מים — אך הוחלט לאכלס תחילה.", en: "On Fridays between 1-4pm, water pressure in the Tamar neighborhood drops from 4.5 to 1 atmospheres. Per the engineer, a reservoir should have been built first, but the council chose to populate the neighborhoods anyway." },
      meetings: ["dec2", "jan6b"],
      speakers: ["dovi-shefler", "avi-hadida", "menachem-spitz"],
      detail: {
        he: "כשנבנו תמר, דגן ומזרח הזית, מהנדס המים אברהם בלאו אמר שצריך להקדים בריכת מים נוספת. בפועל הוחלט לאכלס קודם, בנימוק ש\"מורדות הזית אוטוטו\". כיום בימי שישי, בזמן השיא לבישול ולמקלחות לפני שבת, לחץ המים בתמר צונח. ראש המועצה הביע תסכול מכך שמהנדס המקצועי אישר למועצה לקחת את הסיכון.",
        en: "When Tamar, Dagan, and East Zayit were built, water engineer Avraham Blau said a new reservoir had to be built first. The council chose to populate first, reasoning that \"Mordot HaZayit is just around the corner.\" Today, on Friday afternoons during the pre-Shabbat peak demand, water pressure in Tamar drops to approximately 1 atmosphere. The mayor said the professional engineer should not have let the council take this risk."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את בעיית הלחץ ואמר שהמהנדס בלאו לא היה צריך לאשר את הסיכון. הציג נתונים על ירידת הלחץ.", en: "Presented the pressure-drop data and said engineer Blau should not have approved the risk." },
          quote: { he: "אתה כמהנדס מים אישרת למועצה לקחת סיכון. אתה המומחה, לא המועצה.", en: "As the water engineer you let the council take that risk. You're the expert, not the council." } },
        { speaker_id: "avi-hadida",
          position: { he: "ערער על גרסת ראש המועצה. אמר שבזמן שהוא היה תושב לא היו בעיות מים, ושהבעיה החריפה לאחרונה.", en: "Disputed the mayor's account. Said that when he was a resident there were no water problems and the issue is recent." } },
        { speaker_id: "menachem-spitz",
          position: { he: "תמך בגרסת אבי. ציין שהיו עבודות מסביב לרשת ושייתכן שהן קשורות לבעיה.", en: "Backed Avi's view. Noted that there had been infrastructure works in the area which may be related." } }
      ]
    },
    {
      id: "mifal-hapais",
      priority: 2,
      he: "מפעל הפיס - כסף שנשכח",
      en: "Mifal HaPais: forgotten money",
      summary: { he: "בפגישה במפעל הפיס נחשפו שני דברים: מיליון ש\"ח שמחכה לקבלה משנת 2022, ועוד 1.84 מיליון שמוצע כמקדמה לצמצום הגירעון. \"כמה דברים כאלה עוד יש?\"", en: "A visit to the national lottery revealed two things: over ₪1M waiting to be claimed from a 2022 grant, plus another ₪1.84M offered as an advance to reduce the deficit. \"How many other such things are there?\"" },
      meetings: ["dec2"],
      speakers: ["dovi-shefler", "hanani-feigin", "yishai-fleisher", "avi-hadida"],
      detail: {
        he: "ראש המועצה, יפה והגזבר נסעו לבקר במפעל הפיס. שם התגלה: 1. למעלה ממיליון ש\"ח מאישור 2022 שכב שם בלי שנמשך כי הניירות הסופיים לא הוגשו. 2. מפעל הפיס מציע מקדמה של 1.84 מיליון ש\"ח לצמצום הגירעון של כ-5 מיליון. ישי פליישר השווה לסיפור דומה בחברון שבו ראש מועצה חדש מצא דירות שהיישוב קנה בשנות ה-90 ונשכחו.",
        en: "The mayor, CEO Yaffa Shetrit, and the treasurer visited Mifal HaPais. Two things surfaced: 1. over ₪1M from a 2022 grant was sitting unclaimed because final paperwork was never filed. 2. The lottery offered a ₪1.84M advance to reduce the council's roughly ₪5M deficit. Yishai Fleisher drew a parallel to a similar Hebron case where a new mayor discovered apartments the town bought in the 1990s and forgot about."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את ההתגלות ואת הצעת מפעל הפיס. הסביר שהם פנו אליהם בעצמם.", en: "Presented the discovery and the lottery's offer. Noted the council reached out itself." } },
        { speaker_id: "hanani-feigin",
          position: { he: "שאל כמה כסף נוסף קיים שאיננו יודעים עליו.", en: "Asked how much additional unclaimed funding may exist." },
          quote: { he: "כמה דברים כאלה עוד יש שאנחנו לא יודעים עליהם?", en: "How many other such things are there that we don't know about?" } },
        { speaker_id: "yishai-fleisher",
          position: { he: "השווה לסיפור דומה בחברון.", en: "Drew a parallel to a similar case in Hebron." } },
        { speaker_id: "avi-hadida",
          position: { he: "ציין שחלק מהכסף כבר היה קיים — חסרה רק חתימה אחרונה.", en: "Noted that some money was already there; it only needed a final signature." } }
      ]
    },
    {
      id: "efrat-beclick",
      priority: 2,
      he: "אפרת בקליק - הקניון הדיגיטלי",
      en: "Efrat BeClick: the digital marketplace",
      summary: { he: "פרויקט הדגל של המחלקה לקידום עסקים: אפליקציה וקניון דיגיטלי לעסקים מקומיים. מומן ממענק של משרד הפנים.", en: "Flagship project of the business-promotion department: an app and digital marketplace for local businesses, funded by an Interior Ministry grant." },
      meetings: ["sep30"],
      speakers: ["tzuri-dotan"],
      detail: {
        he: "טובית לייכטר (מנהלת המחלקה לקידום ורישוי עסקים) וגידי פייטן (יועץ אסטרטגי ארגוני שעובד עם המועצה 3-4 שנים) הציגו את 'אפרת בקליק'. הפרויקט מומן במסגרת מענק של משרד הפנים. הוצגה תוכנית עבודה והוצג סרטון של האפליקציה. ההצגה התקיימה בישיבה שראש המועצה נעדר ממנה.",
        en: "Tovit Leichter (Head of Business Promotion & Licensing) and Gidi Faytan (an organizational consultant who has worked with the council for 3-4 years) presented 'Efrat BeClick'. Funded by an Interior Ministry grant. A work plan and demo video were shown. The presentation happened at a meeting the mayor missed."
      },
      speaker_positions: [
        { speaker_id: "tzuri-dotan",
          position: { he: "ניהל את הדיון בהיעדר ראש המועצה. הגביל את זמן המצגים ופתח לשאלות.", en: "Chaired the session in the mayor's absence. Time-boxed the presenters and opened the floor for questions." } }
      ]
    },
    {
      id: "audit-change",
      priority: 1,
      he: "מבקרת חדשה למועצה",
      en: "New council auditor",
      summary: { he: "נעה דניאל הוצגה כמבקרת חדשה לאחר תקופה ארוכה ללא מבקר — ליקוי שצוין בדוח משרד הפנים. היא משמשת גם מבקרת בקריית ארבע-חברון.", en: "Noa Daniel was introduced as the new auditor after a long period without one, a deficiency flagged in the Interior Ministry's report. She also serves as auditor for the Kiryat Arba-Hebron council." },
      meetings: ["nov4"],
      speakers: ["dovi-shefler"],
      detail: {
        he: "המועצה הייתה ללא מבקר במשך תקופה ארוכה, ליקוי שצוין במפורש בדוח משרד הפנים לשנת 2024. נעה דניאל נכנסה לתפקיד ב-21 באוקטובר 2025. היא משמשת במקביל גם מבקרת של מועצת קריית ארבע-חברון, וסעיף ה'עבודה הנוספת' אושר פה אחד בנובמבר.",
        en: "The council lacked an auditor for a long period, a deficiency expressly noted in the Interior Ministry's 2024 report. Noa Daniel started on Oct 21, 2025. She also serves as auditor for the Kiryat Arba-Hebron Council, and the 'additional work' approval passed unanimously in November."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את נעה דניאל ואת אישור העבודה הנוספת.", en: "Introduced Noa Daniel and the additional-work approval." } }
      ]
    },
    {
      id: "security-gates",
      priority: 3,
      he: "אבטחה ומערכות בשערים",
      en: "Security and gate systems",
      summary: { he: "תב\"ר 929 — מערכות זיהוי לוחיות רישוי (LPR) לשערי היישוב, ותב\"ר 934 — מצלמות ומרכיבים טכנולוגיים נוספים. שניהם אושרו פה אחד.", en: "TaBaR 929: license-plate recognition (LPR) systems at settlement gates, and TaBaR 934: additional cameras and tech components. Both approved unanimously." },
      meetings: ["sep30", "feb3"],
      speakers: ["avi-hadida", "dana-spiegel"],
      detail: {
        he: "שני תב\"רים נפרדים לחיזוק האבטחה: LPR בשערים (ספטמבר) ומצלמות נוספות (פברואר). אבי חדידה הקפיד על תיעוד מדויק — הוא דרש שהפרוטוקול ירשום 'פה אחד' ולא 'רוב קולות' כשההצבעה הייתה אכן פה אחד. דנה שאלה אם ההצבעה צריכה ספציפית להגיע למצלמות או שזה כלול בתב\"ר.",
        en: "Two separate capital budgets for security: LPR at gates (Sep) and additional cameras (Feb). Avi Hadida insisted on accurate transcription: he demanded the protocol record 'unanimous' rather than 'majority' when the vote was in fact unanimous. Dana asked whether the vote should specifically address cameras or if that was rolled into the TaBaR."
      },
      speaker_positions: [
        { speaker_id: "avi-hadida",
          position: { he: "דרש דיוק רישום: 'פה אחד, לא רוב קולות' — והפרוטוקול תוקן.", en: "Demanded accurate transcription: 'unanimous, not majority', and the protocol was corrected." } },
        { speaker_id: "dana-spiegel",
          position: { he: "שאלה הליכית על אופן ההצבעה.", en: "Asked a procedural question about how the vote should be cast." } }
      ]
    },
    {
      id: "procedure",
      priority: 1,
      he: "פרוטוקול ודיני נוהל",
      en: "Procedure and protocol discipline",
      summary: { he: "ויכוחים חוזרים על איכות רישום הפרוטוקול, על ההבדל בין 'נמנע' ל'לא משתתף', ועל הזמנת חברי מועצה לישיבות הכנה.", en: "Recurring debates over protocol-transcription quality, the difference between 'abstain' and 'not participating,' and inviting members to prep meetings." },
      meetings: ["sep30", "nov4", "feb3", "oct6"],
      speakers: ["hanani-feigin", "avi-hadida", "talia-marcus", "shlomo-bentzvi"],
      detail: {
        he: "נושא חוזר. חנני פייגין הקפיד לבדוק את הפרוטוקול ולמצוא טעויות. אבי הקפיד על דיוק הצבעות. בפברואר 3, רמ\"ט המועצה הסביר: 'נמנע זה אין לי דעה. לא משתתף זה לא הייתי. יש משמעות לנמנע כי זה יכול להפיל החלטות.' שלמה בן צבי בחר במכוון 'לא משתתף' באישור הפרוטוקול. טליה הציעה לעבור לישיבות ב-Teams עם תמלול אוטומטי במקום זום.",
        en: "Recurring theme. Hanani scrutinized protocols for errors. Avi insisted on accurate vote records. On Feb 3 the chief of staff explained: 'Abstain means I have no opinion. Not participating means I wasn't there. Abstain has consequences: it can defeat a motion.' Shlomo Ben Tzvi deliberately chose 'not participating' on a protocol approval. Talia suggested switching from Zoom to Teams for auto-transcription."
      },
      speaker_positions: [
        { speaker_id: "hanani-feigin",
          position: { he: "ביקורת מתמדת על איכות הפרוטוקול.", en: "Persistent criticism of protocol-transcription quality." } },
        { speaker_id: "avi-hadida",
          position: { he: "דרש דיוק בהצבעות.", en: "Demanded precision in vote records." } },
        { speaker_id: "talia-marcus",
          position: { he: "הציעה לעבור מ-Zoom ל-Teams בגלל התמלול האוטומטי.", en: "Suggested switching from Zoom to Teams for automatic transcription." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "בחר במכוון 'לא משתתף' באישור פרוטוקול 6.1.", en: "Deliberately chose 'not participating' on the Jan 6 protocol approval." } }
      ]
    },
    {
      id: "council-committees",
      priority: 1,
      he: "ועדות ונציגי ציבור",
      en: "Committees and public representatives",
      summary: { he: "מינויים בוועדות: יו\"ר ועדת תחבורה, נציגי הנהגת הורים בוועדת חינוך, חברים נוספים לוועדת רווחה, ו-8 נציגי ציבור לבחירת רב.", en: "Committee appointments: Transportation chair, parent reps on Education, additional welfare-committee members, 8 public reps for rabbi selection." },
      meetings: ["sep30", "nov4", "dec2", "sep3", "mar4", "mar10", "nov3", "oct6", "sep1"],
      speakers: ["tzuri-dotan", "dovi-shefler", "avital-cohen"],
      detail: {
        he: "סדרת מינויים פורמליים שאושרו כמעט תמיד פה אחד: תמר שרייגר ליו\"ר ועדת תחבורה (ספטמבר), חמישה נציגי הנהגת הורים חדשים לוועדת חינוך (דצמבר), חברים נוספים לוועדת רווחה (נובמבר), ושמונה נציגי ציבור שיוצעו לשר הדתות לבחירת רב (נובמבר). הציבור הציע עצמו ב-50 מועמדים.",
        en: "A series of formal appointments, nearly all approved unanimously: Tamar Schreiger as Transportation chair (Sep), five new parent-association reps on the Education committee (Dec), additional welfare-committee members (Nov), and eight public reps proposed to the Religious Services Minister for rabbi selection (Nov). The public produced 50 self-nominations."
      },
      speaker_positions: [
        { speaker_id: "tzuri-dotan",
          position: { he: "הציג בדצמבר את חמשת נציגי הנהגת ההורים החדשים, כל אחד מבית ספר אחר.", en: "In December presented the five new parent-association reps, one per school." } },
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את אישור 8 נציגי הציבור לבחירת רב.", en: "Led the approval of 8 public reps for rabbi selection." } },
        { speaker_id: "avital-cohen",
          position: { he: "הזכירה שגיתית פטנקי, אחת הנציגות, הייתה יו\"ר בעבר.", en: "Mentioned that Gitit Patinki, one of the reps, had previously chaired the committee." } }
      ]
    },
    {
      id: "youth-prayer",
      priority: 1,
      he: "ענייני קהילה ותפילה",
      en: "Community and ceremonial items",
      summary: { he: "תפילה לחללים ולחטופים, דברי תורה, אישור פרוטוקולים.", en: "Opening prayers, Torah teachings, protocol approvals." },
      meetings: ["sep30", "nov4", "dec2", "feb3", "apr14"],
      speakers: ["dovi-shefler", "talia-marcus", "hanani-feigin", "ariella-perry"],
      detail: {
        he: "המועצה פותחת כל ישיבה בתפילה ובדבר תורה. בנובמבר 4 ציין ראש המועצה שאין יותר צורך להתפלל לשובם של חטופים אלא רק להחזרת חללים. אריאלה פרי נשאה דבר תורה בנובמבר.",
        en: "Every meeting opens with a prayer and Torah teaching. In November the mayor noted that prayer is no longer needed for the return of hostages, only for bringing the fallen to burial. Ariella Perry delivered the Torah teaching in November."
      },
      speaker_positions: [
        { speaker_id: "talia-marcus",
          position: { he: "מובילה את התפילה. כשהיא נעדרת, חנני פייגין מקריא הכל.", en: "Leads the opening prayer. When she's absent, Hanani Feigin recites them all." } },
        { speaker_id: "hanani-feigin",
          position: { he: "מקריא את התפילה לחיילי צה\"ל; ממלא מקום כשטליה נעדרת.", en: "Recites the prayer for IDF soldiers; fills in when Talia is absent." } },
        { speaker_id: "dovi-shefler",
          position: { he: "בדרך כלל נושא דבר תורה. בדצמבר — פרשת וישלח על קבר רחל באפרת.", en: "Usually delivers the Torah teaching. In December: parshat Vayishlach on Rachel's tomb in Ephrath." } },
        { speaker_id: "ariella-perry",
          position: { he: "נשאה דבר תורה בנובמבר 4.", en: "Delivered the Torah teaching on November 4." } }
      ]
    },
    {
      id: "welfare-dept-review",
      priority: 1,
      he: "סקירת מחלקת רווחה",
      en: "Welfare department review",
      summary: { he: "סקירת פעילות מחלקת הרווחה ותכניות לשנת 2025, שהוצגה בישיבת ינואר 2025.", en: "Review of welfare department activities and plans for 2025, presented at the January 2025 meeting." },
      meetings: ["jan7"],
      speakers: ["dovi-shefler", "dana-spiegel"],
      detail: {
        he: "מחלקת הרווחה הציגה את פעילותה בשנה החולפת ואת תכניות העבודה לשנת 2025, כולל שירותי תמיכה לתושבים.",
        en: "The welfare department presented its activities over the past year and work plans for 2025, including resident support services."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את הדיון בסקירת הרווחה.", en: "Led the discussion on the welfare review." } },
        { speaker_id: "dana-spiegel",
          position: { he: "השתתפה בדיון על שירותי הרווחה.", en: "Participated in the welfare services discussion." } }
      ]
    },
    {
      id: "youth-dept-review",
      priority: 2,
      he: "סקירת מחלקת נוער",
      en: "Youth department review",
      summary: { he: "סקירת פעילות מחלקת הנוער ותכניות לשנת 2025, שהוצגה בישיבת דצמבר 2024.", en: "Review of youth department activities and plans for 2025, presented at the December 2024 meeting." },
      meetings: ["dec3", "nov3", "oct6", "sep1"],
      speakers: ["dovi-shefler", "avital-cohen"],
      detail: {
        he: "מחלקת הנוער הציגה פעילויות השנה ותכניות לשנת 2025, כולל פעולות נוער בתקופת המלחמה.",
        en: "The youth department presented its year's activities and plans for 2025, including youth activities during the war period."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "ניהל את הדיון בסקירת הנוער.", en: "Chaired the youth department review discussion." } },
        { speaker_id: "avital-cohen",
          position: { he: "השתתפה בדיון על פעילויות הנוער.", en: "Participated in youth activities discussion." } }
      ]
    },
    {
      id: "budget-2025-approval",
      priority: 1,
      he: "אישור תקציב 2025",
      en: "Budget 2025 approval",
      summary: { he: "הישיבה הדחופה של דצמבר 23 כונסה לשם אישור תקציב 2025. כל 11 חברי המועצה נכחו.", en: "The extraordinary December 23 meeting was convened solely to approve the 2025 budget. All 11 council members were present." },
      meetings: ["dec23"],
      speakers: ["dovi-shefler", "avi-hadida", "tzuri-dotan", "shlomo-bentzvi"],
      detail: {
        he: "ישיבה שלא מן המניין שכונסה לאישור תקציב 2025. נוכחות מלאה — כל 11 חברי המועצה השתתפו. ההצבעה עברה.",
        en: "An extraordinary meeting convened for the sole purpose of approving the 2025 budget. Full attendance: all 11 council members present. The vote passed."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הניע את אישור תקציב 2025.", en: "Drove the approval of the 2025 budget." } },
        { speaker_id: "avi-hadida",
          position: { he: "השתתף בדיון התקציבי.", en: "Participated in budget discussion." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "השתתף בישיבת התקציב.", en: "Attended the budget meeting." } }
      ]
    },
    {
      id: "social-solidarity",
      priority: 1,
      he: "סולידריות חברתית",
      en: "Social solidarity",
      summary: { he: "דיון בהעמקת תחושת הסולידריות החברתית בקהילת אפרת בתקופת המלחמה.", en: "Discussion on deepening community solidarity in Efrat during wartime." },
      meetings: ["dec3"],
      speakers: ["dovi-shefler", "hanani-feigin", "talia-marcus"],
      detail: {
        he: "בישיבת דצמבר 2024 התקיים דיון על חיזוק הסולידריות החברתית בקהילה, בפרט בתקופת מלחמת חרבות ברזל.",
        en: "The December 2024 meeting included a discussion on strengthening social solidarity in the community, particularly in the context of the Iron Swords war."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את הדיון בסולידריות קהילתית.", en: "Led the discussion on community solidarity." } },
        { speaker_id: "hanani-feigin",
          position: { he: "השתתף בדיון על חיזוק הקהילה.", en: "Participated in the community strengthening discussion." } },
        { speaker_id: "talia-marcus",
          position: { he: "השתתפה בדיון על סולידריות חברתית.", en: "Participated in the social solidarity discussion." } }
      ]
    },
    {
      id: "education-director-extension",
      priority: 1,
      he: "הארכת כהונת מנהל חינוך",
      en: "Extension of education director term",
      summary: { he: "הצעה לאישור הארכת כהונת מנהל החינוך, שעלתה בישיבת ינואר 2025.", en: "Proposal to extend the education director's term, raised at the January 2025 meeting." },
      meetings: ["jan7"],
      speakers: ["dovi-shefler", "avital-cohen", "ariella-perry"],
      detail: {
        he: "בינואר 2025 הוצעה הארכת כהונת מנהל החינוך. ההצעה עלתה לדיון ואושרה.",
        en: "In January 2025, an extension of the education director's term was proposed. The proposal was discussed and approved."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג את ההצעה להארכת כהונת המנהל.", en: "Presented the proposal for the director's term extension." } },
        { speaker_id: "avital-cohen",
          position: { he: "השתתפה בדיון על מינויי חינוך.", en: "Participated in the education appointments discussion." } },
        { speaker_id: "ariella-perry",
          position: { he: "השתתפה בדיון על הארכת הכהונה.", en: "Participated in the term extension discussion." } }
      ]
    },
    {
      id: "education-youth",
      priority: 2,
      he: "חינוך ונוער",
      en: "Education & youth",
      summary: { he: "נושא חוזר בכל 14 הישיבות: מינויי מנהלי חינוך, סקר מועצת הנוער, תב\"ר לתנועת העזרא, מחלוקת הקייטנות, מכינת נטע שורק, וסקירת שנת הלימודים. אחד הנושאים הבולטים בסדר היום.", en: "A recurring thread across the meetings: education director appointments, a youth-council needs survey, Ezra Youth Movement funding, a contested summer-camp TaBaR, Netah Sorek pre-army academy, and the school-year opening review." },
      meetings: ["dec3", "jan7", "may6", "jun10", "jul22", "sep9", "feb3", "oct6", "sep1"],
      speakers: ["dovi-shefler", "avital-cohen", "ariella-perry", "dana-spiegel"],
      detail: {
        he: "חינוך ונוער צצו בחמישה הקשרים נפרדים לאורך השנה:<br><ul style='margin:8px 0 0 0;padding-right:18px;line-height:2;'><li><strong>סקירת מחלקת הנוער (דצמ׳ 2024)</strong> — סקירה כוללת של פעילות מחלקת הנוער ותכניות לשנת 2025.</li><li><strong>הארכת כהונת מנהל החינוך (ינו׳ 2025)</strong> — הארכת כהונתו של יוסי קרוטמר עד להתחלת כהונתו של מחליפו. אושר פה אחד.</li><li><strong>סקר מיפוי צרכי הנוער (מאי 2025)</strong> — אורי שיין, יו\"ר מועצת הנוער, הציג סקר מקיף על צרכי הנוער באפרת. נדונו המסקנות וההשלכות.</li><li><strong>תב\"ר תנועת העזרא בתמר ₪1,844,375 (יוני 2025)</strong> — מימון לתנועת הנוער הדתי-ציוני בשכונת תמר. אושר פה אחד.</li><li><strong>מכינת נטע שורק (יוני 2025)</strong> — המועצה אישרה פה אחד לפעול ב-3 מישורים מול המכינה הצבאית-קדם שמתכננת לפעול בתמר.</li><li><strong>מינוי אמיר בן גל ראש אגף חינוך (יולי 2025)</strong> — בן גל מונה רשמית להחליף את קרוטמר. אושר פה אחד.</li><li><strong>סקירת פתיחת שנת הלימודים (ספט׳ 2025)</strong> — אמיר בן גל סקר מספרי תלמידים, צוותי הוראה, ובניית כיתות חדשות.</li><li><strong>תב\"ר 928 — קייטנות קיץ (ספט׳ 2025)</strong> — אביטל כהן הצביעה נגד בטענה שרישום \"כל הקודם זוכה\" הוא \"זוועה\" ולא הוגן לילדים עם צרכים מיוחדים, חד-הוריות ומחוננים. עבר ברוב (אביטל נגד).</li><li><strong>תב\"ר 935 — הצטיידות חינוך מיוחד ומתי\"א (פבר׳ 2026)</strong> — ציוד למסגרות חינוך מיוחד. אושר פה אחד.</li><li><strong>פתיחת שנת הלימודים (ספט׳ 2026)</strong>: אמיר בן גל הציג ירידה במספר התלמידים ביסודי ועלייה בעל-יסודי, תוכנית להטמעת בינה מלאכותית, מרכז חדשנות רשותי ואמנה להגבלת טלפונים בבתי הספר היסודיים. עיקר הוויכוח היה על הניקיון בבתי הספר.</li></ul>",
        en: "Education and youth appeared in five separate threads across the year:<br><ul style='margin:8px 0 0 0;padding-left:18px;line-height:2;'><li><strong>Youth department review (Dec 2024)</strong>: Comprehensive overview of youth department activities and plans for 2025.</li><li><strong>Education director extension (Jan 2025)</strong>: Yossi Krotmer's tenure extended pending his replacement. Approved unanimously.</li><li><strong>Youth-council needs survey (May 2025)</strong>: Ori Shein, Youth Council chair, presented a survey mapping youth needs across Efrat. Conclusions and implications were discussed.</li><li><strong>TaBaR Ezra Youth Movement, Tamar ₪1,844,375 (Jun 2025)</strong>: Funding for the religious-Zionist youth movement in the Tamar neighborhood. Approved unanimously.</li><li><strong>Netah Sorek pre-army academy (Jun 2025)</strong>: Council unanimously approved acting on 3 fronts regarding the pre-army academy planning to operate in Tamar.</li><li><strong>Amir Ben Gal appointed Education Dept head (Jul 2025)</strong>: Ben Gal formally replacing Krotmer. Approved unanimously.</li><li><strong>School-year opening review (Sep 2025)</strong>: Ben Gal briefed the council on student numbers, teaching staff, and new classroom construction.</li><li><strong>TaBaR 928: Summer camp funding (Sep 2025)</strong>: Avital Cohen voted against, arguing first-come-first-served registration is \"horrible\" and unfair to special-needs children, single-parent families, and gifted children. Passed by majority (Avital against).</li><li><strong>TaBaR 935: Special-education &amp; resource-centre equipment (Feb 2026)</strong>: Equipment for special-education frameworks. Approved unanimously.</li><li><strong>School-year opening (Sep 2026)</strong>: Amir Ben Gal reported falling primary enrolment and growing secondary numbers, an AI programme, a municipal innovation centre and a charter restricting phones in primary schools. Most of the debate was about cleaning in the schools.</li></ul>"
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את כל מינויי החינוך ואת אישורי התב\"רים הקשורים לנוער.", en: "Led all education appointments and youth-related TaBaR approvals." } },
        { speaker_id: "avital-cohen",
          position: { he: "הצביעה נגד תב\"ר הקייטנות: \"זוועה\" — שיטת הרישום \"כל הקודם זוכה\" מפלה ילדים עם צרכים מיוחדים, חד-הוריות ומחוננים.", en: "Voted against the summer-camp TaBaR: called first-come-first-served registration \"horrible\" and discriminatory against special-needs, single-parent, and gifted families." } },
        { speaker_id: "ariella-perry",
          position: { he: "השתתפה בדיון על מינוי ראש אגף החינוך.", en: "Participated in the education department head appointment discussion." } },
        { speaker_id: "dana-spiegel",
          position: { he: "שאלה שאלות הבהרה על תב\"ר הציוד לחינוך המיוחד.", en: "Asked clarifying questions on the special-education equipment TaBaR." } }
      ]
    },
    {
      id: "mall-parking-arnona",
      priority: 2,
      he: "ארנונת חניון הקניון (בזית)",
      en: "Mall-parking property tax (Bazit)",
      summary: { he: "ביוני 2024 אישרה המועצה תעריף ארנונה מוזל לחניון המקורה בקניון אפרת סנטר (בזית) כדי להקל על בעלי העסקים. עודד רביבי הצביע נגד ואבי חדידה נמנע — וחזר לנושא פעמיים (אוקטובר ונובמבר 2024) בטענה שההנחה צריכה להגיע גם לתושבים ולא רק לעסקים.", en: "In June 2024 the council approved a reduced property-tax tariff for the covered parking lot at the Efrat Center (Bazit) mall to ease costs for shop owners. Oded Ravivi voted against and Avi Hadida abstained, and Hadida brought it back twice (October and November 2024), arguing the discount should also reach residents, not only businesses." },
      meetings: ["jun30", "oct8", "nov5", "sep3"],
      speakers: ["dovi-shefler", "avi-hadida", "oded-ravivi", "shlomo-bentzvi", "hanani-feigin"],
      detail: {
        he: "בישיבה שלא מן המניין ב-30 ביוני 2024 הביא ראש המועצה דובי שפלר צו ארנונה חדש: תעריף של 45 ש״ח למ״ר על חניונים מקורים שאינם למגורים, שמטרתו להוזיל את העלות לבעלי העסקים בקניון אפרת סנטר (בזית). ההצעה אושרה ברוב קולות (7 בעד), אך עודד רביבי הצביע נגד — ההצבעה היחידה נגד — ושאל מי בעצם משלם את הארנונה. אבי חדידה נמנע. הנושא חזר לשולחן פעמיים: באוקטובר ובנובמבר 2024 ביקש אבי חדידה לדון מחדש בהנחה, בטענה שהיא צריכה להיטיב גם עם התושבים ולא רק עם העסקים — וזו הסיבה שנמנע ביוני.",
        en: "At the extraordinary meeting of June 30, 2024, Mayor Dovi Shefler brought a new property-tax order: a NIS 45/sqm tariff on covered non-residential parking, meant to lower costs for shop owners at the Efrat Center (Bazit) mall. It passed by majority (7 in favor), but Oded Ravivi voted against, the lone 'no', and questioned who actually pays the tax. Avi Hadida abstained. The issue returned twice: in October and November 2024 Avi Hadida asked to re-open the discount, arguing it should benefit residents and not only businesses, the reason he had abstained in June."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הציג וקידם את התעריף המוזל כהקלה לבעלי העסקים בקניון.", en: "Presented and championed the reduced tariff as relief for the mall's shop owners." } },
        { speaker_id: "avi-hadida",
          position: { he: "נמנע ביוני וחזר לנושא באוקטובר ובנובמבר; טען שההנחה צריכה להגיע גם לתושבים, לא רק לעסקים.", en: "Abstained in June and re-raised it in October and November; argued the discount should reach residents too, not only businesses." },
          quote: { he: "אני לא נגד להוזיל לעסקים, אבל כדאי לעשות את זה גם לתושבים.", en: "I'm not against lowering it for businesses, but it should be done for residents too." } },
        { speaker_id: "oded-ravivi",
          position: { he: "ההצבעה היחידה נגד; הטיל ספק במנגנון ושאל מי משלם בפועל את הארנונה.", en: "The only 'no' vote; questioned the mechanism and asked who actually pays the tax." },
          quote: { he: "מי משלם את הארנונה?", en: "Who pays the property tax?" } }
      ]
    },
    {
      id: "post-election-2024",
      priority: 1,
      he: "צוהר 2024: מינויים, ארנונה ותקציב אחרי הבחירות",
      en: "Post-election 2024: appointments, property tax and budget",
      summary: { he: "מיד אחרי הבחירות התכנסה המועצה ב-25 ביוני 2024 לשלוש ישיבות מיוחדות ברצף — מינוי יו״רים ודירקטוריונים, מינוי צורי דותן לסגן, תוספת ארנונה חריגה ואישור תקציב 2024. בכולן נחשף קו שבר ברור: קואליציה של שישה (דובי שפלר, צורי דותן, חנני פייגין, אביטל כהן, אריאלה פרי וישי פליישר) מול גוש אופוזיציה (עודד רביבי, שלמה בן צבי, אבי חדידה ותמר עמר).", en: "Right after the elections, the council met on June 25, 2024 for three back-to-back special meetings: appointing committee and board chairs, naming Tzuri Dotan deputy mayor, levying an exceptional property-tax surcharge, and approving the 2024 budget. All revealed a clear fault line: a six-member coalition (Dovi Shefler, Tzuri Dotan, Hanani Feigin, Avital Cohen, Ariella Perry and Yishai Fleisher) against an opposition bloc (Oded Ravivi, Shlomo Ben Tzvi, Avi Hadida and Tamar Amar)." },
      meetings: ["jun25app", "jun25arn", "jun25bud"],
      speakers: ["dovi-shefler", "oded-ravivi", "shlomo-bentzvi", "avi-hadida", "tamar-amar", "tzuri-dotan"],
      detail: {
        he: "ב-25 ביוני 2024, זמן קצר אחרי הבחירות המקומיות, קיימה המועצה החדשה שלוש ישיבות שלא מן המניין באותו יום. בראשונה חולקו התפקידים: יו״רים לוועדות, דירקטוריונים לחכ״ל ולמתנ״ס, ומינוי צורי דותן לסגן וממלא מקום ראש המועצה — כולם עברו ברוב של שישה מול התנגדות של עודד רביבי, שלמה בן צבי ותמר עמר, שדרשו הצבעות נפרדות וטענו לחלוקת ג׳ובים. בשנייה אושרה תוספת ארנונה חריגה (6–3, נמנעת אחת) שנדרשה לסגירת פער מול התעריף הנורמטיבי של משרד הפנים — שלמה בן צבי, אבי חדידה ועודד רביבי התנגדו. בשלישית אושר תקציב 2024 (6–4) שלא ניתן היה לאשרו קודם בשל הבחירות; גוש האופוזיציה הצביע נגד, בטענה שאינו שותף ושאין די שקיפות, אך חלקו הדגיש שהתנגדות לתקציב אינה דבר שצריך להתנצל עליו.",
        en: "On June 25, 2024, shortly after the municipal elections, the new council held three extraordinary meetings on the same day. The first carved up the roles: committee chairs, boards for the economic company and community center, and Tzuri Dotan as deputy/acting mayor, all passing by a six-vote majority over objections from Oded Ravivi, Shlomo Ben Tzvi and Tamar Amar, who demanded separate votes and alleged a carve-up of positions. The second levied an exceptional property-tax surcharge (6–3, one abstention) needed to close a gap against the Interior Ministry's normative tariff; Shlomo Ben Tzvi, Avi Hadida and Oded Ravivi opposed. The third approved the 2024 budget (6–4), which could not be passed earlier because of the elections; the opposition bloc voted no, saying they were not partners and that transparency was lacking, though some stressed that opposing a budget is nothing to apologize for."
      },
      speaker_positions: [
        { speaker_id: "dovi-shefler",
          position: { he: "הוביל את שלוש ההצבעות והעמיד את הרוב הקואליציוני; הציג את תוספת הארנונה כהכרח מול משרד הפנים ואת התקציב כחיוני אף שלא אושר בזמן בשל הבחירות.", en: "Led all three votes and marshalled the coalition majority; framed the tax surcharge as a necessity vis-à-vis the Interior Ministry and the budget as essential despite its delay caused by the elections." } },
        { speaker_id: "oded-ravivi",
          position: { he: "התנגד בעקביות — דרש הצבעות נפרדות על כל ועדה והצביע נגד המינויים, תוספת הארנונה והתקציב.", en: "Opposed consistently; demanded separate votes per committee and voted against the appointments, the tax surcharge and the budget." } },
        { speaker_id: "shlomo-bentzvi",
          position: { he: "מקול האופוזיציה הבולטים; הצביע נגד המינויים, נגד תוספת הארנונה ונגד התקציב.", en: "Among the most vocal opposition voices; voted against the appointments, the tax surcharge and the budget." } },
        { speaker_id: "avi-hadida",
          position: { he: "הצביע נגד תוספת הארנונה ונגד תקציב 2024, בטענה שאין שיתוף ושקיפות מספקת.", en: "Voted against the tax surcharge and the 2024 budget, arguing there was insufficient inclusion and transparency." } },
        { speaker_id: "tamar-amar",
          position: { he: "נמנעה במינויים והצביעה נגד התקציב; אמרה שבתקציב שהיא מאשרת לא ברור לאן הכסף הולך.", en: "Abstained on the appointments and voted against the budget; said that in the budget she was asked to approve it was unclear where the money goes." } }
      ]
    },
    {
      id: "cleanliness",
      priority: 3,
      he: "ניקיון, גינון ושפ\"ע",
      en: "Cleanliness, landscaping and sanitation",
      summary: { he: "ניקיון הוא מהנושאים שחוזרים הכי הרבה לשולחן המועצה — מניקיון בתי הספר, דרך גינון ופארקים וכלבים משוטטים, ועד מחזור. באוקטובר 2026 הגיעו ארבע תושבות למליאה כדי לדבר על הניקיון בעשה חיל, וחודש לאחר מכן נמנתה חריגה בהוצאות הניקיון כאחת מסיבות הגירעון של ₪1.29 מיליון במחצית הראשונה של 2026.", en: "Cleanliness is one of the subjects that returns most often to the council table, from school cleaning, through landscaping, parks and stray dogs, to recycling. In October 2026 four residents came to the plenum to speak about cleaning at the Ose Chayil school, and a month later an overrun on cleaning costs was named as one of the causes of the ₪1.29M deficit in the first half of 2026." },
      meetings: ["oct8", "nov5", "jan6", "mar4", "oct6", "nov3", "sep1"],
      speakers: ["avital-cohen", "talia-marcus", "dovi-shefler", "dana-spiegel", "menachem-spitz"],
      detail: { he: "הנושא נוגע בשלושה מעגלים שונים. <strong>בתי הספר:</strong> באוקטובר 2026 הוזמנו ארבע תושבות להציג את מצב הניקיון בעשה חיל: מנקה אחת בלבד לארבע שעות בבוקר על פני שטח גדול, שירותים שאינם נקיים, ובית ספר שנמצא לעיתים בבוקר פתוח ומואר. הגזבר הסביר שמשרד החינוך מתקצב ניקיון לפי מספר תלמידים וכיתות תקן ולא לפי שטח, ולכן המועצה מממנת שם יותר מפי שניים מהתקן. <strong>המרחב הציבורי:</strong> באוקטובר 2024 ביקשה טליה מרכוס דיון בניקיון הפארקים, בגינון ובכלבים המשוטטים, ובנובמבר 2024 הציג אורי צדוק את אגף שפ\"ע ואת תקציבו. <strong>העלות:</strong> במרץ 2025 אושר תב\"ר מרכז מחזור (₪240 אלף מהמשרד להגנת הסביבה ועוד ₪26 אלף מאצ׳ינג), ובנובמבר 2026 מנה הגזבר חריגה גדולה בהוצאות הניקיון — בשטחים הפתוחים ובמוסדות החינוך — כאחת הסיבות לגירעון החציוני. בספטמבר 2026 עלה שוב הניקיון בבתי הספר בדיון על פתיחת שנת הלימודים: ראש המועצה תיאר מחסור חמור במנקים מאז המלחמה, אריאלה פרי ואבי חדידה אמרו שהתשובות אינן מספקות, ופרי הציעה ועדת היגוי שתיערך לשנה הבאה כבר במאי.", en: "The subject touches three separate circles. <strong>Schools:</strong> in October 2026 four residents were invited to describe the state of cleaning at the Ose Chayil school: a single cleaner for four morning hours across a large campus, toilets that are not clean, and a building sometimes found open and lit in the morning. The treasurer explained that the Education Ministry funds cleaning by pupil and classroom count rather than by floor area, so the council funds more than double the standard there. <strong>The public realm:</strong> in October 2024 Talia Marcus asked for a discussion of park cleanliness, landscaping and stray dogs, and in November 2024 Uri Tzadok presented the sanitation department and its budget. <strong>The cost:</strong> in March 2025 a recycling-centre capital budget was approved (₪240K from the Environmental Protection Ministry plus ₪26K of matching), and in November 2026 the treasurer named a large overrun on cleaning, in open areas and in school buildings, as one of the causes of the half-year deficit. In September 2026 school cleaning came up again at the school-year opening: the mayor described a severe shortage of cleaners since the war, Ariella Perry and Avi Hadida said the answers were not good enough, and Perry proposed a steering committee to start preparing for next year in May." },
      speaker_positions: [
        {
          speaker_id: "avital-cohen",
          position: { he: "הובילה את הדיון מול התושבות וחידדה שהמועצה מספקת שעות ניקיון על חשבונה מעבר לתקן משרד החינוך.", en: "Led the exchange with the residents and pinned down that the council funds cleaning hours out of its own pocket beyond the Education Ministry standard." },
          quote: { he: "חריגה משמעותית שהמועצה מספקת יותר שעות על חשבונה.", en: "A significant excess: the council supplies more hours at its own expense." }
        },
        {
          speaker_id: "talia-marcus",
          position: { he: "ביקשה את הדיון על ניקיון הפארקים, הגינון והכלבים המשוטטים באוקטובר 2024.", en: "Requested the October 2024 discussion of park cleanliness, landscaping and stray dogs." }
        },
        {
          speaker_id: "dovi-shefler",
          position: { he: "הזמין את התושבות למליאה והבהיר שהקושי בניקיון אינו חדש ואינו פשוט מאז המלחמה.", en: "Invited the residents to the plenum and acknowledged the cleaning difficulty is neither new nor simple since the war." }
        }
      ]
    }
  ],

  // Notable on-record quotations (paraphrased translations from the Hebrew, kept short)
  key_moments: [
    {
      meeting: "sep30",
      topic: "budget-rounds",
      who: "avi-hadida",
      he: "אני מצביע נגד עדכון התקציב. הקיצוץ הזה לא נכון.",
      en: "I vote against the budget update. This cut is not the right move."
    },
    {
      meeting: "nov4",
      topic: "mordot-hazayit",
      who: "avi-hadida",
      he: "זו טעות גדולה מאוד — זה יכול להביא אותנו לחדלות פירעון.",
      en: "This would be a huge mistake, it could bring us to insolvency."
    },
    {
      meeting: "dec2",
      topic: "audit-disputes",
      who: "dovi-shefler",
      he: "ברוב קולות מליאת המועצה קיבלה את המלצות ועדת הביקורת, כולל ההמלצה שהוועדה הציעה נגד המבקר.",
      en: "By majority vote, the council adopted the audit committee's recommendations, including the recommendation the committee made against the auditor's position."
    },
    {
      meeting: "jan6",
      topic: "budget-rounds",
      who: "avi-hadida",
      he: "אם אתה רוצה את התמיכה שלי... אבל להזמין לפחות שאני אכנס לדבר הזה. ואם זו ההתייחסות לאופוזיציה, בסדר.",
      en: "If you want my support... at least invite me into the discussion. If this is the way the opposition is treated, fine."
    },
    {
      meeting: "feb3",
      topic: "ev-charging",
      who: "ariella-perry",
      he: "איך אתה מנגיש את ההחלטה הזאת עכשיו פה, לתושב הפשוט, דובר האנגלית?",
      en: "How do you make this decision accessible to the ordinary English-speaking resident?"
    }
  ]
};