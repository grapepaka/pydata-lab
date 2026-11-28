# PyData Lab

เว็บสอน Python สำหรับ Data Science ตั้งแต่พื้นฐานจนถึง Machine Learning ผู้เรียนเขียนโค้ดจริงในเบราว์เซอร์ ระบบตรวจคำตอบให้อัตโนมัติ และต้องผ่านด่านทดสอบแต่ละระดับก่อนจะไปต่อระดับถัดไป

- Python 3.12 รันในเบราว์เซอร์ผ่าน [Pyodide](https://pyodide.org) 0.27.8 มี NumPy 2.0, pandas 2.2, Matplotlib 3.8, SciPy 1.14 และ scikit-learn 1.6
- ไม่ต้องมีเซิร์ฟเวอร์หลังบ้าน เป็นไฟล์ static ล้วน โฮสต์ฟรีบน GitHub Pages ได้
- ความคืบหน้า (XP, ข้อที่ผ่าน, โค้ดที่เขียนค้างไว้) เก็บไว้ใน localStorage ของเบราว์เซอร์ผู้เรียน

## โครงสร้างหลักสูตร

17 ระดับ แบ่งเป็น 3 ช่วง แต่ละระดับมีบทนำพร้อมโค้ดตัวอย่าง แบบฝึก 4 ข้อ (ง่าย กลาง กลาง ยาก) และด่านทดสอบ 2 ข้อ รวม 102 ข้อ

| ระดับ | ช่วง | หัวข้อ | เนื้อหาหลัก |
|---|---|---|---|
| 1 | พื้นฐาน | Python พื้นฐานสำหรับงานข้อมูล | ตัวแปร, list, loop, comprehension, ฟังก์ชัน, dict |
| 2 | พื้นฐาน | NumPy: คิดเป็น array | vectorization, shape, slicing, boolean mask, axis |
| 3 | พื้นฐาน | pandas: อ่านและเลือกข้อมูล | read_csv, info, loc/iloc, กรองแถว, สร้างคอลัมน์ |
| 4 | พื้นฐาน | pandas: จัดกลุ่มและสรุปข้อมูล | groupby, agg, sort_values, ค่าว่าง, pivot_table |
| 5 | พื้นฐาน | Matplotlib: เล่าเรื่องด้วยกราฟ | line, bar, scatter, hist, subplots |
| 6 | กลาง | NumPy ขั้นสูง | broadcasting, np.where/select, argsort, มอนติคาร์โล, linalg |
| 7 | กลาง | pandas ขั้นสูง | merge และชนิด join, melt/pivot, method chaining, .str, cut, transform |
| 8 | กลาง | อนุกรมเวลา | DatetimeIndex, resample, rolling, shift/pct_change |
| 9 | กลาง | SQL สำหรับงานข้อมูล | SELECT, WHERE, GROUP BY, HAVING, JOIN, LEFT JOIN, CTE, window function (SQLite) |
| 10 | กลาง | กราฟขั้นสูง: ทำกราฟสำหรับรายงาน | เน้นด้วยสี, heatmap, annotate, axvspan/axhline, twinx, subplot_mosaic |
| 11 | กลาง | โปรเจกต์ระดับกลาง: ฝุ่น PM2.5 | ทำความสะอาด, เติมค่าว่างตามกลุ่ม, สรุปรายเดือน, กราฟรายงาน |
| 12 | ขั้นสูง | สถิติสำหรับ Data Science | IQR/outlier, correlation, z-score, bootstrap, t-test (SciPy) |
| 13 | ขั้นสูง | Machine Learning ด้วย scikit-learn | train/test split, regression, classification, Pipeline, cross-validation, decision tree |
| 14 | ขั้นสูง | วัดผลและปรับจูนโมเดล | ข้อมูลไม่สมดุล, precision/recall/F1, threshold, ROC AUC, class_weight, GridSearchCV |
| 15 | ขั้นสูง | จัดกลุ่มลูกค้าด้วย KMeans และ PCA | StandardScaler, KMeans, elbow, silhouette, PCA, ตีความกลุ่ม |
| 16 | ขั้นสูง | ข้อมูลข้อความ: วิเคราะห์รีวิวภาษาไทย | character n-gram, TF-IDF, Pipeline ข้อความ, confusion matrix, อ่านค่าสัมประสิทธิ์ |
| 17 | ขั้นสูง | โปรเจกต์สุดท้าย: ทำนายราคาคอนโด | ColumnTransformer, OneHotEncoder, SimpleImputer, เทียบ LinearRegression กับ RandomForest |

กติกา: ผ่านแบบฝึกอย่างน้อย 3 ข้อเพื่อเปิดด่านทดสอบ และต้องผ่านด่านทดสอบทุกข้อเพื่อปลดล็อกระดับถัดไป แบบฝึกมีคำใบ้ และเปิดดูเฉลยได้หลังส่งตรวจไม่ผ่าน 2 ครั้ง ส่วนด่านทดสอบไม่มีคำใบ้และเฉลย

## รันในเครื่อง

เปิดเทอร์มินัลในโฟลเดอร์นี้แล้วรัน

```bash
python -m http.server 8000
```

จากนั้นเปิด http://localhost:8000 ในเบราว์เซอร์ ต้องต่ออินเทอร์เน็ต เพราะ Python และไลบรารีโหลดจาก CDN ครั้งแรกใช้เวลาสักครู่ หลังจากนั้นเบราว์เซอร์จะเก็บไว้ในแคช

## เผยแพร่ให้นักเรียนด้วย GitHub Pages

1. สร้าง repository ใหม่บน GitHub แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้
2. ไปที่ Settings → Pages แล้วเลือก Branch เป็น `main` โฟลเดอร์ `/ (root)`
3. รอสักครู่ จะได้ลิงก์รูปแบบ `https://<ชื่อผู้ใช้>.github.io/<ชื่อ repo>/` ส่งลิงก์นี้ให้นักเรียนได้เลย

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | โครงหน้าเว็บ และโค้ด Python ที่ใช้รันและตรวจคำตอบ (`<script id="py-runner">`) |
| `styles.css` | หน้าตาของเว็บ รองรับโหมดสว่างและมืด |
| `app.js` | ตัวแก้โค้ด, การรัน Python ใน Web Worker, ระบบตรวจ, XP และการปลดล็อก |
| `content.js` | เนื้อหาทั้งหมด: บทนำ แบบฝึก ด่านทดสอบ และชุดตรวจของแต่ละข้อ |
| `data.js` | ไฟล์ข้อมูลฝึก 14 ไฟล์ (ข้อมูลจำลอง) ที่ถูกเขียนลงโฟลเดอร์ของ Python ก่อนรันทุกครั้ง: `coffee_sales.csv`, `menu.csv`, `branches.csv`, `pm25_bkk.csv`, `daily_sales.csv`, `students.csv`, `condos.csv`, `customers.csv`, `products.csv`, `orders.csv`, `order_items.csv`, `churn.csv`, `members.csv`, `reviews.csv` ส่วน `shop.db` สร้างจาก 4 ไฟล์ของร้านค้าเมื่อโค้ดใช้ SQL |

## เพิ่มหรือแก้โจทย์

โจทย์อยู่ใน `content.js` แต่ละระดับมี `tier` (`basic`, `mid`, `adv`) และ `packages` ที่จะโหลดล่วงหน้า ระดับที่รันนานกำหนด `timeLimit` เป็นมิลลิวินาทีได้ (ค่าเริ่มต้น 20 วินาที ระดับ ML ใช้ 60 วินาที) แต่ละข้อมีรูปแบบนี้

```js
{ title: 'หาค่าเฉลี่ย', diff: 'ง่าย',            // ง่าย 10 XP, กลาง 20 XP, ยาก 30 XP
  prompt: '<p>คำอธิบายโจทย์ (HTML)</p>',
  starter: py`...โค้ดตั้งต้นที่ผู้เรียนเห็น...`,
  solution: py`...เฉลย...`,
  tests: py`
check("มีตัวแปร avg", lambda: has("avg"), "คำใบ้เมื่อไม่ผ่าน")
check("avg ถูกต้อง", lambda: approx(avg, 79.5))
`,
  hints: ['คำใบ้ข้อ 1', 'คำใบ้ข้อ 2'] }
```

`tests` เป็นโค้ด Python ที่รันต่อจากโค้ดของผู้เรียนในตัวแปรชุดเดียวกัน มีตัวช่วยให้ใช้

- `check(ข้อความ, เงื่อนไข, คำใบ้)` เงื่อนไขเป็นค่าหรือ `lambda` ถ้าเกิด error ถือว่าไม่ผ่าน
- `approx(a, b)` เทียบตัวเลขทศนิยม
- `has("ชื่อ")` ตัวแปรมีอยู่และไม่ใช่ `...`
- `all_axes()` กราฟ (Axes) ทั้งหมดที่โค้ดสร้าง ใช้ตรวจโจทย์ Matplotlib
- `frame_equal(df, ref, ordered=True)` เทียบ DataFrame สองตัว (ชื่อคอลัมน์ จำนวนแถว และค่า) โดยไม่สน index ใส่ `ordered=False` ถ้าไม่สนลำดับแถว
- `_stdout` ข้อความทั้งหมดที่โค้ดพิมพ์ออกมา

`preludes` ใน `content.js` คือโค้ด Python ที่ซ่อนไว้และรันก่อนโค้ดของผู้เรียนเมื่อโค้ดหรือชุดตรวจตรงกับเงื่อนไข `when` (regex) ตอนนี้ใช้สร้าง `shop.db` ใหม่ทุกครั้งที่โค้ดใช้ `sqlite3` หรือ `read_sql`

ข้อละเอียดอ่อน: ในชุดตรวจให้คำนวณคำตอบที่ถูกจากข้อมูลต้นฉบับเอง (เช่นอ่าน CSV ใหม่) แทนการพิมพ์ตัวเลขตายตัว จะได้ไม่ผิดถ้าข้อมูลเปลี่ยน

หลังแก้ ให้เปิด ตั้งค่า → โหมดครู → “ตรวจเฉลยทุกข้อ” ระบบจะรันเฉลยของทุกข้อกับชุดตรวจ และเตือนถ้าเฉลยไม่ผ่านหรือโค้ดตั้งต้นผ่านเองโดยไม่ต้องแก้

## ข้อจำกัด

- ใช้ `input()` ไม่ได้
- โค้ดที่รันนานเกินเวลาที่กำหนด (20 วินาที, ระดับ ML และสนามฝึก 60 วินาที) จะถูกหยุด แล้วเริ่ม Python ใหม่
- ครั้งแรกที่เข้าระดับสถิติหรือ ML ต้องรอโหลด SciPy และ scikit-learn สักครู่
- Matplotlib ในเบราว์เซอร์ไม่มีฟอนต์ไทย ข้อความบนกราฟจึงใช้ภาษาอังกฤษ
- ความคืบหน้าอยู่ในเบราว์เซอร์ของผู้เรียนแต่ละเครื่อง ครูยังไม่เห็นคะแนนของนักเรียน ถ้าต้องการต้องเพิ่มระบบล็อกอินและฐานข้อมูล
