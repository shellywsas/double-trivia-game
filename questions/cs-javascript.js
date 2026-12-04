export default [
  {
    question: 'מה מדפיס console.log(typeof null) ב-JavaScript?',
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correct: 2,
    explanation: 'באופן היסטורי עוד מהגרסה הראשונה של JS, typeof null מחזיר "object".'
  },
  {
    question: 'מה ההבדל המרכזי בין == ל-=== ב-JavaScript?',
    options: [
      'אין הבדל',
      '=== משווה ערך וגם טיפוס ללא המרה אוטומטית (Coercion)',
      '== משווה רק מחרוזות',
      '=== איטי יותר'
    ],
    correct: 1,
    explanation: 'האופרטור === (Strict equality) בודק שוויון בטיפוס ובערך יחד.'
  },
  {
    question: 'איזו מתודה של מערך יוצרת מערך חדש עם תוצאות הפעלת פונקציה על כל איבר?',
    options: ['forEach', 'map', 'filter', 'reduce'],
    correct: 1,
    explanation: 'Array.prototype.map מחזירה מערך חדש באותו אורך עם הערכים המומרים.'
  },
  {
    question: 'מה מאפיין משתנה שהוגדר עם const ב-JavaScript?',
    options: [
      'אי אפשר לשנות גם תכונות של אובייקט שבתוכו',
      'אי אפשר לבצע השמה מחדש (Reassign) למשתנה עצמו',
      'הוא נמחק בסוף הפונקציה',
      'הוא גלובלי תמיד'
    ],
    correct: 1,
    explanation: 'const מונע השמה מחדש של הקישור (binding), אך תכונות פנימיות של אובייקט/מערך עדיין ניתנות לשינוי.'
  },
  {
    question: 'מה מחזיר הביטוי [1, 2, 3].filter(x => x > 1)?',
    options: ['[1]', '[2, 3]', 'true', '[false, true, true]'],
    correct: 1,
    explanation: 'filter מחזירה מערך חדש המכיל רק את האיברים שעבורם התנאי מחזיר true.'
  },
  {
    question: 'איזה אובייקט משמש להמרת אובייקט JavaScript למחרוזת JSON?',
    options: ['JSON.parse()', 'JSON.stringify()', 'Object.toJSON()', 'String.fromJSON()'],
    correct: 1,
    explanation: 'JSON.stringify ממיר ערך JS למחרוזת JSON, ו-JSON.parse ממיר בחזרה.'
  },
  {
    question: 'מה הערך של NaN === NaN ב-JavaScript?',
    options: ['true', 'false', 'undefined', 'זורק TypeError'],
    correct: 1,
    explanation: 'לפי תקן IEEE 754, NaN אינו שווה לאף ערך כולל עצמו; לבדיקה משתמשים ב-Number.isNaN().'
  },
  {
    question: 'מהי מילת המפתח שממתינה לסיום Promise בתוך פונקציית async?',
    options: ['yield', 'wait', 'await', 'defer'],
    correct: 2,
    explanation: 'await משהה את ביצוע הפונקציה האסינכרונית עד שה-Promise מתיישב (settled).'
  },
  {
    question: 'מה מדפיס console.log(Boolean(""))?',
    options: ['true', 'false', 'null', 'שגיאה'],
    correct: 1,
    explanation: 'מחרוזת ריקה "" היא ערך Falsy ב-JavaScript.'
  },
  {
    question: 'איזה תחביר מאפשר לפרוש איברים של מערך לתוך מערך חדש?',
    options: ['Rest / Spread (...arr)', 'Pointer (*arr)', 'Slice (arr::)', 'Unpack (@arr)'],
    correct: 0,
    explanation: 'אופרטור ה-Spread (...) פורש איברים מתוך מערכים או אובייקטים.'
  },
  {
    question: 'מהו ה-Scope (תחום ההגדרה) של משתנה שהוגדר עם let?',
    options: ['Global Scope תמיד', 'Block Scope (תחום הבלוק {})', 'Function Scope בלבד', 'Module Scope בלבד'],
    correct: 1,
    explanation: 'let ו-const הם בעלי Block Scope, בניגוד ל-var שהוא Function Scope.'
  },
  {
    question: 'איזו מתודה עוצרת את פעולת ברירת המחדל של אירוע (כמו שליחת טופס)?',
    options: ['event.stop()', 'event.preventDefault()', 'event.cancel()', 'event.halt()'],
    correct: 1,
    explanation: 'event.preventDefault() מונעת את פעולת ברירת המחדל של הדפדפן עבור האירוע.'
  }
];
