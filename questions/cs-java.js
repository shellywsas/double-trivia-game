export default [
  {
    question: 'מהי המילה השמורה ב-Java למניעת ירושה ממחלקה או דריסה של מתודה?',
    options: ['static', 'final', 'const', 'private'],
    correct: 1,
    explanation: 'מחלקה המסומנת כ-final אינה ניתנת להורשה, ומתודה final אינה ניתנת לדריסה (override).'
  },
  {
    question: 'מה מדפיס הביטוי System.out.println(5 + 3 + "Java"); ב-Java?',
    options: ['53Java', '8Java', 'Java8', 'שגיאת קומפילציה'],
    correct: 1,
    explanation: 'החיבור מתבצע משמאל לימין: 5+3 נותן 8, ואז שרשור למחרוזת נותן "8Java".'
  },
  {
    question: 'איזו שיטה (Method) היא נקודת הכניסה התקנית להרצת תוכנית Java?',
    options: ['public void start()', 'public static void main(String[] args)', 'static int main()', 'void run(String args)'],
    correct: 1,
    explanation: 'ה-JVM מחפש את החתימה public static void main(String[] args) (או varargs).'
  },
  {
    question: 'מהו הערך המוחזר מהשוואה בין שתי מחרוזות שנוצרו עם new String("abc") באמצעות האופרטור ==?',
    options: ['true תמיד', 'false (משווה כתובות זיכרון ולא תוכן)', 'זורק Exception', 'מחזיר 0'],
    correct: 1,
    explanation: 'להשוואת תוכן מחרוזות ב-Java יש להשתמש ב-.equals() ולא ב-==.'
  },
  {
    question: 'איזה אוסף (Collection) ב-Java אינו מאפשר איברים כפולים?',
    options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'],
    correct: 2,
    explanation: 'ממשק Set (כמו HashSet ו-TreeSet) אינו מאפשר איברים כפולים.'
  },
  {
    question: 'מהו הערך ההתחלתי של שדה int במחלקה ב-Java אם לא אותחל במפורש?',
    options: ['null', '0', 'undefined', 'ערך אקראי בזיכרון'],
    correct: 1,
    explanation: 'שדות מופע (instance fields) מסוג int מאותחלים אוטומטית ל-0.'
  },
  {
    question: 'איזו מילה שמורה משמשת ב-Java כדי שמחלקה תממש ממשק (Interface)?',
    options: ['extends', 'implements', 'inherits', 'uses'],
    correct: 1,
    explanation: 'מחלקה יורשת ממחלקה עם extends ומממשת ממשק עם implements.'
  },
  {
    question: 'מהי סיבוכיות הזמן הממוצעת של גישה לאיבר לפי אינדקס ב-ArrayList ב-Java?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correct: 0,
    explanation: 'ArrayList מבוסס על מערך פנימי ולכן גישה לפי אינדקס (get) היא O(1).'
  },
  {
    question: 'איזה חריג (Exception) נזרק בעת גישה לאינדקס מחוץ לגבולות מערך ב-Java?',
    options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'ClassCastException', 'IllegalArgumentException'],
    correct: 1,
    explanation: 'גישה לאינדקס שלילי או גדול/שווה לאורך המערך זורקת ArrayIndexOutOfBoundsException.'
  },
  {
    question: 'כמה תתי-מחלקות (Direct Superclasses) מחלקה רגילה יכולה לרשת מהן ישירות ב-Java?',
    options: ['אין הגבלה', 'רק אחת (Single Inheritance)', 'עד שתיים', 'אפס'],
    correct: 1,
    explanation: 'Java תומכת בירושה יחידה של מחלקות, אך ניתן לממש כמה ממשקים במקביל.'
  },
  {
    question: 'מה תפקיד הבלוק finally במבנה try-catch-finally ב-Java?',
    options: [
      'רץ רק אם נזרקה שגיאה',
      'רץ תמיד בסיום ה-try/catch (למעט סיום פתאומי כמו System.exit)',
      'רץ רק אם לא נזרקה שגיאה',
      'מונע מהתוכנית להתקמפל'
    ],
    correct: 1,
    explanation: 'בלוק finally מיועד לניקוי משאבים ורץ בין אם אירעה חריגה ובין אם לא.'
  },
  {
    question: 'איזה טיפוס פרימיטיבי ב-Java תופס 64 סיביות ומייצג מספרים שלמים?',
    options: ['int', 'short', 'long', 'byte'],
    correct: 2,
    explanation: 'byte=8, short=16, int=32, long=64 סיביות.'
  }
];
