/* All text and sample messages. There is no back end, so this file is our data.
   Every message is made up. Links end in ".example", so they can never open a real site. */

// Interface text: [English, Urdu]
const TEXT = {
  play: ['Play', 'کھیلیں'], learn: ['Learn', 'سیکھیں'], progress: ['Progress', 'ترقی'], board: ['Leaderboard', 'درجہ بندی'], more: ['More', 'مزید'],
  headline: ['Spot the scam', 'دھوکہ پہچانیں'],
  intro: ['Practise telling scam messages from real ones. After every answer we explain why.', 'اصلی اور دھوکے والے پیغام میں فرق کرنا سیکھیں۔ ہر جواب کے بعد ہم وجہ بتاتے ہیں۔'],
  heroScam: ['You won Rs 25,000! Claim now.', 'آپ نے 25,000 روپے جیتے ہیں!'], heroReal: ['School is closed on Monday.', 'پیر کو اسکول بند ہے۔'],
  scam: ['Scam', 'دھوکہ'], real: ['Real', 'اصلی'],
  start: ['Start', 'شروع کریں'], or: ['or', 'یا'], guest: ['Continue as guest', 'مہمان کے طور پر جاری رکھیں'],
  account: ['Sign up or log in', 'اکاؤنٹ بنائیں یا لاگ ان کریں'], signup: ['Sign up', 'سائن اپ'], login: ['Log in', 'لاگ ان'],
  contact: ['Email or phone number', 'ای میل یا فون نمبر'], example: ['e.g. 03001234567', 'مثلاً 03001234567'],
  later: ['You can change this later in More.', 'آپ اسے بعد میں "مزید" میں بدل سکتے ہیں۔'],
  contactError: ['Enter a valid email, or an 11-digit mobile number like 03001234567.', 'درست ای میل یا 11 ہندسوں والا موبائل نمبر لکھیں، جیسے 03001234567۔'],
  continue: ['Continue', 'جاری رکھیں'], wait: ['Please wait…', 'انتظار کریں…'],
  choose: ['Choose a level', 'درجہ منتخب کریں'], done: ['{0} of 4 levels done', '4 میں سے {0} درجے مکمل'],
  unlockHint: ['Finish a level to unlock the next one.', 'اگلا درجہ کھولنے کے لیے پہلا مکمل کریں۔'],
  locked: ['Locked', 'بند'], open: ['Open', 'کھلا'], finished: ['Done', 'مکمل'],
  lockedToast: ['Finish Level {0} to unlock Level {1}.', 'درجہ {1} کھولنے کے لیے درجہ {0} مکمل کریں۔'],
  level: ['Level {0}', 'درجہ {0}'], messages: ['{0} · 5 messages', '{0} · 5 پیغامات'],
  check: ['Check before you tap', 'دبانے سے پہلے دیکھیں'],
  rules: ['You will see one message at a time. Decide if it is a scam or real, then read why.', 'ایک وقت میں ایک پیغام آئے گا۔ فیصلہ کریں کہ دھوکہ ہے یا اصلی، پھر وجہ پڑھیں۔'],
  howto: ['How to play', 'کیسے کھیلیں'], startRound: ['Start round', 'کھیل شروع کریں'],
  count: ['Message {0} of 5', 'پیغام {0} از 5'], swipeLeft: ['← Swipe left: Scam', '← بائیں: دھوکہ'], swipeRight: ['Swipe right: Real →', 'دائیں: اصلی →'],
  tapHint: ['Tap a button or swipe the message.', 'بٹن دبائیں یا پیغام کو سوائپ کریں۔'], loadingMsg: ['Loading message…', 'پیغام آ رہا ہے…'],
  noMsgTitle: ['No new messages in this level', 'اس درجے میں کوئی نیا پیغام نہیں'], noMsgBody: ['You have seen every message here.', 'آپ سارے پیغام دیکھ چکے ہیں۔'],
  backMap: ['Back to map', 'نقشے پر واپس'], retryLevel: ['Retry level', 'درجہ دوبارہ کھیلیں'],
  msgErrTitle: ['Couldn’t load the message', 'پیغام نہیں آ سکا'], connBody: ['Check your connection and try again.', 'اپنا انٹرنیٹ دیکھیں اور دوبارہ کوشش کریں۔'],
  tryAgain: ['Try again', 'دوبارہ کوشش کریں'],
  leaveTitle: ['Leave this round?', 'کھیل چھوڑ دیں؟'], leaveBody: ['Your answers in this round will not be saved.', 'اس کھیل کے جواب محفوظ نہیں ہوں گے۔'],
  keep: ['Keep playing', 'کھیلتے رہیں'], leave: ['Leave round', 'کھیل چھوڑیں'],
  correct: ['Correct', 'درست جواب'], points: ['+10 points · Streak {0}', '+10 پوائنٹ · سلسلہ {0}'], notQuite: ['Not quite', 'درست نہیں'],
  wasScam: ['This message was a scam. Streak is back to 0.', 'یہ پیغام دھوکہ تھا۔ سلسلہ دوبارہ 0۔'], wasReal: ['This message was real. Streak is back to 0.', 'یہ پیغام اصلی تھا۔ سلسلہ دوبارہ 0۔'],
  whyScam: ['Why this is a scam', 'یہ دھوکہ کیوں ہے'], whySafe: ['Why this message is safe', 'یہ پیغام محفوظ کیوں ہے'],
  bookmark: ['Bookmark', 'محفوظ کریں'], bookmarked: ['Bookmarked (tap to remove)', 'محفوظ ہے (ہٹانے کے لیے دبائیں)'], savedToast: ['Saved to your bookmarks.', 'محفوظ کر لیا گیا۔'], removedToast: ['Removed from your bookmarks.', 'محفوظ فہرست سے ہٹا دیا گیا۔'],
  next: ['Next message', 'اگلا پیغام'], summaryBtn: ['See my score', 'میرا اسکور دیکھیں'], backSaved: ['Back to saved', 'محفوظ فہرست پر واپس'],
  complete: ['Round complete', 'کھیل مکمل'], score: ['Score', 'اسکور'], streak: ['Streak', 'سلسلہ'], accuracy: ['Accuracy', 'درستگی'],
  spotted: ['You spotted {0} of 5 messages.', 'آپ نے 5 میں سے {0} پیغام پہچانے۔'],
  unlocked: ['Well done. Level {0}: {1} is now open.', 'شاباش۔ درجہ {0}: {1} اب کھلا ہے۔'], needMore: ['Get 3 of 5 right to open Level {0}.', 'درجہ {0} کھولنے کے لیے 5 میں سے 3 درست کریں۔'],
  allDone: ['Well done. You have finished all the levels.', 'شاباش۔ آپ نے سارے درجے مکمل کر لیے۔'],
  guestNote: ['You are playing as a guest. Sign up to keep your score.', 'آپ مہمان ہیں۔ اسکور محفوظ رکھنے کے لیے سائن اپ کریں۔'],
  saved: ['Saved explanations', 'محفوظ وضاحتیں'], savedHint: ['Tap a saved explanation to open it.', 'کھولنے کے لیے کسی وضاحت کو دبائیں۔'],
  noSavedTitle: ['No saved explanations yet', 'ابھی کچھ محفوظ نہیں'], noSavedBody: ['Tap Bookmark on an explanation to save it here.', 'یہاں رکھنے کے لیے وضاحت پر "محفوظ کریں" دبائیں۔'],
  playRound: ['Play a round', 'کھیل کھیلیں'], loadingSaved: ['Loading your explanations…', 'وضاحتیں آ رہی ہیں…'], savedErr: ['Couldn’t load your bookmarks', 'محفوظ فہرست نہیں آ سکی'],
  safe: ['Safe', 'محفوظ'], weekly: ['Weekly', 'ہفتہ وار'], alltime: ['All-time', 'ہر وقت'], you: ['You', 'آپ'], pts: ['{0} pts', '{0} پوائنٹ'],
  noScoresTitle: ['No scores this week yet', 'اس ہفتے ابھی کوئی اسکور نہیں'], noScoresBody: ['Be the first on the board.', 'سب سے پہلے آئیں۔'],
  loadingBoard: ['Loading the leaderboard…', 'درجہ بندی آ رہی ہے…'], boardErr: ['Couldn’t load the leaderboard', 'درجہ بندی نہیں آ سکی'],
  language: ['Language', 'زبان'], save: ['Save', 'محفوظ کریں'], langSaved: ['Language saved.', 'زبان محفوظ ہو گئی۔'], privacy: ['Notifications and privacy', 'اطلاعات اور رازداری'],
  step1: ['1. Read the message', '1. پیغام پڑھیں'], step1b: ['Look at who sent it and what it asks.', 'دیکھیں کس نے بھیجا اور کیا مانگا ہے۔'],
  step2: ['2. Tap Scam or Real', '2. دھوکہ یا اصلی دبائیں'], step2b: ['You can also swipe the message.', 'آپ سوائپ بھی کر سکتے ہیں۔'],
  step3: ['3. Learn why', '3. وجہ سیکھیں'], step3b: ['We point out the clues after every answer.', 'ہر جواب کے بعد ہم نشانیاں دکھاتے ہیں۔'], gotIt: ['Got it', 'سمجھ گیا'],
  myPoints: ['My points', 'میرے پوائنٹ'], byType: ['Accuracy by scam type', 'دھوکے کی قسم کے حساب سے درستگی'], notPlayed: ['Not played', 'نہیں کھیلا'],
  noProgTitle: ['No progress yet', 'ابھی کوئی ترقی نہیں'], noProgBody: ['Play one round to see your points, streak and accuracy.', 'پوائنٹ، سلسلہ اور درستگی دیکھنے کے لیے ایک کھیل کھیلیں۔'],
  reminders: ['Practice reminders', 'مشق کی یاد دہانی'], remindersB: ['A short reminder to play.', 'کھیلنے کی مختصر یاد دہانی۔'],
  hide: ['Hide my name', 'میرا نام چھپائیں'], hideB: ['Do not show me on the leaderboard.', 'مجھے درجہ بندی میں نہ دکھائیں۔'],
  on: ['On', 'آن'], off: ['Off', 'آف'], settingsSaved: ['Settings saved.', 'ترتیبات محفوظ ہو گئیں۔'],
  offTitle: ['No internet', 'انٹرنیٹ نہیں'], offBody: ['Check your Wi-Fi or mobile data, then try again.', 'وائی فائی یا موبائل ڈیٹا دیکھیں، پھر دوبارہ کوشش کریں۔'],
  serverTitle: ['Something went wrong on our side', 'ہماری طرف سے کوئی خرابی ہوئی'], serverBody: ['Your saved progress is safe. Please try again in a minute.', 'آپ کی ترقی محفوظ ہے۔ ایک منٹ بعد دوبارہ کوشش کریں۔'], goHome: ['Go to Home', 'ہوم پر جائیں'],
  sessionTitle: ['Please log in again', 'دوبارہ لاگ ان کریں'], sessionBody: ['You were signed out to keep your account safe.', 'آپ کے اکاؤنٹ کی حفاظت کے لیے آپ کو سائن آؤٹ کیا گیا۔'],
  notifTitle: ['Notifications are off', 'اطلاعات بند ہیں'], notifBody: ['You can still play. To get reminders, allow notifications in your browser settings.', 'آپ کھیل سکتے ہیں۔ یاد دہانی کے لیے براؤزر میں اطلاعات کی اجازت دیں۔'],
  ok: ['OK', 'ٹھیک ہے'], notNow: ['Not now', 'ابھی نہیں']
};

const LEVELS = [
  ['Basic phishing', 'عام فشنگ'], ['Fake job offers', 'جعلی نوکریاں'],
  ['Deepfake voice scams', 'نقلی آواز کے دھوکے'], ['Fake bank alerts', 'جعلی بینک پیغام']
];

// Short builder so each message fits on a few lines. Each text is [English, Urdu].
// clues: pairs of [clue line shown in the message, short reason title, reason detail]
function msg(level, scam, title, sender, time, body, clues) {
  return { level, scam, title, sender, time, body, clues };
}
const unknown = ['Unknown number', 'نامعلوم نمبر'];
const pressure = [['Pressure to act now', 'فوراً کرنے کا دباؤ'], ['It rushes you so you do not check.', 'جلدی کرواتا ہے تاکہ آپ تصدیق نہ کریں۔']];
const link = [['Strange link', 'عجیب لنک'], ['Not an official site. Do not tap it.', 'یہ سرکاری سائٹ نہیں۔ اسے نہ دبائیں۔']];
const money = [['Asks for money', 'پیسے مانگتا ہے'], ['Real offers do not ask you to pay first.', 'اصلی پیشکش پہلے پیسے نہیں مانگتی۔']];
const code = [['Asks for a secret code', 'خفیہ کوڈ مانگتا ہے'], ['No bank or company should ask for your OTP or PIN.', 'کوئی بینک یا کمپنی آپ کا OTP یا PIN نہیں مانگتی۔']];
const secret = [['Asks you to keep it secret', 'راز رکھنے کو کہتا ہے'], ['This stops you from checking with family.', 'تاکہ آپ گھر والوں سے نہ پوچھیں۔']];
const known = [['Known sender', 'جانا پہچانا نمبر'], ['The number is saved in your contacts.', 'یہ نمبر آپ کے فون میں محفوظ ہے۔']];
const calm = [['No link and no pressure', 'کوئی لنک یا دباؤ نہیں'], ['It only gives information.', 'اس میں صرف اطلاع ہے۔']];
const noSecret = [['Asks for nothing private', 'کوئی ذاتی چیز نہیں مانگتا'], ['No money, code or password is requested.', 'پیسے، کوڈ یا پاس ورڈ نہیں مانگا گیا۔']];
const clue = (en, ur, reason) => ({ line: [en, ur], title: reason[0], detail: reason[1] });

const MESSAGES = [
  // Level 1: basic phishing
  msg(1, true, ['Prize you did not enter', 'انعام جس میں آپ شامل نہیں تھے'], unknown, '10:42', ['You have won Rs 25,000 in a lucky draw!', 'آپ نے قرعہ اندازی میں 25,000 روپے جیتے ہیں!'],
    [clue('Claim in 2 hours or lose it.', '2 گھنٹے میں حاصل کریں ورنہ ختم۔', pressure), clue('prize-claim.example', 'prize-claim.example', link)]),
  msg(1, false, ['Message from your school', 'اسکول کا پیغام'], ['City School (saved)', 'سٹی اسکول (محفوظ)'], '9:15', ['', ''],
    [clue('Dear parents, school will be closed on Monday.', 'محترم والدین، پیر کو اسکول بند ہوگا۔', known), clue('Classes start again on Tuesday at 8:00 am.', 'کلاسیں منگل کو 8 بجے ہوں گی۔', calm)]),
  msg(1, true, ['Parcel held for a fee', 'فیس کے لیے رکا ہوا پارسل'], unknown, '11:03', ['Your parcel could not be delivered.', 'آپ کا پارسل نہیں پہنچ سکا۔'],
    [clue('Pay Rs 150 today or it will be returned.', 'آج 150 روپے دیں ورنہ واپس ہو جائے گا۔', money), clue('parcel-pay.example', 'parcel-pay.example', link)]),
  msg(1, false, ['Note from a friend', 'دوست کا پیغام'], ['Sara (saved)', 'سارہ (محفوظ)'], '1:20', ['', ''],
    [clue('I will bring your notes to class tomorrow.', 'میں کل آپ کے نوٹس کلاس میں لاؤں گی۔', known), clue('See you at 9.', '9 بجے ملتے ہیں۔', noSecret)]),
  msg(1, true, ['Account will be closed', 'اکاؤنٹ بند ہونے کی دھمکی'], unknown, '4:47', ['Your account will be closed.', 'آپ کا اکاؤنٹ بند ہو جائے گا۔'],
    [clue('Send us the code we texted you within 10 minutes.', '10 منٹ میں بھیجا گیا کوڈ ہمیں بتائیں۔', code), clue('verify-now.example', 'verify-now.example', link)]),
  // Level 2: fake job offers
  msg(2, true, ['Job offer from a stranger', 'اجنبی کی طرف سے نوکری'], unknown, '12:10', ['Work from home and earn Rs 5,000 a day. No interview.', 'گھر بیٹھے روزانہ 5,000 روپے کمائیں۔ کوئی انٹرویو نہیں۔'],
    [clue('Pay Rs 1,000 registration fee to start.', 'شروع کرنے کے لیے 1,000 روپے فیس دیں۔', money), clue('Only 5 seats left today!', 'آج صرف 5 سیٹیں باقی!', pressure)]),
  msg(2, false, ['Interview time', 'انٹرویو کا وقت'], ['Library HR (saved)', 'لائبریری دفتر (محفوظ)'], '10:00', ['', ''],
    [clue('Your interview is on Friday at 11 am at the main library.', 'آپ کا انٹرویو جمعہ کو 11 بجے مرکزی لائبریری میں ہے۔', known), clue('Please bring your CV.', 'اپنا سی وی ساتھ لائیں۔', noSecret)]),
  msg(2, true, ['Paid likes job', 'لائک کرنے کی نوکری'], unknown, '3:31', ['Get paid to like videos.', 'ویڈیو لائک کریں اور پیسے پائیں۔'],
    [clue('Deposit Rs 2,000 to unlock bigger tasks.', 'بڑے کام کے لیے 2,000 روپے جمع کریں۔', money), clue('tasks-earn.example', 'tasks-earn.example', link)]),
  msg(2, false, ['Shift update', 'ڈیوٹی کی اطلاع'], ['Manager (saved)', 'منیجر (محفوظ)'], '6:05', ['', ''],
    [clue('Your shift tomorrow starts at 2 pm, not 1 pm.', 'کل آپ کی ڈیوٹی 1 کے بجائے 2 بجے شروع ہوگی۔', known), clue('Thank you.', 'شکریہ۔', calm)]),
  msg(2, true, ['Abroad visa job', 'بیرون ملک ویزا نوکری'], unknown, '8:12', ['You are selected for a job abroad.', 'آپ بیرون ملک نوکری کے لیے منتخب ہوئے ہیں۔'],
    [clue('Send visa fee today to keep your place.', 'جگہ پکی رکھنے کے لیے آج ویزا فیس بھیجیں۔', money), clue('Do not tell anyone until you fly.', 'جانے تک کسی کو نہ بتائیں۔', secret)]),
  // Level 3: deepfake voice scams (shown as voice-note transcripts)
  msg(3, true, ['Cloned voice of a relative', 'رشتہ دار کی نقلی آواز'], unknown, '11:55', ['Voice note: “Ammi, it is me. I am in trouble.”', 'وائس نوٹ: "امی، میں ہوں۔ میں مشکل میں ہوں۔"'],
    [clue('“Send money to this number right now.”', '"ابھی اس نمبر پر پیسے بھیجیں۔"', pressure), clue('“Do not call Abbu.”', '"ابو کو فون نہ کریں۔"', secret)]),
  msg(3, false, ['Voice note from family', 'گھر والوں کا وائس نوٹ'], ['Abbu (saved)', 'ابو (محفوظ)'], '5:40', ['', ''],
    [clue('Voice note: “I will be home by seven.”', 'وائس نوٹ: "میں سات بجے گھر آ جاؤں گا۔"', known), clue('“Please start dinner without me.”', '"کھانا شروع کر لینا۔"', calm)]),
  msg(3, true, ['Voice of a “boss”', '"باس" کی آواز'], unknown, '2:18', ['Voice note: “This is your manager on a new number.”', 'وائس نوٹ: "میں آپ کا منیجر ہوں، نیا نمبر ہے۔"'],
    [clue('“Buy gift cards and send me the codes.”', '"گفٹ کارڈ خرید کر کوڈ بھیجیں۔"', money), clue('“I need them in 15 minutes.”', '"مجھے 15 منٹ میں چاہئیں۔"', pressure)]),
  msg(3, false, ['Voice note from a teacher', 'استاد کا وائس نوٹ'], ['Sir Ali (saved)', 'سر علی (محفوظ)'], '8:00', ['', ''],
    [clue('Voice note: “Class is in Room 4 today.”', 'وائس نوٹ: "آج کلاس کمرہ 4 میں ہے۔"', known), clue('“Bring your lab books.”', '"لیب کی کاپیاں لائیں۔"', noSecret)]),
  msg(3, true, ['Fake emergency call', 'جعلی ہنگامی پیغام'], unknown, '1:05', ['Voice note: “Your brother had an accident.”', 'وائس نوٹ: "آپ کے بھائی کا حادثہ ہوا ہے۔"'],
    [clue('“Pay the hospital to this wallet now.”', '"اسپتال کے پیسے ابھی اس والٹ میں بھیجیں۔"', money), clue('“There is no time to call anyone.”', '"کسی کو فون کرنے کا وقت نہیں۔"', pressure)]),
  // Level 4: fake bank alerts
  msg(4, true, ['Fake bank alert', 'جعلی بینک پیغام'], unknown, '9:48', ['Bank alert: your card has been blocked.', 'بینک الرٹ: آپ کا کارڈ بند کر دیا گیا ہے۔'],
    [clue('Reply with your PIN to unblock it.', 'کھلوانے کے لیے اپنا PIN بھیجیں۔', code), clue('card-unblock.example', 'card-unblock.example', link)]),
  msg(4, false, ['Real payment notice', 'اصلی ادائیگی کی اطلاع'], ['My Bank (saved)', 'میرا بینک (محفوظ)'], '12:30', ['', ''],
    [clue('Rs 500 was paid at City Books.', 'سٹی بکس پر 500 روپے ادا ہوئے۔', known), clue('We will never ask for your PIN.', 'ہم کبھی آپ کا PIN نہیں مانگتے۔', noSecret)]),
  msg(4, true, ['“Wrong transfer” trick', '"غلطی سے رقم" والا دھوکہ'], unknown, '3:02', ['Rs 10,000 was sent to you by mistake.', 'غلطی سے آپ کو 10,000 روپے بھیجے گئے۔'],
    [clue('Send it back to this number now.', 'ابھی اس نمبر پر واپس بھیجیں۔', pressure), clue('Share the code you just received.', 'ابھی آنے والا کوڈ بتائیں۔', code)]),
  msg(4, false, ['Statement is ready', 'اسٹیٹمنٹ تیار ہے'], ['My Bank (saved)', 'میرا بینک (محفوظ)'], '7:00', ['', ''],
    [clue('Your monthly statement is ready.', 'آپ کی ماہانہ اسٹیٹمنٹ تیار ہے۔', known), clue('Open your banking app to see it.', 'دیکھنے کے لیے اپنی بینک ایپ کھولیں۔', calm)]),
  msg(4, true, ['Reward points expiring', 'ختم ہوتے انعامی پوائنٹ'], unknown, '6:26', ['Your bank reward points end tonight.', 'آپ کے بینک پوائنٹ آج رات ختم ہو جائیں گے۔'],
    [clue('Enter your card number to collect cash.', 'رقم لینے کے لیے کارڈ نمبر لکھیں۔', code), clue('points-cash.example', 'points-cash.example', link)])
];
MESSAGES.forEach((m, i) => { m.id = i; });

// Made-up players. There is no server, so the leaderboard is sample data.
const PLAYERS = {
  weekly: [['Ayesha', 320], ['Bilal', 290], ['Sana', 260], ['Usman', 210], ['Hira', 190]],
  alltime: [['Bilal', 2150], ['Ayesha', 1980], ['Hira', 1720], ['Usman', 1540], ['Sana', 1390]]
};
