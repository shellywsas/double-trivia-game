export default [
  {
    question: 'איזו מילה שמורה ב-C# משמשת כדי שמתודה במחלקת בסיס תוכל להידרס (override) במחלקה יורשת?',
    options: ['abstract בלבד', 'virtual', 'static', 'sealed'],
    correct: 1,
    explanation: 'מתודה המסומנת ב-virtual (או abstract) ניתנת לדריסה באמצעות override במחלקת הבן.'
  },
  {
    question: 'מהי המילה השמורה ב-C# למניעת ירושה ממחלקה (המקבילה ל-final ב-Java)?',
    options: ['final', 'sealed', 'const', 'locked'],
    correct: 1,
    explanation: 'ב-C# המילה sealed מונעת ממחלקות אחרות לרשת ממנה.'
  },
  {
    question: 'איזו ספרייה/יכולת מובנית ב-C# מאפשרת לבצע שאילתות על אוספים בצורה דקלרטיבית (כמו Where, Select)?',
    options: ['LINQ', 'JDBC', 'Swing', 'NumPy'],
    correct: 0,
    explanation: 'LINQ (Language Integrated Query) מאפשרת שאילתות אחידות על אוספים, מסדי נתונים ועוד.'
  },
  {
    question: 'מה ההבדל העיקרי בין class ל-struct ב-C#?',
    options: [
      'אין שום הבדל',
      'class הוא Reference Type ואילו struct הוא Value Type',
      'struct תומך בירושה ממחלקות אחרות',
      'class לא יכול להכיל מתודות'
    ],
    correct: 1,
    explanation: 'struct הוא טיפוס ערך (Value Type) ואילו class הוא טיפוס הפניה (Reference Type).'
  },
  {
    question: 'מהו הטיפוס int? ב-C#?',
    options: [
      'מערך של מספרים',
      'Nullable<int> – שלם שיכול להכיל גם null',
      'שלם חיובי בלבד',
      'קבוע בזיכרון'
    ],
    correct: 1,
    explanation: 'התוספת ? אחרי Value Type הופכת אותו ל-Nullable ומאפשרת לו לקבל null.'
  },
  {
    question: 'מה עושה בלוק using (...) { } על אובייקט המממש IDisposable ב-C#?',
    options: [
      'מייבא מרחב שמות',
      'דואג לקרוא אוטומטית ל-Dispose() ביציאה מהבלוק לשחרור משאבים',
      'יוצר תהליכון חדש',
      'מוחק משתנים סטטיים'
    ],
    correct: 1,
    explanation: 'הצהרת using מבטיחה קריאה ל-Dispose() גם במקרה של חריגה.'
  },
  {
    question: 'איזו מילה שמורה ב-C# מעבירה פרמטר לפי הפניה (Reference) לאחר שכבר אותחל?',
    options: ['val', 'ref', 'ptr', 'copy'],
    correct: 1,
    explanation: 'ref מעביר משתנה מאותחל לפי הפניה; out מיועד לפרמטר פלט שמאותחל בתוך הפונקציה.'
  },
  {
    question: 'מהו הסימון להגדרת Property אוטומטית לקריאה וכתיבה ב-C#?',
    options: [
      'public int Age { get; set; }',
      'public int Age()',
      'property int Age;',
      'public readonly int Age;'
    ],
    correct: 0,
    explanation: 'Auto-implemented property נכתבת עם { get; set; }.'
  },
  {
    question: 'מה מדפיס $"שלום {name}" ב-C#?',
    options: ['מחרוזת מפורמטת (String Interpolation)', 'ביטוי רגולרי', 'הערה בקוד', 'שגיאת תחביר'],
    correct: 0,
    explanation: 'הקידומת $ לפני מחרוזת מאפשרת שילוב ביטויים בתוך סוגריים מסולסלים.'
  },
  {
    question: 'איזה קולקשן גנרי ב-C# שומר זוגות של מפתח וערך (Key-Value) בגישה מהירה?',
    options: ['List<T>', 'Queue<T>', 'Dictionary<TKey, TValue>', 'Stack<T>'],
    correct: 2,
    explanation: 'Dictionary<TKey, TValue> הוא מיפוי מפתח-ערך מבוסס טבלת גיבוב.'
  },
  {
    question: 'מהי משמעות ה-Access Modifier בשם internal ב-C#?',
    options: [
      'נגיש מכל פרויקט בעולם',
      'נגיש רק בתוך אותו Assembly (פרויקט/DLL)',
      'נגיש רק בתוך אותה מתודה',
      'נגיש רק למחלקות בנות'
    ],
    correct: 1,
    explanation: 'internal מגביל גישה לקוד הנמצא באותו Assembly.'
  },
  {
    question: 'מה מחזירה מתודה אסינכרונית ב-C# שאינה מחזירה ערך ממשי (בדרך כלל)?',
    options: ['Task', 'Promise', 'Future', 'Thread'],
    correct: 0,
    explanation: 'מתודות async ב-C# מחזירות Task או Task<T> (ורק במקרי אירוע מחזירות async void).'
  }
];
