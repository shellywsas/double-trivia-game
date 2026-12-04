export default [
  {
    question: 'מה מדפיס הקוד print(type([])) ב-Python?',
    options: ["<class 'tuple'>", "<class 'list'>", "<class 'dict'>", "<class 'set'>"],
    correct: 1,
    explanation: 'סוגריים מרובעים [] יוצרים רשימה (list).'
  },
  {
    question: 'איזה מבנה נתונים ב-Python הוא בלתי ניתן לשינוי (Immutable)?',
    options: ['list', 'dict', 'tuple', 'set'],
    correct: 2,
    explanation: 'tuple (טאפל) הוא אוסף סדור שאינו ניתן לשינוי לאחר יצירתו.'
  },
  {
    question: 'מה מחזיר הביטוי len("שלום") ב-Python?',
    options: ['3', '4', '5', '8'],
    correct: 1,
    explanation: 'המחרוזת "שלום" מכילה 4 תווים.'
  },
  {
    question: 'מה התוצאה של החילוק השלם 7 // 2 ב-Python 3?',
    options: ['3.5', '3', '4', '1'],
    correct: 1,
    explanation: 'האופרטור // מבצע חילוק שלם (Floor division), ולכן 7 // 2 שווה 3.'
  },
  {
    question: 'איזו מילה שמורה משמשת להגדרת פונקציה ב-Python?',
    options: ['function', 'func', 'def', 'fn'],
    correct: 2,
    explanation: 'ב-Python מגדירים פונקציה באמצעות def.'
  },
  {
    question: 'מה מדפיס הביטוי [x * 2 for x in range(3)]?',
    options: ['[2, 4, 6]', '[0, 2, 4]', '[0, 1, 2]', '[1, 2, 3]'],
    correct: 1,
    explanation: 'range(3) מייצר 0, 1, 2 והכפלה ב-2 נותנת [0, 2, 4].'
  },
  {
    question: 'כיצד מוסיפים איבר יחיד לסוף רשימה arr ב-Python?',
    options: ['arr.push(x)', 'arr.append(x)', 'arr.add(x)', 'arr.insertEnd(x)'],
    correct: 1,
    explanation: 'המתודה append מוסיפה איבר יחיד לסוף הרשימה.'
  },
  {
    question: 'מהי התוצאה של "ab" * 3 ב-Python?',
    options: ['שגיאה', '"ababab"', '"ab3"', '["ab", "ab", "ab"]'],
    correct: 1,
    explanation: 'הכפלת מחרוזת במספר שלם משכפלת את המחרוזת.'
  },
  {
    question: 'מה מחזירה הפעולה d.get("key", 0) על מילון (dict) אם "key" לא קיים במילון?',
    options: ['זורקת KeyError', 'מחזירה 0', 'מחזירה None תמיד', 'מוסיפה "key" למילון'],
    correct: 1,
    explanation: 'המתודה get מחזירה את ערך ברירת המחדל (הפרמטר השני) אם המפתח אינו קיים.'
  },
  {
    question: 'מהו הערך של a[-1] עבור רשימה a = [10, 20, 30, 40]?',
    options: ['10', '40', '30', 'שגיאה'],
    correct: 1,
    explanation: 'אינדקס 1− ב-Python פונה לאיבר האחרון ברשימה.'
  },
  {
    question: 'איזה ערך בוליאני מחזיר bool([]) ב-Python?',
    options: ['True', 'False', 'None', 'שגיאה'],
    correct: 1,
    explanation: 'אוספים ריקים ([], "", {}, set()) נחשבים Falsy ב-Python.'
  },
  {
    question: 'מה עושה הצהרת pass ב-Python?',
    options: ['יוצאת מהלולאה', 'לא עושה כלום (ממלאת מקום סינטקטית)', 'מחזירה None מפונקציה', 'מדלגת על איטרציה בלולאה'],
    correct: 1,
    explanation: 'pass היא פקודת ריק (no-op) המשמשת כשנדרש גוף בלוק חוקי מבחינה תחבירית.'
  }
];
