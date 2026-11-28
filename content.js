/* PyData Lab course content.
   Each level has: intro (lesson sections with runnable code), exercises (practice) and exam (must all pass to unlock the next level).
   A task has: title, diff ('ง่าย' | 'กลาง' | 'ยาก', exercises only), prompt (HTML), starter, solution, tests, hints, optional setup.
   tests is Python that runs after the learner's code in the same namespace, with these helpers:
     check(label, cond, hint)  cond is a value or a lambda; an exception counts as a fail
     approx(a, b, tol=1e-6)    compare numbers
     has(name)                 the variable exists and is not ...
     all_axes()                every Matplotlib Axes the code created
     _stdout                   everything the code printed
   Use the self-test in Settings > โหมดครู after editing to confirm each solution passes. */
(() => {
const py = (s, ...v) => String.raw(s, ...v).replace(/^\n/, '').replace(/\s+$/, '');

const levels = [];

/* =====================================================================
   1 · Python
   ===================================================================== */
levels.push({
  id: 'py', tier: 'basic', title: 'Python พื้นฐานสำหรับงานข้อมูล', libs: ['Python'], packages: [],
  blurb: 'ตัวแปร list ลูป ฟังก์ชัน และ dict ซึ่งเป็นเครื่องมือพื้นฐานก่อนจะไปใช้ NumPy และ pandas',
  intro: [
    { title: 'ตัวแปรและ print',
      html: '<p>ตัวแปรใช้เก็บค่าไว้เรียกใช้ทีหลัง <code>print()</code> แสดงค่าออกมา ส่วน f-string ช่วยใส่ค่าตัวแปรลงในข้อความ โดยใส่ตัว <code>f</code> หน้าเครื่องหมายคำพูด แล้วเขียนชื่อตัวแปรใน <code>{ }</code></p>',
      code: py`
name = "Mali"
score = 87.5
print(f"{name} ได้ {score} คะแนน")
print(type(score))
` },
    { title: 'list และการวนลูป',
      html: '<p>list เก็บค่าหลายค่าเรียงกัน ใช้ <code>for</code> วนทำงานกับทีละค่า และ Python มีฟังก์ชันสำเร็จรูปอย่าง <code>sum</code> <code>len</code> <code>max</code> <code>min</code> ให้ใช้</p>',
      code: py`
scores = [72, 85, 90, 64, 78]

total = 0
for s in scores:
    total = total + s
print("รวม", total)

print(sum(scores), len(scores), max(scores), min(scores))
` },
    { title: 'list comprehension',
      html: '<p>สร้าง list ใหม่จาก list เดิมได้ในบรรทัดเดียว รูปแบบคือ <code>[นิพจน์ for x in ข้อมูล if เงื่อนไข]</code> โดยส่วน <code>if</code> ใส่หรือไม่ใส่ก็ได้</p>',
      code: py`
temps_c = [31, 33, 35, 29]
temps_f = [c * 9 / 5 + 32 for c in temps_c]
hot = [c for c in temps_c if c >= 33]
print(temps_f)
print(hot)
` },
    { title: 'ฟังก์ชันและ if',
      html: '<p>ฟังก์ชันรวมขั้นตอนไว้เรียกใช้ซ้ำ รับค่าเข้าทางวงเล็บ และส่งผลกลับด้วย <code>return</code> ส่วน <code>if / elif / else</code> เลือกทำตามเงื่อนไขจากบนลงล่าง</p>',
      code: py`
def bmi_label(weight, height_m):
    value = weight / height_m ** 2
    if value >= 25:
        return "น้ำหนักเกิน"
    elif value >= 18.5:
        return "ปกติ"
    else:
        return "น้อยกว่าเกณฑ์"

print(bmi_label(60, 1.70))
print(bmi_label(85, 1.70))
` },
    { title: 'dict: เก็บข้อมูลเป็นคู่ key กับค่า',
      html: '<p>dict เหมาะกับข้อมูลที่ต้องค้นด้วยชื่อ เช่น ราคาของแต่ละเมนู บรรทัดสุดท้ายที่เป็นแค่ชื่อตัวแปรจะแสดงค่าออกมาเหมือนใน Jupyter</p>',
      code: py`
price = {"Latte": 65, "Americano": 55, "Thai Tea": 50}
price["Mocha"] = 70
for menu, p in price.items():
    print(menu, p)
price
` },
  ],
  exercises: [
    { title: 'หาค่าเฉลี่ย', diff: 'ง่าย',
      prompt: '<p>คำนวณค่าเฉลี่ยของ <code>scores</code> แล้วเก็บไว้ในตัวแปร <code>avg</code></p><p>ค่าเฉลี่ย = ผลรวมของทุกค่า ÷ จำนวนค่า</p>',
      starter: py`
scores = [72, 85, 90, 64, 78, 88]

avg = ...   # แก้ตรงนี้
print(avg)
`,
      solution: py`
scores = [72, 85, 90, 64, 78, 88]

avg = sum(scores) / len(scores)
print(avg)
`,
      tests: py`
check("มีตัวแปร avg", lambda: has("avg"), "แทนที่ ... ด้วยสูตรคำนวณ")
check("avg คือค่าเฉลี่ยของ scores", lambda: approx(avg, 79.5), "ใช้ sum(scores) / len(scores)")
`,
      hints: ['<code>sum(scores)</code> รวมทุกค่าใน list', '<code>len(scores)</code> บอกจำนวนสมาชิก'] },

    { title: 'แปลงองศาด้วย list comprehension', diff: 'ง่าย',
      prompt: '<p>แปลงอุณหภูมิใน <code>temps_c</code> เป็นฟาเรนไฮต์ทุกค่า เก็บเป็น list ชื่อ <code>temps_f</code> โดยใช้ list comprehension</p><p>สูตร F = C × 9 / 5 + 32</p>',
      starter: py`
temps_c = [28, 31, 35, 26, 33]

temps_f = ...
print(temps_f)
`,
      solution: py`
temps_c = [28, 31, 35, 26, 33]

temps_f = [c * 9 / 5 + 32 for c in temps_c]
print(temps_f)
`,
      tests: py`
expected = [c * 9 / 5 + 32 for c in [28, 31, 35, 26, 33]]
check("temps_f เป็น list", lambda: isinstance(temps_f, list), "ครอบด้วยวงเล็บเหลี่ยม [... for c in temps_c]")
check("มี 5 ค่าเท่ากับ temps_c", lambda: len(temps_f) == 5)
check("ค่าที่แปลงแล้วถูกทุกตัว", lambda: all(approx(a, b) for a, b in zip(temps_f, expected)), "สูตรคือ c * 9 / 5 + 32")
`,
      hints: ['รูปแบบคือ <code>[นิพจน์ for c in temps_c]</code>', 'นิพจน์คือ <code>c * 9 / 5 + 32</code>'] },

    { title: 'ฟังก์ชันตัดเกรด', diff: 'กลาง',
      prompt: '<p>เขียนฟังก์ชัน <code>grade(score)</code> ที่คืนค่าเกรดเป็นข้อความ</p><ul><li>80 ขึ้นไป ได้ <code>"A"</code></li><li>70 ถึงต่ำกว่า 80 ได้ <code>"B"</code></li><li>60 ถึงต่ำกว่า 70 ได้ <code>"C"</code></li><li>ต่ำกว่า 60 ได้ <code>"F"</code></li></ul>',
      starter: py`
def grade(score):
    # เขียน if / elif / else ตรงนี้
    pass

print(grade(85), grade(72), grade(60), grade(41))
`,
      solution: py`
def grade(score):
    if score >= 80:
        return "A"
    elif score >= 70:
        return "B"
    elif score >= 60:
        return "C"
    else:
        return "F"

print(grade(85), grade(72), grade(60), grade(41))
`,
      tests: py`
check("มีฟังก์ชัน grade", lambda: callable(grade), "ประกาศด้วย def grade(score):")
for s, want in {95: "A", 80: "A", 79: "B", 70: "B", 69.5: "C", 60: "C", 59: "F", 0: "F"}.items():
    check(f'grade({s}) ได้ "{want}"', lambda s=s, want=want: grade(s) == want, "ตรวจขอบเขต เช่น 80 ต้องได้ A แต่ 79 ต้องได้ B")
`,
      hints: ['เช็กจากเกรดสูงลงต่ำ: <code>if score >= 80:</code> ก่อน แล้วค่อย <code>elif score >= 70:</code>', 'แต่ละกรณีต้อง <code>return</code> ข้อความ ไม่ใช่ <code>print</code>'] },

    { title: 'นับเมนูด้วย dict', diff: 'ยาก',
      prompt: '<p><code>orders</code> เป็นรายการเมนูที่ลูกค้าสั่ง ให้สร้าง dict ชื่อ <code>counts</code> ที่บอกว่าแต่ละเมนูถูกสั่งกี่ครั้ง</p><pre>{"Latte": 4, "Mocha": 2, ...}</pre>',
      starter: py`
orders = ["Latte", "Mocha", "Latte", "Thai Tea", "Americano", "Latte", "Mocha", "Thai Tea", "Latte"]

counts = {}
for menu in orders:
    ...   # เพิ่มจำนวนของ menu ทีละ 1

print(counts)
`,
      solution: py`
orders = ["Latte", "Mocha", "Latte", "Thai Tea", "Americano", "Latte", "Mocha", "Thai Tea", "Latte"]

counts = {}
for menu in orders:
    counts[menu] = counts.get(menu, 0) + 1

print(counts)
`,
      tests: py`
expected = {"Latte": 4, "Mocha": 2, "Thai Tea": 2, "Americano": 1}
check("counts เป็น dict", lambda: isinstance(counts, dict))
check("มีครบทั้ง 4 เมนู", lambda: set(counts) == set(expected), "ทุกเมนูที่อยู่ใน orders ต้องเป็น key")
check("จำนวนของแต่ละเมนูถูกต้อง", lambda: counts == expected, "ถ้ายังไม่มี key ให้เริ่มจาก 0 ก่อนบวก 1")
`,
      hints: ['<code>counts.get(menu, 0)</code> คืนค่าเดิม หรือ 0 ถ้ายังไม่มี key นี้', 'เขียนว่า <code>counts[menu] = counts.get(menu, 0) + 1</code>'] },
  ],
  exam: [
    { title: 'ยอดขายรวมของวัน',
      prompt: '<p><code>price</code> เก็บราคาของแต่ละเมนู และ <code>orders</code> เป็นรายการ (เมนู, จำนวนแก้ว) ให้คำนวณยอดขายรวมทั้งหมดเก็บไว้ใน <code>revenue</code></p>',
      starter: py`
price = {"Latte": 65, "Americano": 55, "Thai Tea": 50, "Mocha": 70}
orders = [("Latte", 2), ("Mocha", 1), ("Thai Tea", 3), ("Latte", 1), ("Americano", 4)]

revenue = ...
print(revenue)
`,
      solution: py`
price = {"Latte": 65, "Americano": 55, "Thai Tea": 50, "Mocha": 70}
orders = [("Latte", 2), ("Mocha", 1), ("Thai Tea", 3), ("Latte", 1), ("Americano", 4)]

revenue = 0
for menu, qty in orders:
    revenue += price[menu] * qty
print(revenue)
`,
      tests: py`
check("มีตัวแปร revenue", lambda: has("revenue"))
check("revenue ถูกต้อง", lambda: approx(revenue, 635), "ราคาต่อแก้วคูณจำนวนแก้วของทุกรายการแล้วรวมกัน")
` },
    { title: 'ฟังก์ชันสรุปตัวเลข',
      prompt: '<p>เขียนฟังก์ชัน <code>summarize(nums)</code> ที่คืน dict ซึ่งมี key <code>"min"</code>, <code>"max"</code> และ <code>"mean"</code> ของ list <code>nums</code></p><pre>summarize([2, 4, 9])  →  {"min": 2, "max": 9, "mean": 5.0}</pre>',
      starter: py`
def summarize(nums):
    ...

print(summarize([4, 8, 15, 16, 23, 42]))
`,
      solution: py`
def summarize(nums):
    return {"min": min(nums), "max": max(nums), "mean": sum(nums) / len(nums)}

print(summarize([4, 8, 15, 16, 23, 42]))
`,
      tests: py`
check("มีฟังก์ชัน summarize", lambda: callable(summarize))
for nums in ([4, 8, 15, 16, 23, 42], [7], [2.5, -1, 10]):
    def ok(nums=nums):
        r = summarize(nums)
        return r["min"] == min(nums) and r["max"] == max(nums) and approx(r["mean"], sum(nums) / len(nums))
    check(f"summarize({nums}) ถูกต้อง", ok, 'คืนค่าเป็น dict เช่น {"min": 2, "max": 9, "mean": 5.0}')
` },
  ],
});

/* =====================================================================
   2 · NumPy
   ===================================================================== */
levels.push({
  id: 'np', tier: 'basic', title: 'NumPy: คิดเป็น array', libs: ['NumPy'], packages: ['numpy'],
  blurb: 'คำนวณกับข้อมูลทั้งชุดในบรรทัดเดียว หยิบข้อมูลด้วย slicing กรองด้วยเงื่อนไข และสรุปตามแกน',
  intro: [
    { title: 'สร้าง array แล้วคำนวณทีเดียวทั้งชุด',
      html: '<p>array ของ NumPy คำนวณกับทุกตัวพร้อมกันโดยไม่ต้องเขียน loop เรียกว่า vectorization ทำให้โค้ดสั้นและเร็วกว่า list มาก</p>',
      code: py`
import numpy as np

prices = np.array([65, 55, 50, 70])
print(prices * 1.07)
print(prices.mean(), prices.max())
` },
    { title: 'shape และ reshape',
      html: '<p><code>shape</code> บอกขนาดของแต่ละมิติ <code>reshape</code> จัดข้อมูลชุดเดิมใหม่ให้เป็นรูปร่างที่ต้องการ</p>',
      code: py`
import numpy as np

a = np.arange(12).reshape(3, 4)
print(a)
print("shape:", a.shape, "ndim:", a.ndim, "dtype:", a.dtype)
` },
    { title: 'Indexing และ slicing',
      html: '<p>array 2 มิติเขียนว่า <code>a[แถว, คอลัมน์]</code> index เริ่มที่ 0 และ <code>-1</code> คือตัวสุดท้าย slice <code>start:stop</code> ไม่รวมตัว stop และใส่เลขเดี่ยวจะทำให้มิตินั้นหายไป</p>',
      code: py`
import numpy as np

a = np.arange(30).reshape(5, 6)
print(a[2, -1])
print(a[:, 0])
a[1:3, 2:5]
` },
    { title: 'Boolean mask',
      html: '<p>เปรียบเทียบ array กับค่าหนึ่งจะได้ True/False ทีละตัว นำไปใส่ในวงเล็บเหลี่ยมเพื่อเลือกเฉพาะตัวที่เป็น True และใช้ <code>.sum()</code> นับจำนวน True ได้</p>',
      code: py`
import numpy as np

temps = np.array([31, 34, 29, 36, 33, 28, 35])
print(temps >= 34)
print(temps[temps >= 34])
print((temps >= 34).sum())
` },
    { title: 'สรุปตามแกน (axis)',
      html: '<p><code>axis=0</code> คำนวณลงตามแนวตั้ง (ได้หนึ่งค่าต่อคอลัมน์) ส่วน <code>axis=1</code> คำนวณตามแนวนอน (ได้หนึ่งค่าต่อแถว) <code>argmax()</code> บอกตำแหน่งของค่ามากที่สุด</p>',
      code: py`
import numpy as np

sales = np.array([[120,  90, 150],
                  [100,  80, 170]])
print(sales.sum(axis=0))
print(sales.mean(axis=1))
print(sales.sum(axis=1).argmax())
` },
  ],
  exercises: [
    { title: 'ลดราคา 10%', diff: 'ง่าย',
      prompt: '<p>สร้าง <code>discounted</code> เป็น array ราคาหลังลด 10% ของ <code>prices</code> (คูณ 0.9) โดยไม่ใช้ loop</p>',
      starter: py`
import numpy as np

prices = np.array([65, 55, 50, 70, 45])

discounted = ...
print(discounted)
`,
      solution: py`
import numpy as np

prices = np.array([65, 55, 50, 70, 45])

discounted = prices * 0.9
print(discounted)
`,
      tests: py`
import numpy as np
check("discounted เป็น NumPy array", lambda: isinstance(discounted, np.ndarray), "array คูณตัวเลขได้ผลเป็น array")
check("ราคาหลังลดถูกต้อง", lambda: np.allclose(discounted, np.array([65, 55, 50, 70, 45]) * 0.9), "prices * 0.9")
`,
      hints: ['คูณ array กับตัวเลขได้ตรง ๆ เช่น <code>prices * 2</code>'] },

    { title: 'หยิบด้วย slicing', diff: 'ง่าย',
      prompt: '<p>จาก <code>a = np.arange(30).reshape(5, 6)</code> ให้หา</p><ul><li><code>corner</code> = มุมขวาล่างขนาด 2×2</li><li><code>col2</code> = คอลัมน์ index 2 ของทุกแถว (ได้ array 1 มิติ)</li></ul>',
      starter: py`
import numpy as np

a = np.arange(30).reshape(5, 6)
print(a)

corner = ...
col2 = ...
print(corner)
print(col2)
`,
      solution: py`
import numpy as np

a = np.arange(30).reshape(5, 6)
print(a)

corner = a[-2:, -2:]
col2 = a[:, 2]
print(corner)
print(col2)
`,
      tests: py`
import numpy as np
a0 = np.arange(30).reshape(5, 6)
check("corner มี shape (2, 2)", lambda: corner.shape == (2, 2), "ใช้ slice ทั้งตำแหน่งแถวและคอลัมน์ เช่น a[-2:, ...]")
check("corner คือมุมขวาล่าง", lambda: np.array_equal(corner, a0[-2:, -2:]))
check("col2 มี shape (5,)", lambda: col2.shape == (5,), "ใส่ : ที่ตำแหน่งแถว และเลขเดี่ยวที่ตำแหน่งคอลัมน์")
check("col2 คือคอลัมน์ index 2", lambda: np.array_equal(col2, a0[:, 2]))
`,
      hints: ['<code>-2:</code> แปลว่าตั้งแต่ตัวรองสุดท้ายจนจบ', 'คอลัมน์ทั้งคอลัมน์เขียนว่า <code>a[:, เลขคอลัมน์]</code>'] },

    { title: 'วันที่ฝุ่นเกินมาตรฐาน', diff: 'กลาง',
      prompt: '<p><code>pm</code> เก็บค่า PM2.5 รายวัน 14 วัน ให้หา</p><ul><li><code>bad_values</code> = ค่าของวันที่ <b>เกิน 50</b> (50 พอดีไม่นับ)</li><li><code>bad_days</code> = จำนวนวันเหล่านั้น</li></ul>',
      starter: py`
import numpy as np

pm = np.array([38, 52, 61, 45, 49, 70, 55, 33, 41, 58, 50, 66, 47, 39])

bad_values = ...
bad_days = ...
print(bad_days, bad_values)
`,
      solution: py`
import numpy as np

pm = np.array([38, 52, 61, 45, 49, 70, 55, 33, 41, 58, 50, 66, 47, 39])

bad_values = pm[pm > 50]
bad_days = len(bad_values)
print(bad_days, bad_values)
`,
      tests: py`
import numpy as np
pm0 = np.array([38, 52, 61, 45, 49, 70, 55, 33, 41, 58, 50, 66, 47, 39])
check("bad_values มีเฉพาะค่าที่เกิน 50", lambda: np.array_equal(np.asarray(bad_values), pm0[pm0 > 50]), "ใช้ pm[pm > 50]")
check("bad_days คือจำนวนวันที่เกิน 50", lambda: int(bad_days) == 6, "นับจาก len(bad_values) หรือ (pm > 50).sum()")
`,
      hints: ['<code>pm > 50</code> ได้ array ของ True/False', 'นำไปใส่ในวงเล็บ: <code>pm[pm > 50]</code>'] },

    { title: 'ยอดขายรายสาขา', diff: 'ยาก',
      prompt: '<p><code>sales</code> เก็บยอดขาย 7 วัน (แถว) ของ 3 สาขา (คอลัมน์) ให้หา</p><ul><li><code>branch_total</code> = ยอดรวมของแต่ละสาขา (3 ค่า)</li><li><code>best_day</code> = index ของวันที่ยอดรวมทุกสาขาสูงที่สุด</li></ul>',
      starter: py`
import numpy as np

sales = np.array([
    [120,  95, 140],
    [110, 105, 150],
    [130,  90, 160],
    [ 90,  80, 120],
    [150, 120, 180],
    [170, 140, 210],
    [160, 130, 190],
])

branch_total = ...
best_day = ...
print(branch_total, best_day)
`,
      solution: py`
import numpy as np

sales = np.array([
    [120,  95, 140],
    [110, 105, 150],
    [130,  90, 160],
    [ 90,  80, 120],
    [150, 120, 180],
    [170, 140, 210],
    [160, 130, 190],
])

branch_total = sales.sum(axis=0)
best_day = sales.sum(axis=1).argmax()
print(branch_total, best_day)
`,
      tests: py`
import numpy as np
s0 = np.array([[120, 95, 140], [110, 105, 150], [130, 90, 160], [90, 80, 120], [150, 120, 180], [170, 140, 210], [160, 130, 190]])
check("branch_total มี 3 ค่า", lambda: np.shape(branch_total) == (3,), "รวมลงตามแนวตั้งใช้ axis=0")
check("branch_total ถูกต้อง", lambda: np.array_equal(branch_total, s0.sum(axis=0)))
check("best_day ถูกต้อง", lambda: int(best_day) == int(s0.sum(axis=1).argmax()), "รวมแต่ละแถวด้วย sum(axis=1) แล้วหาตำแหน่งค่ามากสุดด้วย argmax()")
`,
      hints: ['ยอดรวมต่อสาขา = รวมลงมาทุกแถว ใช้ <code>axis=0</code>', 'ยอดรวมต่อวัน = รวมตามแนวนอน ใช้ <code>axis=1</code> แล้วต่อด้วย <code>.argmax()</code>'] },
  ],
  exam: [
    { title: 'ปรับคะแนนเป็น z-score',
      prompt: '<p>คำนวณ <code>z</code> = (scores − ค่าเฉลี่ย) ÷ ส่วนเบี่ยงเบนมาตรฐาน ของทุกค่าใน <code>scores</code> โดยใช้ <code>scores.mean()</code> และ <code>scores.std()</code></p>',
      starter: py`
import numpy as np

scores = np.array([55, 72, 68, 90, 81, 47, 63, 77])

z = ...
print(z)
`,
      solution: py`
import numpy as np

scores = np.array([55, 72, 68, 90, 81, 47, 63, 77])

z = (scores - scores.mean()) / scores.std()
print(z)
`,
      tests: py`
import numpy as np
s0 = np.array([55, 72, 68, 90, 81, 47, 63, 77])
check("z มี 8 ค่า", lambda: np.shape(z) == (8,))
check("z ถูกต้องทุกค่า", lambda: np.allclose(z, (s0 - s0.mean()) / s0.std()))
` },
    { title: 'อากาศร้อนรายสัปดาห์',
      prompt: '<p><code>temps</code> เก็บอุณหภูมิสูงสุดของ 4 สัปดาห์ (แถว) × 7 วัน (คอลัมน์) ให้หา</p><ul><li><code>weekly_max</code> = อุณหภูมิสูงสุดของแต่ละสัปดาห์ (4 ค่า)</li><li><code>hot_count</code> = จำนวนวันทั้งหมดที่ร้อนตั้งแต่ 35 องศาขึ้นไป</li></ul>',
      starter: py`
import numpy as np

temps = np.array([
    [33, 34, 35, 36, 34, 33, 32],
    [35, 36, 37, 35, 34, 33, 34],
    [32, 31, 33, 34, 35, 36, 35],
    [34, 35, 36, 37, 38, 36, 35],
])

weekly_max = ...
hot_count = ...
print(weekly_max, hot_count)
`,
      solution: py`
import numpy as np

temps = np.array([
    [33, 34, 35, 36, 34, 33, 32],
    [35, 36, 37, 35, 34, 33, 34],
    [32, 31, 33, 34, 35, 36, 35],
    [34, 35, 36, 37, 38, 36, 35],
])

weekly_max = temps.max(axis=1)
hot_count = (temps >= 35).sum()
print(weekly_max, hot_count)
`,
      tests: py`
import numpy as np
t0 = np.array([[33, 34, 35, 36, 34, 33, 32], [35, 36, 37, 35, 34, 33, 34], [32, 31, 33, 34, 35, 36, 35], [34, 35, 36, 37, 38, 36, 35]])
check("weekly_max มี 4 ค่า", lambda: np.shape(weekly_max) == (4,))
check("weekly_max ถูกต้อง", lambda: np.array_equal(weekly_max, t0.max(axis=1)))
check("hot_count ถูกต้อง", lambda: int(hot_count) == int((t0 >= 35).sum()))
` },
  ],
});

/* =====================================================================
   3 · pandas: read and select
   ===================================================================== */
const COFFEE_NOTE = '<p>ไฟล์ <code>coffee_sales.csv</code> อยู่ในโฟลเดอร์เดียวกับโค้ดแล้ว เป็นยอดขายร้านกาแฟ 3 สาขา (Siam, Ari, Thonglor) 4 เมนู 3 วัน มีคอลัมน์ <code>date</code>, <code>branch</code>, <code>menu</code>, <code>qty</code> (จำนวนแก้ว) และ <code>price</code> (ราคาต่อแก้ว)</p>';
levels.push({
  id: 'pd1', tier: 'basic', title: 'pandas: อ่านและเลือกข้อมูล', libs: ['pandas'], packages: ['pandas'],
  blurb: 'อ่านไฟล์ CSV ดูภาพรวมของข้อมูล เลือกคอลัมน์ กรองแถว และสร้างคอลัมน์ใหม่',
  intro: [
    { title: 'อ่านไฟล์ CSV', html: COFFEE_NOTE,
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df.head()
` },
    { title: 'ดูภาพรวมของข้อมูล',
      html: '<p><code>shape</code> บอกจำนวนแถวและคอลัมน์ <code>info()</code> บอกชนิดข้อมูลและค่าว่าง <code>describe()</code> สรุปสถิติของคอลัมน์ตัวเลข</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
print(df.shape)
df.info()
df.describe()
` },
    { title: 'เลือกคอลัมน์และแถว',
      html: '<p>คอลัมน์เดียวใช้ <code>df["ชื่อ"]</code> ได้ Series หลายคอลัมน์ใช้วงเล็บสองชั้น <code>df[["a", "b"]]</code> ได้ DataFrame ส่วน <code>loc</code> เลือกด้วยชื่อ และ <code>iloc</code> เลือกด้วยตำแหน่ง</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
print(df["menu"].unique())
print(df.loc[0:2, ["date", "menu", "qty"]])
df.iloc[-3:]
` },
    { title: 'กรองแถวด้วยเงื่อนไข',
      html: '<p>ใส่เงื่อนไขในวงเล็บเหลี่ยมเพื่อเลือกแถว ถ้ามีหลายเงื่อนไขต้องใส่วงเล็บครอบแต่ละเงื่อนไข และใช้ <code>&amp;</code> (และ) หรือ <code>|</code> (หรือ) แทน <code>and</code> <code>or</code></p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
siam = df[df["branch"] == "Siam"]
print(len(siam), "แถว")
df[(df["branch"] == "Siam") & (df["qty"] >= 15)]
` },
    { title: 'สร้างคอลัมน์ใหม่',
      html: '<p>คำนวณคอลัมน์ใหม่จากคอลัมน์เดิมได้ทั้งคอลัมน์ในบรรทัดเดียว เช่น ยอดขาย = จำนวนแก้ว × ราคา</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
df.sort_values("sales", ascending=False).head()
` },
  ],
  exercises: [
    { title: 'อ่านไฟล์แรก', diff: 'ง่าย',
      prompt: '<p>อ่านไฟล์ <code>coffee_sales.csv</code> เก็บไว้ใน <code>df</code> แล้วเก็บจำนวนแถวไว้ใน <code>n_rows</code></p>',
      starter: py`
import pandas as pd

df = ...
n_rows = ...
print(n_rows)
df.head()
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
n_rows = len(df)
print(n_rows)
df.head()
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
check("df เป็น DataFrame", lambda: isinstance(df, pd.DataFrame), 'ใช้ pd.read_csv("coffee_sales.csv")')
check("df มีข้อมูลครบทุกแถวและคอลัมน์", lambda: df.shape == ref.shape)
check("n_rows ถูกต้อง", lambda: int(n_rows) == len(ref), "ใช้ len(df) หรือ df.shape[0]")
`,
      hints: ['<code>pd.read_csv("ชื่อไฟล์")</code> อ่านไฟล์เป็น DataFrame', 'จำนวนแถวหาได้จาก <code>len(df)</code>'] },

    { title: 'เลือกบางคอลัมน์', diff: 'ง่าย',
      prompt: '<p>สร้าง <code>small</code> ที่มีเฉพาะคอลัมน์ <code>date</code>, <code>menu</code>, <code>qty</code> ตามลำดับนี้</p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

small = ...
small.head()
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

small = df[["date", "menu", "qty"]]
small.head()
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
check("small เป็น DataFrame", lambda: isinstance(small, pd.DataFrame), "เลือกหลายคอลัมน์ต้องใช้วงเล็บเหลี่ยมสองชั้น df[[...]]")
check("คอลัมน์คือ date, menu, qty ตามลำดับ", lambda: list(small.columns) == ["date", "menu", "qty"])
check("มีครบทุกแถว", lambda: len(small) == len(ref))
`,
      hints: ['ใส่ชื่อคอลัมน์เป็น list: <code>df[["date", "menu", "qty"]]</code>'] },

    { title: 'กรองสองเงื่อนไข', diff: 'กลาง',
      prompt: '<p>สร้าง <code>ari_latte</code> ที่มีเฉพาะแถวของสาขา <code>Ari</code> และเมนู <code>Latte</code></p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

ari_latte = ...
ari_latte
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

ari_latte = df[(df["branch"] == "Ari") & (df["menu"] == "Latte")]
ari_latte
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
exp = ref[(ref["branch"] == "Ari") & (ref["menu"] == "Latte")]
check("ari_latte เป็น DataFrame", lambda: isinstance(ari_latte, pd.DataFrame))
check("ทุกแถวเป็นสาขา Ari", lambda: len(ari_latte) > 0 and bool((ari_latte["branch"] == "Ari").all()))
check("ทุกแถวเป็นเมนู Latte", lambda: len(ari_latte) > 0 and bool((ari_latte["menu"] == "Latte").all()))
check("ได้ครบทุกแถวที่ตรงเงื่อนไข", lambda: sorted(ari_latte.index) == sorted(exp.index), "ใส่วงเล็บครอบแต่ละเงื่อนไขแล้วเชื่อมด้วย &")
`,
      hints: ['เงื่อนไขแรก <code>df["branch"] == "Ari"</code> เงื่อนไขที่สอง <code>df["menu"] == "Latte"</code>', 'รวมกันเป็น <code>df[(เงื่อนไข1) &amp; (เงื่อนไข2)]</code>'] },

    { title: 'แถวที่ขายได้มากที่สุด', diff: 'ยาก',
      prompt: '<p>สร้างคอลัมน์ <code>sales</code> = <code>qty</code> × <code>price</code> ใน <code>df</code> แล้วหา</p><ul><li><code>best_sales</code> = ยอดขายสูงสุดของแถวใดแถวหนึ่ง</li><li><code>best_menu</code> และ <code>best_branch</code> = เมนูและสาขาของแถวนั้น</li></ul>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

# 1) สร้างคอลัมน์ sales
# 2) หาแถวที่ยอดขายสูงสุด
best_sales = ...
best_menu = ...
best_branch = ...
print(best_sales, best_menu, best_branch)
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

df["sales"] = df["qty"] * df["price"]
best = df.loc[df["sales"].idxmax()]
best_sales = best["sales"]
best_menu = best["menu"]
best_branch = best["branch"]
print(best_sales, best_menu, best_branch)
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
ref["sales"] = ref["qty"] * ref["price"]
top = ref["sales"].max()
check("df มีคอลัมน์ sales", lambda: "sales" in df.columns, 'df["sales"] = df["qty"] * df["price"]')
check("sales คำนวณถูกทุกแถว", lambda: bool((df["sales"] == ref["sales"]).all()))
check("best_sales คือยอดขายสูงสุด", lambda: approx(best_sales, top), 'ใช้ df["sales"].max()')
check("best_menu และ best_branch มาจากแถวที่ยอดขายสูงสุด", lambda: bool(((ref["sales"] == top) & (ref["menu"] == best_menu) & (ref["branch"] == best_branch)).any()), 'df.loc[df["sales"].idxmax()] ดึงทั้งแถวที่ยอดขายสูงสุด')
`,
      hints: ['<code>df["sales"].idxmax()</code> คืน index ของแถวที่ยอดขายสูงสุด', 'นำ index ไปใส่ใน <code>df.loc[...]</code> จะได้ทั้งแถว แล้วอ่านค่า <code>["menu"]</code> ได้'] },
  ],
  exam: [
    { title: 'ออเดอร์ใหญ่ที่ทองหล่อ',
      prompt: '<p>นับว่าสาขา <code>Thonglor</code> มีกี่แถวที่ขายได้ตั้งแต่ 15 แก้วขึ้นไป เก็บไว้ใน <code>n_big</code></p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

n_big = ...
print(n_big)
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

n_big = len(df[(df["branch"] == "Thonglor") & (df["qty"] >= 15)])
print(n_big)
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
want = len(ref[(ref["branch"] == "Thonglor") & (ref["qty"] >= 15)])
check("n_big ถูกต้อง", lambda: int(n_big) == want)
` },
    { title: 'ยอดขายของสาขาสยาม',
      prompt: '<p>สร้างคอลัมน์ <code>sales</code> = <code>qty</code> × <code>price</code> แล้วหา</p><ul><li><code>siam_total</code> = ยอดขายรวมของสาขา <code>Siam</code></li><li><code>siam_latte_qty</code> = จำนวนแก้ว Latte รวมของสาขา <code>Siam</code></li></ul>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

siam_total = ...
siam_latte_qty = ...
print(siam_total, siam_latte_qty)
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]

siam = df[df["branch"] == "Siam"]
siam_total = siam["sales"].sum()
siam_latte_qty = siam[siam["menu"] == "Latte"]["qty"].sum()
print(siam_total, siam_latte_qty)
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
ref["sales"] = ref["qty"] * ref["price"]
s = ref[ref["branch"] == "Siam"]
check("df มีคอลัมน์ sales", lambda: "sales" in df.columns)
check("siam_total ถูกต้อง", lambda: approx(siam_total, s["sales"].sum()))
check("siam_latte_qty ถูกต้อง", lambda: approx(siam_latte_qty, s[s["menu"] == "Latte"]["qty"].sum()))
` },
  ],
});

/* =====================================================================
   4 · pandas: group and summarize
   ===================================================================== */
levels.push({
  id: 'pd2', tier: 'basic', title: 'pandas: จัดกลุ่มและสรุปข้อมูล', libs: ['pandas'], packages: ['pandas'],
  blurb: 'ใช้ groupby, agg และ sort_values ตอบคำถามจากข้อมูล จัดการค่าว่าง และสร้างตารางไขว้ด้วย pivot_table',
  intro: [
    { title: 'groupby: แบ่งกลุ่มแล้วสรุป',
      html: '<p>อ่านว่า “แบ่งตาม branch แล้วรวม sales ของแต่ละกลุ่ม” ผลที่ได้เป็น Series ที่มีชื่อกลุ่มเป็น index</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
df.groupby("branch")["sales"].sum()
` },
    { title: 'สรุปหลายค่าพร้อมกันด้วย agg',
      html: '<p><code>agg</code> ตั้งชื่อคอลัมน์ผลลัพธ์ได้เอง ในรูปแบบ <code>ชื่อใหม่=("คอลัมน์", "วิธีสรุป")</code></p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df.groupby("menu").agg(total_qty=("qty", "sum"), avg_qty=("qty", "mean"), days=("date", "nunique"))
` },
    { title: 'เรียงลำดับผลลัพธ์',
      html: '<p>ต่อท้ายด้วย <code>sort_values(ascending=False)</code> เพื่อเรียงจากมากไปน้อย ใช้ตอบคำถามแบบ “อะไรขายดีที่สุด”</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df.groupby("menu")["qty"].sum().sort_values(ascending=False)
` },
    { title: 'ค่าว่าง (missing values)',
      html: '<p>ค่าว่างใน pandas แสดงเป็น <code>NaN</code> ใช้ <code>isna()</code> หาค่าว่าง <code>fillna()</code> เติมค่า หรือ <code>dropna()</code> ตัดแถวทิ้ง</p>',
      code: py`
import numpy as np
import pandas as pd

pm = pd.DataFrame({"day": [1, 2, 3, 4, 5], "pm25": [42, np.nan, 55, np.nan, 38]})
print(pm["pm25"].isna().sum(), "ค่าที่หายไป")
pm["pm25"] = pm["pm25"].fillna(pm["pm25"].mean())
pm
` },
    { title: 'pivot_table: ตารางไขว้',
      html: '<p>สร้างตารางที่แถวเป็นกลุ่มหนึ่ง คอลัมน์เป็นอีกกลุ่มหนึ่ง เหมือน PivotTable ใน Excel</p>',
      code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
pd.pivot_table(df, values="qty", index="branch", columns="menu", aggfunc="sum")
` },
  ],
  exercises: [
    { title: 'จำนวนแก้วของแต่ละเมนู', diff: 'ง่าย',
      prompt: '<p>สร้าง <code>qty_by_menu</code> เป็น Series ที่บอกจำนวนแก้วรวมของแต่ละเมนู</p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

qty_by_menu = ...
qty_by_menu
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

qty_by_menu = df.groupby("menu")["qty"].sum()
qty_by_menu
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
exp = ref.groupby("menu")["qty"].sum()
check("qty_by_menu เป็น Series", lambda: isinstance(qty_by_menu, pd.Series), 'ใช้ df.groupby("menu")["qty"].sum()')
check("มีครบ 4 เมนู", lambda: set(qty_by_menu.index) == set(exp.index))
check("ผลรวมของแต่ละเมนูถูกต้อง", lambda: all(qty_by_menu[m] == exp[m] for m in exp.index))
`,
      hints: ['รูปแบบคือ <code>df.groupby("คอลัมน์กลุ่ม")["คอลัมน์ที่จะสรุป"].sum()</code>'] },

    { title: 'สาขาที่ขายได้มากที่สุด', diff: 'กลาง',
      prompt: '<p>คำนวณยอดขาย (<code>qty</code> × <code>price</code>) แล้วหา</p><ul><li><code>best_branch</code> = ชื่อสาขาที่ยอดขายรวมสูงสุด (ข้อความ)</li><li><code>best_total</code> = ยอดขายรวมของสาขานั้น</li></ul>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

best_branch = ...
best_total = ...
print(best_branch, best_total)
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
by_branch = df.groupby("branch")["sales"].sum()

best_branch = by_branch.idxmax()
best_total = by_branch.max()
print(best_branch, best_total)
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
ref["sales"] = ref["qty"] * ref["price"]
exp = ref.groupby("branch")["sales"].sum()
check("best_branch เป็นชื่อสาขา", lambda: best_branch in list(exp.index), "idxmax() คืนชื่อ index ของค่ามากที่สุด")
check("best_branch ถูกต้อง", lambda: best_branch == exp.idxmax())
check("best_total ถูกต้อง", lambda: approx(best_total, exp.max()))
`,
      hints: ['สร้างคอลัมน์ sales ก่อน แล้ว groupby branch', 'Series มี <code>.idxmax()</code> บอกชื่อที่ค่ามากที่สุด และ <code>.max()</code> บอกค่า'] },

    { title: 'เติมค่าว่าง', diff: 'กลาง',
      prompt: '<p><code>pm</code> มีค่า PM2.5 บางวันหายไป ให้หา</p><ul><li><code>n_missing</code> = จำนวนค่าว่างในคอลัมน์ <code>pm25</code></li><li><code>pm_filled</code> = DataFrame ที่เติมค่าว่างด้วย<b>ค่ามัธยฐาน (median)</b> ของคอลัมน์ <code>pm25</code></li></ul>',
      starter: py`
import numpy as np
import pandas as pd

pm = pd.DataFrame({
    "day": range(1, 11),
    "pm25": [45, np.nan, 52, 61, np.nan, 38, 40, np.nan, 57, 49],
})

n_missing = ...
pm_filled = ...
pm_filled
`,
      solution: py`
import numpy as np
import pandas as pd

pm = pd.DataFrame({
    "day": range(1, 11),
    "pm25": [45, np.nan, 52, 61, np.nan, 38, 40, np.nan, 57, 49],
})

n_missing = pm["pm25"].isna().sum()
pm_filled = pm.copy()
pm_filled["pm25"] = pm_filled["pm25"].fillna(pm["pm25"].median())
pm_filled
`,
      tests: py`
import numpy as np
import pandas as pd
check("n_missing ถูกต้อง", lambda: int(n_missing) == 3, 'pm["pm25"].isna().sum()')
check("pm_filled เป็น DataFrame", lambda: isinstance(pm_filled, pd.DataFrame), "ใช้ pm.copy() แล้วแก้คอลัมน์ pm25")
check("ไม่มีค่าว่างเหลือ", lambda: int(pm_filled["pm25"].isna().sum()) == 0)
check("เติมด้วยค่ามัธยฐาน", lambda: np.allclose(pm_filled["pm25"].to_numpy(dtype=float), [45, 49, 52, 61, 49, 38, 40, 49, 57, 49]), 'ค่ามัธยฐานหาได้จาก pm["pm25"].median()')
`,
      hints: ['<code>isna()</code> ได้ True/False แล้วใช้ <code>.sum()</code> นับ', '<code>fillna(ค่า)</code> เติมค่าในช่องที่ว่าง'] },

    { title: 'ตารางไขว้สาขา × เมนู', diff: 'ยาก',
      prompt: '<p>สร้าง <code>table</code> ที่แถวเป็นสาขา คอลัมน์เป็นเมนู และค่าในตารางคือจำนวนแก้วรวม (ได้ตาราง 3 × 4)</p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

table = ...
table
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

table = pd.pivot_table(df, values="qty", index="branch", columns="menu", aggfunc="sum")
table
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
exp = pd.pivot_table(ref, values="qty", index="branch", columns="menu", aggfunc="sum")
check("table เป็น DataFrame", lambda: isinstance(table, pd.DataFrame))
check("ขนาดตารางคือ 3 แถว × 4 คอลัมน์", lambda: table.shape == (3, 4), "index คือ branch และ columns คือ menu")
check("ค่าทุกช่องถูกต้อง", lambda: bool((table.loc[exp.index, exp.columns].to_numpy() == exp.to_numpy()).all()))
`,
      hints: ['<code>pd.pivot_table(df, values=..., index=..., columns=..., aggfunc="sum")</code>', 'หรือใช้ <code>df.groupby(["branch", "menu"])["qty"].sum().unstack()</code> ก็ได้'] },
  ],
  exam: [
    { title: 'จัดอันดับสาขาตามค่าเฉลี่ย',
      prompt: '<p>สร้าง <code>avg_qty</code> เป็น Series ของจำนวนแก้วเฉลี่ยต่อแถวของแต่ละสาขา <b>เรียงจากมากไปน้อย</b></p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

avg_qty = ...
avg_qty
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

avg_qty = df.groupby("branch")["qty"].mean().sort_values(ascending=False)
avg_qty
`,
      tests: py`
import numpy as np
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
exp = ref.groupby("branch")["qty"].mean().sort_values(ascending=False)
check("avg_qty เป็น Series", lambda: isinstance(avg_qty, pd.Series))
check("เรียงสาขาจากมากไปน้อย", lambda: list(avg_qty.index) == list(exp.index))
check("ค่าเฉลี่ยถูกต้อง", lambda: np.allclose(avg_qty.to_numpy(dtype=float), exp.to_numpy(dtype=float)))
` },
    { title: 'สัดส่วนยอดขายแต่ละเมนู',
      prompt: '<p>สร้าง <code>share</code> เป็น Series ที่บอกว่ายอดขายของแต่ละเมนูคิดเป็นกี่เปอร์เซ็นต์ของยอดขายทั้งหมด ปัดเป็นทศนิยม 1 ตำแหน่ง และเรียงจากมากไปน้อย (index เป็นชื่อเมนู ค่าเป็นเปอร์เซ็นต์)</p>',
      starter: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")

share = ...
share
`,
      solution: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
by_menu = df.groupby("menu")["sales"].sum()

share = (by_menu / by_menu.sum() * 100).round(1).sort_values(ascending=False)
share
`,
      tests: py`
import numpy as np
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
ref["sales"] = ref["qty"] * ref["price"]
m = ref.groupby("menu")["sales"].sum()
exp = (m / m.sum() * 100).round(1).sort_values(ascending=False)
check("share เป็น Series", lambda: isinstance(share, pd.Series))
check("เรียงเมนูจากมากไปน้อย", lambda: list(share.index) == list(exp.index))
check("เปอร์เซ็นต์ถูกต้อง (ทศนิยม 1 ตำแหน่ง)", lambda: np.allclose(share.to_numpy(dtype=float), exp.to_numpy(dtype=float), atol=0.051), "ยอดขายเมนู ÷ ยอดขายทั้งหมด × 100 แล้ว .round(1)")
` },
  ],
});

/* =====================================================================
   5 · Matplotlib
   ===================================================================== */
levels.push({
  id: 'plt', tier: 'basic', title: 'Matplotlib: เล่าเรื่องด้วยกราฟ', libs: ['Matplotlib'], packages: ['pandas', 'matplotlib'],
  blurb: 'วาดกราฟเส้น แท่ง กระจาย และฮิสโตแกรม เลือกกราฟให้ตรงกับคำถาม และวางหลายกราฟในรูปเดียว',
  note: '<b>ข้อความบนกราฟ</b> ใช้ภาษาอังกฤษ เพราะ Matplotlib ในเบราว์เซอร์ไม่มีฟอนต์ไทย ถ้ารันในเครื่องตัวเองตั้งฟอนต์ไทยได้ด้วย <code>plt.rcParams["font.family"] = "Tahoma"</code>',
  intro: [
    { title: 'กราฟเส้นแรก',
      html: '<p>รูปแบบมาตรฐานคือสร้าง <code>fig, ax</code> ด้วย <code>plt.subplots()</code> แล้วสั่งวาดผ่าน <code>ax</code> กราฟเส้นเหมาะกับข้อมูลที่เรียงตามเวลา</p>',
      code: py`
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
sales = [182, 165, 210, 248, 260, 231]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.plot(months, sales, marker="o")
ax.set_title("Monthly sales")
ax.set_xlabel("Month")
ax.set_ylabel("Sales (k THB)")
plt.show()
` },
    { title: 'กราฟแท่งจากผลของ pandas',
      html: '<p>กราฟแท่งใช้เปรียบเทียบหมวดหมู่ ส่ง index ของ Series เป็นแกน x และค่าเป็นความสูง</p>',
      code: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
by_branch = df.groupby("branch")["sales"].sum()

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.bar(by_branch.index, by_branch.values, color="tab:orange")
ax.set_ylabel("Sales (THB)")
plt.show()
` },
    { title: 'Scatter, histogram และหลายกราฟในรูปเดียว',
      html: '<p>scatter ดูความสัมพันธ์ของตัวแปรสองตัว histogram ดูการกระจายของตัวแปรเดียว <code>plt.subplots(1, 2)</code> สร้าง 2 กราฟเรียงซ้ายขวา</p>',
      code: py`
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(0)
temp = rng.uniform(27, 36, 40)
iced = 8 * temp - 160 + rng.normal(0, 8, 40)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.scatter(temp, iced)
ax1.set_xlabel("Temperature (C)")
ax1.set_ylabel("Iced drinks")
ax2.hist(iced, bins=8, edgecolor="white")
ax2.set_title("Iced drinks per day")
fig.tight_layout()
plt.show()
` },
    { title: 'วาดจาก DataFrame โดยตรง',
      html: '<p>DataFrame และ Series มีคำสั่ง <code>.plot()</code> ที่เรียก Matplotlib ให้ แต่ละคอลัมน์กลายเป็นหนึ่งเส้นพร้อมคำอธิบายเส้น (legend)</p><ul><li>เส้น: แนวโน้มตามเวลา</li><li>แท่ง: เปรียบเทียบหมวดหมู่</li><li>scatter: ความสัมพันธ์</li><li>histogram: การกระจาย</li></ul>',
      code: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
daily = df.groupby(["date", "branch"])["qty"].sum().unstack()
ax = daily.plot(marker="o", figsize=(6, 3.5))
ax.set_ylabel("Cups")
plt.show()
` },
  ],
  exercises: [
    { title: 'กราฟเส้นอุณหภูมิ', diff: 'ง่าย',
      prompt: '<p>วาดกราฟเส้นของ <code>temps</code> โดยใช้ <code>days</code> เป็นแกน x และตั้งชื่อกราฟว่า <code>"Temperature"</code></p>',
      starter: py`
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5, 6, 7]
temps = [31, 33, 34, 32, 35, 36, 34]

fig, ax = plt.subplots()
# วาดกราฟเส้น แล้วตั้งชื่อกราฟ

plt.show()
`,
      solution: py`
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5, 6, 7]
temps = [31, 33, 34, 32, 35, 36, 34]

fig, ax = plt.subplots()
ax.plot(days, temps)
ax.set_title("Temperature")
plt.show()
`,
      tests: py`
import numpy as np
axs = all_axes()
check("มีกราฟอย่างน้อย 1 รูป", lambda: len(axs) >= 1)
check("มีเส้นที่วาดจาก temps", lambda: any(np.array_equal(np.asarray(l.get_ydata(), dtype=float), [31, 33, 34, 32, 35, 36, 34]) for ax in axs for l in ax.get_lines()), "ใช้ ax.plot(days, temps)")
check('ชื่อกราฟคือ "Temperature"', lambda: any(ax.get_title() == "Temperature" for ax in axs), 'ax.set_title("Temperature")')
`,
      hints: ['<code>ax.plot(x, y)</code> วาดกราฟเส้น', '<code>ax.set_title("...")</code> ตั้งชื่อกราฟ'] },

    { title: 'กราฟแท่งจำนวนแก้วต่อเมนู', diff: 'กลาง',
      prompt: '<p>วาดกราฟแท่งจาก <code>qty_by_menu</code> และตั้งชื่อแกน x กับแกน y</p>',
      starter: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
qty_by_menu = df.groupby("menu")["qty"].sum()

fig, ax = plt.subplots(figsize=(6, 3.5))
# วาดกราฟแท่ง และตั้งชื่อแกน x กับแกน y

plt.show()
`,
      solution: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
qty_by_menu = df.groupby("menu")["qty"].sum()

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.bar(qty_by_menu.index, qty_by_menu.values)
ax.set_xlabel("Menu")
ax.set_ylabel("Cups")
plt.show()
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv").groupby("menu")["qty"].sum()
axs = all_axes()
bars = [p for ax in axs for p in ax.patches]
check("มีแท่ง 4 แท่ง", lambda: len(bars) == 4, "ax.bar(qty_by_menu.index, qty_by_menu.values)")
check("ความสูงของแท่งตรงกับจำนวนแก้ว", lambda: sorted(round(p.get_height()) for p in bars) == sorted(ref.tolist()))
check("ตั้งชื่อแกน x แล้ว", lambda: any(ax.get_xlabel() for ax in axs), "ax.set_xlabel(...)")
check("ตั้งชื่อแกน y แล้ว", lambda: any(ax.get_ylabel() for ax in axs), "ax.set_ylabel(...)")
`,
      hints: ['<code>ax.bar(ชื่อหมวด, ความสูง)</code> โดยชื่อหมวดคือ <code>qty_by_menu.index</code>', 'ชื่อแกนตั้งด้วย <code>ax.set_xlabel()</code> และ <code>ax.set_ylabel()</code>'] },

    { title: 'ฮิสโตแกรมค่าฝุ่น', diff: 'กลาง',
      prompt: '<p>วาด histogram ของค่า PM2.5 สถานี <code>Din Daeng</code> (ตัวแปร <code>din</code>) โดยแบ่ง <b>10 ช่อง</b></p><p class="muted">ไฟล์ <code>pm25_bkk.csv</code> มีคอลัมน์ date, station, pm25 และมีบางวันที่ไม่มีข้อมูล</p>',
      starter: py`
import pandas as pd
import matplotlib.pyplot as plt

pm = pd.read_csv("pm25_bkk.csv")
din = pm[pm["station"] == "Din Daeng"]["pm25"]

fig, ax = plt.subplots(figsize=(6, 3.5))
# วาด histogram ของ din แบ่ง 10 ช่อง

plt.show()
`,
      solution: py`
import pandas as pd
import matplotlib.pyplot as plt

pm = pd.read_csv("pm25_bkk.csv")
din = pm[pm["station"] == "Din Daeng"]["pm25"]

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.hist(din.dropna(), bins=10, edgecolor="white")
ax.set_xlabel("PM2.5")
ax.set_ylabel("Days")
plt.show()
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("pm25_bkk.csv")
d = ref[ref["station"] == "Din Daeng"]["pm25"].dropna()
axs = all_axes()
bars = [p for ax in axs for p in ax.patches]
check("มีแท่ง 10 ช่อง", lambda: len(bars) == 10, "ax.hist(din, bins=10)")
check("นับครบทุกวันที่มีข้อมูล", lambda: round(sum(p.get_height() for p in bars)) == len(d))
`,
      hints: ['<code>ax.hist(ข้อมูล, bins=จำนวนช่อง)</code>', 'ใช้ <code>din.dropna()</code> ตัดวันที่ไม่มีข้อมูลออกให้ชัดเจน'] },

    { title: 'สองกราฟในรูปเดียว', diff: 'ยาก',
      prompt: '<p>สร้างรูปที่มี 2 กราฟเรียงซ้ายขวา</p><ul><li>ซ้าย: กราฟเส้นของ <code>daily</code> (จำนวนแก้วรวมรายวัน)</li><li>ขวา: กราฟแท่งของ <code>by_branch</code> (จำนวนแก้วรวมรายสาขา)</li></ul>',
      starter: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
daily = df.groupby("date")["qty"].sum()
by_branch = df.groupby("branch")["qty"].sum()

# สร้าง fig ที่มี 2 กราฟซ้ายขวา

plt.show()
`,
      solution: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
daily = df.groupby("date")["qty"].sum()
by_branch = df.groupby("branch")["qty"].sum()

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))
ax1.plot(daily.index, daily.values, marker="o")
ax1.set_title("Cups per day")
ax2.bar(by_branch.index, by_branch.values)
ax2.set_title("Cups per branch")
fig.tight_layout()
plt.show()
`,
      tests: py`
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
ref = pd.read_csv("coffee_sales.csv")
daily0 = ref.groupby("date")["qty"].sum()
branch0 = ref.groupby("branch")["qty"].sum()
figs = [plt.figure(n) for n in plt.get_fignums()]
pair = next((f for f in figs if len(f.axes) == 2), None)
check("มีรูปที่มี 2 กราฟ", lambda: pair is not None, "fig, (ax1, ax2) = plt.subplots(1, 2)")
check("กราฟซ้ายเป็นเส้นของ daily", lambda: any(np.allclose(np.asarray(l.get_ydata(), dtype=float), daily0.to_numpy(dtype=float)) for l in pair.axes[0].get_lines()), "ax1.plot(daily.index, daily.values)")
check("กราฟขวาเป็นแท่งของ by_branch", lambda: sorted(round(p.get_height()) for p in pair.axes[1].patches) == sorted(branch0.tolist()), "ax2.bar(by_branch.index, by_branch.values)")
`,
      hints: ['<code>fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(9, 3.5))</code> ได้ 2 กราฟ', 'วาดเส้นที่ <code>ax1</code> และแท่งที่ <code>ax2</code>'] },
  ],
  exam: [
    { title: 'ความร้อนกับเครื่องดื่มเย็น',
      prompt: '<p>วาด scatter plot โดยให้ <code>temp</code> เป็นแกน x และ <code>iced</code> เป็นแกน y พร้อมชื่อแกนทั้งสองและชื่อกราฟ</p>',
      starter: py`
import matplotlib.pyplot as plt

temp = [27.5, 28.9, 29.4, 30.8, 31.2, 32.5, 33.0, 33.9, 34.6, 35.2, 30.1, 31.8]
iced = [62, 70, 75, 88, 84, 97, 101, 110, 108, 121, 80, 92]

plt.show()
`,
      solution: py`
import matplotlib.pyplot as plt

temp = [27.5, 28.9, 29.4, 30.8, 31.2, 32.5, 33.0, 33.9, 34.6, 35.2, 30.1, 31.8]
iced = [62, 70, 75, 88, 84, 97, 101, 110, 108, 121, 80, 92]

fig, ax = plt.subplots()
ax.scatter(temp, iced)
ax.set_xlabel("Temperature (C)")
ax.set_ylabel("Iced drinks sold")
ax.set_title("Hotter days sell more iced drinks")
plt.show()
`,
      tests: py`
import numpy as np
temp0 = [27.5, 28.9, 29.4, 30.8, 31.2, 32.5, 33.0, 33.9, 34.6, 35.2, 30.1, 31.8]
iced0 = [62, 70, 75, 88, 84, 97, 101, 110, 108, 121, 80, 92]
axs = all_axes()
pts = next((np.asarray(c.get_offsets()) for ax in axs for c in ax.collections if len(c.get_offsets()) == 12), None)
check("มี scatter 12 จุด", lambda: pts is not None, "ax.scatter(temp, iced)")
check("แกน x คืออุณหภูมิ แกน y คือยอดขาย", lambda: np.allclose(pts[:, 0], temp0) and np.allclose(pts[:, 1], iced0))
check("มีชื่อแกน x และแกน y", lambda: any(ax.get_xlabel() and ax.get_ylabel() for ax in axs))
check("มีชื่อกราฟ", lambda: any(ax.get_title() for ax in axs))
` },
    { title: 'จัดอันดับยอดขายสาขา',
      prompt: '<p>วาดกราฟแท่งของยอดขายรวม (<code>qty</code> × <code>price</code>) ของแต่ละสาขา โดยแท่งต้อง<b>เรียงจากมากไปน้อยจากซ้ายไปขวา</b> และมีชื่อกราฟ</p>',
      starter: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")

plt.show()
`,
      solution: py`
import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
ranked = df.groupby("branch")["sales"].sum().sort_values(ascending=False)

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.bar(ranked.index, ranked.values)
ax.set_title("Sales by branch")
ax.set_ylabel("Sales (THB)")
plt.show()
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv")
ref["sales"] = ref["qty"] * ref["price"]
exp = ref.groupby("branch")["sales"].sum().sort_values(ascending=False)
axs = all_axes()
ax3 = next((ax for ax in axs if len(ax.patches) == 3), None)
check("มีแท่ง 3 แท่ง", lambda: ax3 is not None)
check("แท่งเรียงจากมากไปน้อยจากซ้ายไปขวา", lambda: [round(p.get_height()) for p in sorted(ax3.patches, key=lambda p: p.get_x())] == [round(v) for v in exp.values], "เรียงด้วย sort_values(ascending=False) ก่อนวาด")
check("มีชื่อกราฟ", lambda: bool(ax3.get_title()))
` },
  ],
});

/* =====================================================================
   6 · NumPy advanced
   ===================================================================== */
levels.push({
  id: 'npx', tier: 'mid', title: 'NumPy ขั้นสูง: broadcasting และการจำลอง', libs: ['NumPy'], packages: ['numpy'],
  blurb: 'คำนวณข้ามมิติด้วย broadcasting ใช้ np.where และ np.select แทน if จัดอันดับด้วย argsort จำลองสถานการณ์แบบมอนติคาร์โล และแก้สมการด้วยพีชคณิตเชิงเส้น',
  intro: [
    { title: 'Broadcasting: คำนวณ array ต่างขนาดกัน',
      html: '<p>เมื่อ shape ไม่เท่ากัน NumPy จะขยายมิติที่มีขนาด 1 ให้เท่ากันเอง เช่น array (4, 2) ลบ array (2,) คือลบทุกแถวด้วยค่าชุดเดียวกัน และ (3, 1) × (3,) ได้ตาราง (3, 3)</p>',
      code: py`
import numpy as np

X = np.array([[50, 160], [62, 170], [80, 175], [55, 158]])   # น้ำหนัก, ส่วนสูง
print(X.mean(axis=0))
print(X - X.mean(axis=0))

prices = np.array([65, 55, 50])
discounts = np.array([[1.0], [0.9], [0.8]])
prices * discounts
` },
    { title: 'np.where และ np.select แทน if',
      html: '<p><code>np.where(เงื่อนไข, ค่าถ้าจริง, ค่าถ้าเท็จ)</code> เลือกทีละตัวทั้ง array ส่วน <code>np.select</code> ใช้เมื่อมีหลายเงื่อนไข โดยเลือกเงื่อนไขแรกที่เป็นจริง</p>',
      code: py`
import numpy as np

pm = np.array([22, 48, 75, 110, 36])
print(np.where(pm > 50, "unhealthy", "ok"))
np.select([pm <= 25, pm <= 50, pm <= 100], ["good", "moderate", "unhealthy"], default="hazardous")
` },
    { title: 'จัดอันดับด้วย argsort และนับด้วย unique',
      html: '<p><code>argsort</code> คืนตำแหน่งที่เรียงค่าจากน้อยไปมาก นำไปใช้หยิบ array อื่นตามลำดับเดียวกันได้ (fancy indexing)</p>',
      code: py`
import numpy as np

names = np.array(["Ann", "Bee", "Cat", "Dan", "Eve"])
scores = np.array([72, 95, 64, 88, 79])
order = np.argsort(scores)[::-1]
print(names[order][:3])

values, counts = np.unique(np.array([3, 1, 3, 2, 3, 1]), return_counts=True)
print(values, counts)
` },
    { title: 'ทำไมต้องเลี่ยง loop',
      html: '<p>คำสั่งของ NumPy ทำงานด้วยโค้ดภาษา C ภายใน จึงเร็วกว่า loop ของ Python มาก ลองเทียบเวลาดู</p>',
      code: py`
import time
import numpy as np

x = np.random.default_rng(0).random(200_000)

t = time.perf_counter()
total = 0.0
for v in x:
    total += v * v
loop_s = time.perf_counter() - t

t = time.perf_counter()
total2 = np.sum(x * x)
vec_s = time.perf_counter() - t
print(f"loop {loop_s:.3f} วินาที, numpy {vec_s:.4f} วินาที")
` },
    { title: 'จำลองแบบมอนติคาร์โล',
      html: '<p>สุ่มจำนวนมากแล้วนับสัดส่วนเพื่อประมาณความน่าจะเป็น ใช้ <code>np.random.default_rng(seed)</code> เพื่อให้สุ่มซ้ำได้ผลเดิม ตัวอย่างนี้ประมาณค่า π จากจุดที่ตกในวงกลม</p>',
      code: py`
import numpy as np

rng = np.random.default_rng(42)
pts = rng.random((100_000, 2))
inside = (pts ** 2).sum(axis=1) <= 1
print("ประมาณค่า pi:", 4 * inside.mean())
` },
    { title: 'พีชคณิตเชิงเส้น',
      html: '<p><code>@</code> คือการคูณเมทริกซ์ และ <code>np.linalg.solve</code> แก้ระบบสมการ เช่น 2x + y = 5 และ x + 3y = 10</p>',
      code: py`
import numpy as np

A = np.array([[2, 1], [1, 3]])
b = np.array([5, 10])
print(np.linalg.solve(A, b))
print(A @ np.array([1, 3]))
` },
  ],
  exercises: [
    { title: 'ปรับสเกลแต่ละคอลัมน์ให้อยู่ช่วง 0–1', diff: 'ง่าย',
      prompt: '<p><code>X</code> เก็บข้อมูล 5 คน 3 คอลัมน์ (อายุ, รายได้พันบาท, ชั่วโมงออกกำลังกายต่อสัปดาห์) ให้สร้าง <code>X_scaled</code> ด้วยสูตร</p><pre>(X − min ของคอลัมน์) ÷ (max ของคอลัมน์ − min ของคอลัมน์)</pre><p>โดยใช้ broadcasting ไม่ใช้ loop</p>',
      starter: py`
import numpy as np

X = np.array([
    [25, 18, 2],
    [32, 35, 5],
    [47, 62, 1],
    [51, 40, 7],
    [38, 27, 4],
])

X_scaled = ...
print(X_scaled.round(2))
`,
      solution: py`
import numpy as np

X = np.array([
    [25, 18, 2],
    [32, 35, 5],
    [47, 62, 1],
    [51, 40, 7],
    [38, 27, 4],
])

col_min = X.min(axis=0)
col_max = X.max(axis=0)
X_scaled = (X - col_min) / (col_max - col_min)
print(X_scaled.round(2))
`,
      tests: py`
import numpy as np
X0 = np.array([[25, 18, 2], [32, 35, 5], [47, 62, 1], [51, 40, 7], [38, 27, 4]])
exp = (X0 - X0.min(axis=0)) / (X0.max(axis=0) - X0.min(axis=0))
check("X_scaled มี shape (5, 3)", lambda: np.shape(X_scaled) == (5, 3))
check("ทุกคอลัมน์มีค่าต่ำสุด 0 และสูงสุด 1", lambda: bool(np.allclose(X_scaled.min(axis=0), 0) and np.allclose(X_scaled.max(axis=0), 1)), "min และ max ต้องคิดแยกคอลัมน์ด้วย axis=0")
check("ค่าถูกต้องทุกช่อง", lambda: np.allclose(X_scaled, exp))
`,
      hints: ['<code>X.min(axis=0)</code> ได้ค่าต่ำสุดของแต่ละคอลัมน์ (shape (3,))', 'array (5, 3) ลบ array (3,) ได้เลย NumPy จะลบให้ทุกแถว'] },

    { title: 'จัดระดับคุณภาพอากาศด้วย np.select', diff: 'กลาง',
      prompt: '<p>แปลงค่า PM2.5 ใน <code>pm</code> เป็นระดับ เก็บใน <code>levels</code></p><ul><li>ไม่เกิน 25: <code>"good"</code></li><li>ไม่เกิน 50: <code>"moderate"</code></li><li>ไม่เกิน 100: <code>"unhealthy"</code></li><li>เกิน 100: <code>"hazardous"</code></li></ul>',
      starter: py`
import numpy as np

pm = np.array([18, 42, 76, 25, 130, 51, 99, 8, 101, 50])

levels = ...
print(levels)
`,
      solution: py`
import numpy as np

pm = np.array([18, 42, 76, 25, 130, 51, 99, 8, 101, 50])

levels = np.select(
    [pm <= 25, pm <= 50, pm <= 100],
    ["good", "moderate", "unhealthy"],
    default="hazardous",
)
print(levels)
`,
      tests: py`
want = ["good", "moderate", "unhealthy", "good", "hazardous", "unhealthy", "unhealthy", "good", "hazardous", "moderate"]
check("levels มี 10 ค่า", lambda: len(levels) == 10)
check("ระดับถูกต้องทุกค่า", lambda: [str(v) for v in levels] == want, "ระวังขอบเขต: 25 ยังเป็น good และ 50 ยังเป็น moderate")
`,
      hints: ['<code>np.select(รายการเงื่อนไข, รายการค่า, default=ค่าที่เหลือ)</code>', 'เรียงเงื่อนไขจากน้อยไปมาก เพราะ np.select เลือกเงื่อนไขแรกที่เป็นจริง'] },

    { title: 'สามอันดับแรกด้วย argsort', diff: 'กลาง',
      prompt: '<p>หา</p><ul><li><code>top3</code> = ชื่อ 3 คนที่ได้คะแนนสูงสุด เรียงจากมากไปน้อย</li><li><code>above_avg</code> = ชื่อทุกคนที่ได้คะแนนมากกว่าค่าเฉลี่ย</li></ul>',
      starter: py`
import numpy as np

names = np.array(["Ann", "Bee", "Cat", "Dan", "Eve", "Fah", "Gun", "Hong"])
scores = np.array([72, 95, 64, 88, 79, 91, 58, 83])

top3 = ...
above_avg = ...
print(top3, above_avg)
`,
      solution: py`
import numpy as np

names = np.array(["Ann", "Bee", "Cat", "Dan", "Eve", "Fah", "Gun", "Hong"])
scores = np.array([72, 95, 64, 88, 79, 91, 58, 83])

top3 = names[np.argsort(scores)[::-1][:3]]
above_avg = names[scores > scores.mean()]
print(top3, above_avg)
`,
      tests: py`
check("top3 คือ Bee, Fah, Dan ตามลำดับ", lambda: [str(n) for n in top3] == ["Bee", "Fah", "Dan"], "np.argsort(scores) เรียงจากน้อยไปมาก กลับลำดับด้วย [::-1]")
check("above_avg คือคนที่คะแนนมากกว่าค่าเฉลี่ย", lambda: sorted(str(n) for n in above_avg) == ["Bee", "Dan", "Eve", "Fah", "Hong"], "names[scores > scores.mean()]")
`,
      hints: ['<code>np.argsort(scores)</code> ได้ตำแหน่งเรียงจากคะแนนน้อยไปมาก', 'นำตำแหน่งไปหยิบชื่อ: <code>names[ตำแหน่ง]</code>'] },

    { title: 'จำลองการทอยลูกเต๋า', diff: 'ยาก',
      prompt: '<p>จำลองการทอยลูกเต๋า 2 ลูก 100,000 ครั้งด้วย <code>rng</code> ที่ให้มา</p><ul><li><code>sums</code> = ผลรวมแต้มของแต่ละครั้ง (array 100,000 ค่า)</li><li><code>p_seven</code> = สัดส่วนครั้งที่ผลรวมเป็น 7</li></ul><p>ตามทฤษฎีควรได้ใกล้ 1/6 ≈ 0.1667</p>',
      starter: py`
import numpy as np

rng = np.random.default_rng(0)

sums = ...
p_seven = ...
print(p_seven)
`,
      solution: py`
import numpy as np

rng = np.random.default_rng(0)

dice = rng.integers(1, 7, size=(100_000, 2))
sums = dice.sum(axis=1)
p_seven = (sums == 7).mean()
print(p_seven)
`,
      tests: py`
import numpy as np
check("sums มี 100,000 ค่า", lambda: np.shape(sums) == (100_000,), "สุ่มเป็น shape (100000, 2) แล้ว sum(axis=1)")
check("ผลรวมอยู่ระหว่าง 2 ถึง 12", lambda: int(np.min(sums)) == 2 and int(np.max(sums)) == 12, "rng.integers(1, 7) สุ่ม 1 ถึง 6 เพราะตัวท้ายไม่รวม")
check("p_seven ใกล้ 1/6", lambda: abs(float(p_seven) - 1 / 6) < 0.01)
check("p_seven คำนวณจาก sums", lambda: approx(p_seven, np.mean(np.asarray(sums) == 7)))
`,
      hints: ['<code>rng.integers(1, 7, size=(100_000, 2))</code> ได้ลูกเต๋า 2 ลูกต่อแถว', 'ค่าเฉลี่ยของ array True/False คือสัดส่วนของ True'] },
  ],
  exam: [
    { title: 'ตารางระยะทางระหว่างสาขา',
      prompt: '<p><code>points</code> เก็บพิกัด (x, y) ของ 6 สาขา ให้หา</p><ul><li><code>D</code> = ระยะทางแบบยุคลิดระหว่างทุกคู่ shape (6, 6) โดยใช้ broadcasting</li><li><code>nearest</code> = index ของสาขาที่ใกล้ที่สุดของแต่ละสาขา ไม่นับตัวเอง (6 ค่า)</li></ul>',
      starter: py`
import numpy as np

points = np.array([[0, 0], [3, 4], [6, 0], [1, 1], [7, 5], [2, 6]])

D = ...
nearest = ...
print(D.round(2))
print(nearest)
`,
      solution: py`
import numpy as np

points = np.array([[0, 0], [3, 4], [6, 0], [1, 1], [7, 5], [2, 6]])

diff = points[:, None, :] - points[None, :, :]
D = np.sqrt((diff ** 2).sum(axis=2))
D_no_self = D + np.diag(np.full(len(points), np.inf))
nearest = D_no_self.argmin(axis=1)
print(D.round(2))
print(nearest)
`,
      tests: py`
import numpy as np
p0 = np.array([[0, 0], [3, 4], [6, 0], [1, 1], [7, 5], [2, 6]], dtype=float)
D0 = np.sqrt(((p0[:, None, :] - p0[None, :, :]) ** 2).sum(axis=2))
check("D มี shape (6, 6)", lambda: np.shape(D) == (6, 6))
check("ระยะทางถูกต้องทุกคู่", lambda: np.allclose(D, D0))
check("nearest ถูกต้อง", lambda: [int(v) for v in nearest] == [3, 5, 1, 0, 1, 1])
` },
    { title: 'หาเส้นตรงที่เข้ากับข้อมูล',
      prompt: '<p>หาเส้นตรง y = a·x + b ที่เข้ากับข้อมูลมากที่สุด (least squares) ด้วย <code>np.polyfit</code> หรือ <code>np.linalg.lstsq</code> เก็บความชันใน <code>a</code> จุดตัดใน <code>b</code> แล้วทำนายยอดขายที่อุณหภูมิ 40 องศาเก็บใน <code>y40</code></p>',
      starter: py`
import numpy as np

temp = np.array([28, 29.5, 31, 32, 33.5, 34, 35.5, 36])
iced = np.array([61, 68, 79, 84, 95, 97, 108, 112])

a = ...
b = ...
y40 = ...
print(a, b, y40)
`,
      solution: py`
import numpy as np

temp = np.array([28, 29.5, 31, 32, 33.5, 34, 35.5, 36])
iced = np.array([61, 68, 79, 84, 95, 97, 108, 112])

a, b = np.polyfit(temp, iced, 1)
y40 = a * 40 + b
print(a, b, y40)
`,
      tests: py`
import numpy as np
a0, b0 = np.polyfit([28, 29.5, 31, 32, 33.5, 34, 35.5, 36], [61, 68, 79, 84, 95, 97, 108, 112], 1)
check("ความชัน a ถูกต้อง", lambda: approx(a, a0, 1e-6))
check("จุดตัด b ถูกต้อง", lambda: approx(b, b0, 1e-6))
check("y40 ถูกต้อง", lambda: approx(y40, a0 * 40 + b0, 1e-6))
` },
  ],
});

/* =====================================================================
   7 · pandas advanced
   ===================================================================== */
const LOOKUP_NOTE = '<p>นอกจาก <code>coffee_sales.csv</code> ยังมี <code>menu.csv</code> (menu, category, cost = ต้นทุนต่อแก้ว) และ <code>branches.csv</code> (branch, district, seats, opened) โดยแต่ละไฟล์มีหนึ่งแถวที่ยังไม่มียอดขาย คือเมนู Matcha Latte และสาขา Sathorn</p>';
levels.push({
  id: 'pdx', tier: 'mid', title: 'pandas ขั้นสูง: รวม ปรับรูป และแปลงข้อมูล', libs: ['pandas'], packages: ['pandas'],
  blurb: 'รวมหลายตารางด้วย merge เลือกชนิด join ให้ถูก ปรับรูปตารางด้วย melt และ pivot ทำความสะอาดข้อความด้วย .str และคำนวณภายในกลุ่มด้วย transform',
  intro: [
    { title: 'merge: รวมสองตาราง', html: LOOKUP_NOTE + '<p><code>merge</code> จับคู่แถวด้วยคอลัมน์ที่มีร่วมกัน เหมือน VLOOKUP หรือ JOIN ใน SQL</p>',
      code: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
menu = pd.read_csv("menu.csv")
merged = sales.merge(menu, on="menu", how="left")
merged["profit"] = merged["qty"] * (merged["price"] - merged["cost"])
merged.head()
` },
    { title: 'ชนิดของ join',
      html: '<ul><li><code>inner</code> เก็บเฉพาะแถวที่จับคู่ได้ทั้งสองฝั่ง</li><li><code>left</code> เก็บทุกแถวของตารางซ้าย ฝั่งที่หาคู่ไม่ได้เป็น NaN</li><li><code>outer</code> เก็บทุกแถวของทั้งสองตาราง</li></ul><p><code>indicator=True</code> บอกว่าแต่ละแถวมาจากฝั่งไหน</p>',
      code: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
branches = pd.read_csv("branches.csv")
total = sales.groupby("branch", as_index=False)["qty"].sum()
branches.merge(total, on="branch", how="left", indicator=True)
` },
    { title: 'melt และ pivot: ตารางกว้างกับตารางยาว',
      html: '<p>ตารางกว้างอ่านง่ายสำหรับคน แต่ pandas และกราฟส่วนใหญ่ชอบตารางยาว (หนึ่งแถวต่อหนึ่งค่า) <code>melt</code> แปลงกว้างเป็นยาว ส่วน <code>pivot</code> แปลงกลับ</p>',
      code: py`
import pandas as pd

wide = pd.DataFrame({"branch": ["Siam", "Ari"], "Jan": [520, 410], "Feb": [480, 430], "Mar": [610, 455]})
long = wide.melt(id_vars="branch", var_name="month", value_name="cups")
print(long)
long.pivot(index="month", columns="branch", values="cups")
` },
    { title: 'assign, map และ method chaining',
      html: '<p>ต่อคำสั่งเป็นสายในวงเล็บ อ่านจากบนลงล่างเหมือนขั้นตอนการทำงาน <code>assign</code> สร้างคอลัมน์ใหม่โดยไม่แก้ตารางเดิม และ <code>query</code> กรองด้วยข้อความเงื่อนไข</p>',
      code: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
(sales
 .assign(sales=lambda d: d["qty"] * d["price"],
         size=lambda d: d["qty"].map(lambda q: "big" if q >= 15 else "small"))
 .query("branch == 'Siam'")
 .sort_values("sales", ascending=False)
 .head())
` },
    { title: 'ข้อความด้วย .str และการแบ่งช่วงด้วย cut',
      html: '<p>คอลัมน์ข้อความมีคำสั่งชุด <code>.str</code> เช่น strip, lower, title, contains, split และ extract ส่วน <code>pd.cut</code> แบ่งตัวเลขเป็นช่วงพร้อมตั้งชื่อ</p>',
      code: py`
import pandas as pd

s = pd.Series(["  latte (hot) ", "MOCHA (iced)", "thai tea (iced)"])
clean = s.str.strip().str.lower()
print(clean.str.split(" (", regex=False, expand=True))

ages = pd.Series([17, 22, 35, 48, 63])
pd.cut(ages, bins=[0, 18, 35, 60, 120], labels=["teen", "young", "adult", "senior"])
` },
    { title: 'transform และ rank: คำนวณภายในกลุ่ม',
      html: '<p><code>transform</code> คืนผลของกลุ่มกลับมาทุกแถว ใช้หาสัดส่วนภายในกลุ่มได้ ส่วน <code>rank</code> จัดอันดับภายในกลุ่ม</p>',
      code: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
sales["branch_total"] = sales.groupby("branch")["qty"].transform("sum")
sales["share"] = (sales["qty"] / sales["branch_total"]).round(3)
sales["rank_in_branch"] = sales.groupby("branch")["qty"].rank(ascending=False, method="first")
sales.sort_values(["branch", "rank_in_branch"]).head(6)
` },
  ],
  exercises: [
    { title: 'รวมตารางแล้วหากำไร', diff: 'ง่าย',
      prompt: '<p>รวม <code>sales</code> กับ <code>menu</code> ด้วยคอลัมน์ <code>menu</code> เก็บใน <code>merged</code> แล้ว</p><ul><li>สร้างคอลัมน์ <code>profit</code> = qty × (price − cost)</li><li>หา <code>profit_by_menu</code> = กำไรรวมของแต่ละเมนู (Series)</li></ul>',
      starter: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
menu = pd.read_csv("menu.csv")

merged = ...
profit_by_menu = ...
profit_by_menu
`,
      solution: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
menu = pd.read_csv("menu.csv")

merged = sales.merge(menu, on="menu", how="left")
merged["profit"] = merged["qty"] * (merged["price"] - merged["cost"])
profit_by_menu = merged.groupby("menu")["profit"].sum()
profit_by_menu
`,
      tests: py`
import pandas as pd
s = pd.read_csv("coffee_sales.csv").merge(pd.read_csv("menu.csv"), on="menu", how="left")
s["profit"] = s["qty"] * (s["price"] - s["cost"])
exp = s.groupby("menu")["profit"].sum()
check("merged มีคอลัมน์ cost และ profit", lambda: {"cost", "profit"} <= set(merged.columns), 'sales.merge(menu, on="menu")')
check("merged ยังมี 36 แถวเท่าเดิม", lambda: len(merged) == 36)
check("profit_by_menu ถูกต้อง", lambda: all(approx(profit_by_menu[m], v) for m, v in exp.items()))
`,
      hints: ['<code>sales.merge(menu, on="menu", how="left")</code>', 'แล้วสร้าง profit และ groupby menu เหมือนระดับก่อน'] },

    { title: 'รายงานทุกสาขาด้วย left join', diff: 'กลาง',
      prompt: '<p>สร้าง <code>report</code> ที่มี<b>ทุกสาขา</b>จาก <code>branches</code> (รวม Sathorn ที่ยังไม่มียอดขาย) พร้อมคอลัมน์ <code>total_qty</code> โดยสาขาที่ไม่มียอดขายให้เป็น 0 และหา <code>no_sales</code> = list ชื่อสาขาที่ไม่มียอดขาย</p>',
      starter: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
branches = pd.read_csv("branches.csv")
total = sales.groupby("branch", as_index=False)["qty"].sum().rename(columns={"qty": "total_qty"})

report = ...
no_sales = ...
report
`,
      solution: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")
branches = pd.read_csv("branches.csv")
total = sales.groupby("branch", as_index=False)["qty"].sum().rename(columns={"qty": "total_qty"})

report = branches.merge(total, on="branch", how="left")
no_sales = report.loc[report["total_qty"].isna(), "branch"].tolist()
report["total_qty"] = report["total_qty"].fillna(0)
report
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("coffee_sales.csv").groupby("branch")["qty"].sum()
check("report มีครบ 4 สาขา", lambda: sorted(report["branch"]) == ["Ari", "Sathorn", "Siam", "Thonglor"], 'ใช้ branches.merge(total, on="branch", how="left")')
check("total_qty ถูกต้อง และสาขาที่ไม่มียอดขายเป็น 0", lambda: all(approx(r.total_qty, ref.get(r.branch, 0)) for r in report.itertuples()), "เติม NaN ด้วย .fillna(0)")
check('no_sales คือ ["Sathorn"]', lambda: list(no_sales) == ["Sathorn"])
`,
      hints: ['ใช้ branches เป็นตารางซ้าย แล้ว <code>how="left"</code>', 'หาสาขาที่ไม่มียอดขายจากแถวที่ total_qty เป็น NaN ก่อนเติม 0'] },

    { title: 'แปลงตารางกว้างเป็นตารางยาว', diff: 'กลาง',
      prompt: '<p><code>wide</code> เก็บจำนวนแก้วรายเดือน หนึ่งคอลัมน์ต่อเดือน ให้</p><ul><li>แปลงเป็น <code>long</code> ที่มีคอลัมน์ <code>branch</code>, <code>month</code>, <code>cups</code></li><li>หา <code>best</code> = ชื่อเดือนที่ขายรวมทุกสาขาได้มากที่สุด</li></ul>',
      starter: py`
import pandas as pd

wide = pd.DataFrame({
    "branch": ["Siam", "Ari", "Thonglor"],
    "Jan": [520, 410, 380],
    "Feb": [480, 430, 405],
    "Mar": [610, 455, 470],
    "Apr": [590, 470, 520],
})

long = ...
best = ...
print(best)
long
`,
      solution: py`
import pandas as pd

wide = pd.DataFrame({
    "branch": ["Siam", "Ari", "Thonglor"],
    "Jan": [520, 410, 380],
    "Feb": [480, 430, 405],
    "Mar": [610, 455, 470],
    "Apr": [590, 470, 520],
})

long = wide.melt(id_vars="branch", var_name="month", value_name="cups")
best = long.groupby("month")["cups"].sum().idxmax()
print(best)
long
`,
      tests: py`
check("long มีคอลัมน์ branch, month, cups", lambda: set(long.columns) == {"branch", "month", "cups"}, 'wide.melt(id_vars="branch", var_name="month", value_name="cups")')
check("long มี 12 แถว (3 สาขา × 4 เดือน)", lambda: len(long) == 12)
check("ค่าใน long ถูกต้อง", lambda: int(long[(long["branch"] == "Ari") & (long["month"] == "Mar")]["cups"].iloc[0]) == 455)
check('best คือ "Apr"', lambda: best == "Apr", 'long.groupby("month")["cups"].sum().idxmax()')
`,
      hints: ['<code>id_vars</code> คือคอลัมน์ที่เก็บไว้เหมือนเดิม คอลัมน์ที่เหลือจะถูกแปลงเป็นแถว', 'ตั้งชื่อคอลัมน์ใหม่ด้วย <code>var_name</code> และ <code>value_name</code>'] },

    { title: 'ทำความสะอาดข้อความ', diff: 'ยาก',
      prompt: '<p><code>raw</code> เป็นรายการสั่งที่พิมพ์มาไม่เป็นระเบียบ ให้สร้าง DataFrame <code>orders</code> ที่มีคอลัมน์</p><ul><li><code>menu</code> ขึ้นต้นตัวใหญ่ทุกคำ เช่น <code>"Thai Tea"</code></li><li><code>temp</code> เป็น <code>"hot"</code> หรือ <code>"iced"</code> ตัวเล็ก</li></ul><p>แล้วหา <code>iced_share</code> = สัดส่วนรายการที่เป็น iced</p>',
      starter: py`
import pandas as pd

raw = pd.Series([
    "  latte (HOT)", "Mocha (iced) ", "thai tea (Iced)", "AMERICANO (hot)",
    "latte (iced)", " Thai Tea (ICED)", "mocha (Hot)", "americano (iced)",
])

orders = ...
iced_share = ...
print(iced_share)
orders
`,
      solution: py`
import pandas as pd

raw = pd.Series([
    "  latte (HOT)", "Mocha (iced) ", "thai tea (Iced)", "AMERICANO (hot)",
    "latte (iced)", " Thai Tea (ICED)", "mocha (Hot)", "americano (iced)",
])

clean = raw.str.strip().str.lower()
orders = clean.str.extract(r"^(?P<menu>.+?) \((?P<temp>hot|iced)\)$")
orders["menu"] = orders["menu"].str.title()
iced_share = (orders["temp"] == "iced").mean()
print(iced_share)
orders
`,
      tests: py`
want_menu = ["Latte", "Mocha", "Thai Tea", "Americano", "Latte", "Thai Tea", "Mocha", "Americano"]
want_temp = ["hot", "iced", "iced", "hot", "iced", "iced", "hot", "iced"]
check("orders มีคอลัมน์ menu และ temp", lambda: {"menu", "temp"} <= set(orders.columns))
check("menu สะอาดและขึ้นต้นตัวใหญ่ทุกคำ", lambda: list(orders["menu"]) == want_menu, "ใช้ .str.strip() และ .str.title()")
check("temp เป็น hot หรือ iced ตัวเล็ก", lambda: list(orders["temp"]) == want_temp, "ใช้ .str.lower() ก่อนแยกข้อความ")
check("iced_share ถูกต้อง", lambda: approx(iced_share, 5 / 8))
`,
      hints: ['เริ่มจาก <code>raw.str.strip().str.lower()</code>', 'แยกด้วย <code>.str.split(" (", regex=False, expand=True)</code> แล้วตัดวงเล็บปิดด้วย <code>.str.rstrip(")")</code>'] },
  ],
  exam: [
    { title: 'เมนูขายดีของแต่ละสาขา',
      prompt: '<p>หาเมนูที่มีจำนวนแก้วรวมมากที่สุดของแต่ละสาขา เก็บเป็น Series ชื่อ <code>top_menu</code> ที่ index เป็นชื่อสาขา และค่าเป็นชื่อเมนู</p>',
      starter: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")

top_menu = ...
top_menu
`,
      solution: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")

totals = sales.groupby(["branch", "menu"])["qty"].sum().reset_index()
top_menu = totals.loc[totals.groupby("branch")["qty"].idxmax()].set_index("branch")["menu"]
top_menu
`,
      tests: py`
import pandas as pd
t = pd.read_csv("coffee_sales.csv").groupby(["branch", "menu"])["qty"].sum()
check("top_menu เป็น Series ที่มีครบ 3 สาขา", lambda: isinstance(top_menu, pd.Series) and set(top_menu.index) == {"Siam", "Ari", "Thonglor"})
check("เมนูของแต่ละสาขาถูกต้อง", lambda: all(t[(b, m)] == t[b].max() for b, m in top_menu.items()))
` },
    { title: 'แบ่งระดับยอดขายด้วย cut',
      prompt: '<p>เพิ่มคอลัมน์ <code>qty_level</code> ใน <code>sales</code> ด้วย <code>pd.cut</code> โดยแบ่ง qty เป็น</p><ul><li><code>"low"</code> น้อยกว่า 8</li><li><code>"mid"</code> 8 ถึง 14</li><li><code>"high"</code> 15 ขึ้นไป</li></ul><p>แล้วหา <code>level_counts</code> = จำนวนแถวของแต่ละระดับ</p>',
      starter: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")

level_counts = ...
level_counts
`,
      solution: py`
import pandas as pd

sales = pd.read_csv("coffee_sales.csv")

sales["qty_level"] = pd.cut(sales["qty"], bins=[0, 8, 15, 1000], labels=["low", "mid", "high"], right=False)
level_counts = sales["qty_level"].value_counts()
level_counts
`,
      tests: py`
import pandas as pd
q = pd.read_csv("coffee_sales.csv")["qty"]
want = q.map(lambda v: "low" if v < 8 else "mid" if v < 15 else "high")
check("sales มีคอลัมน์ qty_level", lambda: "qty_level" in sales.columns)
check("ระดับของทุกแถวถูกต้อง", lambda: list(sales["qty_level"].astype(str)) == list(want), "ใช้ right=False เพื่อให้ขอบซ้ายรวมอยู่ในช่วง เช่น 8 อยู่ใน mid")
check("level_counts ถูกต้อง", lambda: all(int(level_counts[k]) == int(v) for k, v in want.value_counts().items()))
` },
  ],
});

/* =====================================================================
   8 · Time series
   ===================================================================== */
const DAILY_NOTE = '<p><code>daily_sales.csv</code> คือยอดขายรายวันของร้านตลอดปี 2024 (366 วัน ข้อมูลจำลอง) มีคอลัมน์ <code>date</code>, <code>sales</code> (บาท), <code>customers</code>, <code>temp_c</code> (อุณหภูมิสูงสุด), <code>rain_mm</code> และ <code>promo</code> (1 = วันที่มีโปรโมชัน)</p>';
const DAILY_LOAD = py`
import pandas as pd

daily = pd.read_csv("daily_sales.csv", parse_dates=["date"], index_col="date")
` + '\n';
const DAILY_REF = py`
import numpy as np
import pandas as pd
ref = pd.read_csv("daily_sales.csv", parse_dates=["date"], index_col="date")
` + '\n';
levels.push({
  id: 'ts', tier: 'mid', title: 'อนุกรมเวลา: ยอดขายรายวันทั้งปี', libs: ['pandas', 'Matplotlib'], packages: ['pandas', 'matplotlib'],
  blurb: 'ใช้วันที่เป็น index เลือกช่วงเวลา สรุปรายเดือนด้วย resample ทำค่าเฉลี่ยเคลื่อนที่ด้วย rolling และเทียบการเปลี่ยนแปลงด้วย shift และ pct_change',
  note: DAILY_NOTE,
  intro: [
    { title: 'ใช้วันที่เป็น index',
      html: '<p><code>parse_dates</code> แปลงข้อความเป็นวันที่ และ <code>index_col="date"</code> ตั้งวันที่เป็น index ทำให้ใช้คำสั่งอนุกรมเวลาได้ทั้งหมด</p>',
      code: DAILY_LOAD + py`
print(daily.index.min(), "ถึง", daily.index.max(), len(daily), "วัน")
daily.head()
` },
    { title: 'เลือกช่วงเวลาด้วยข้อความ',
      html: '<p>เมื่อ index เป็นวันที่ ใส่ข้อความ <code>"2024-03"</code> เพื่อเลือกทั้งเดือน หรือ slice ช่วงวันที่ได้เลย</p>',
      code: DAILY_LOAD + py`
print("ยอดขายมีนาคม:", daily.loc["2024-03", "sales"].sum())
daily.loc["2024-06-01":"2024-06-07"]
` },
    { title: 'resample: สรุปตามช่วงเวลา',
      html: '<p><code>resample("ME")</code> จัดกลุ่มรายเดือน (ME = สิ้นเดือน) <code>"W"</code> รายสัปดาห์ แล้วต่อด้วย sum หรือ mean เหมือน groupby</p>',
      code: DAILY_LOAD + py`
monthly = daily["sales"].resample("ME").sum()
monthly.index = monthly.index.strftime("%b")
monthly
` },
    { title: 'rolling: ค่าเฉลี่ยเคลื่อนที่',
      html: '<p>ยอดขายรายวันแกว่งมาก ค่าเฉลี่ย 7 วันช่วยให้เห็นแนวโน้มชัดขึ้น 6 วันแรกเป็น NaN เพราะข้อมูลยังไม่ครบ 7 วัน</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(9, 3.5))
ax.plot(daily.index, daily["sales"], linewidth=0.8, alpha=0.5, label="daily")
ax.plot(daily.index, daily["sales"].rolling(7).mean(), linewidth=2, label="7-day average")
ax.set_ylabel("Sales (THB)")
ax.legend()
plt.show()
` },
    { title: 'shift, diff และ pct_change',
      html: '<p><code>shift(1)</code> เลื่อนค่าลงหนึ่งแถว (ค่าเมื่อวาน) <code>diff()</code> คือส่วนต่างจากแถวก่อน และ <code>pct_change()</code> คือเปอร์เซ็นต์การเปลี่ยนแปลง</p>',
      code: DAILY_LOAD + py`
s = daily["sales"]
pd.DataFrame({
    "sales": s,
    "yesterday": s.shift(1),
    "change": s.diff(),
    "pct": s.pct_change().mul(100).round(1),
}).head(8)
` },
    { title: 'วันในสัปดาห์',
      html: '<p>index วันที่มี <code>day_name()</code>, <code>dayofweek</code> (จันทร์ = 0) และ <code>month</code> ให้ใช้จัดกลุ่ม</p>',
      code: DAILY_LOAD + py`
by_day = daily.groupby(daily.index.day_name())["sales"].mean()
order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
by_day.reindex(order).round(0)
` },
  ],
  exercises: [
    { title: 'ยอดขายเดือนมีนาคมและวันที่ขายดีที่สุด', diff: 'ง่าย',
      prompt: '<p>หา</p><ul><li><code>march_total</code> = ยอดขายรวมของเดือนมีนาคม 2024</li><li><code>best_day</code> = วันที่ที่ยอดขายสูงสุดทั้งปี</li></ul>',
      starter: DAILY_LOAD + py`
march_total = ...
best_day = ...
print(march_total, best_day)
`,
      solution: DAILY_LOAD + py`
march_total = daily.loc["2024-03", "sales"].sum()
best_day = daily["sales"].idxmax()
print(march_total, best_day)
`,
      tests: DAILY_REF + py`
check("march_total ถูกต้อง", lambda: approx(march_total, ref.loc["2024-03", "sales"].sum()), 'daily.loc["2024-03", "sales"].sum()')
check("best_day ถูกต้อง", lambda: pd.Timestamp(best_day) == ref["sales"].idxmax(), 'daily["sales"].idxmax() คืนวันที่ของค่ามากสุด')
`,
      hints: ['เลือกทั้งเดือนด้วย <code>daily.loc["2024-03", "sales"]</code>', '<code>idxmax()</code> คืน index (ซึ่งเป็นวันที่) ของค่ามากสุด'] },

    { title: 'ค่าเฉลี่ยรายเดือน', diff: 'กลาง',
      prompt: '<p>หา</p><ul><li><code>monthly_mean</code> = ยอดขายเฉลี่ยต่อวันของแต่ละเดือน (12 ค่า) ด้วย <code>resample</code></li><li><code>best_month</code> = ชื่อเดือนแบบย่อภาษาอังกฤษ เช่น <code>"Apr"</code> ที่ค่าเฉลี่ยสูงสุด</li></ul>',
      starter: DAILY_LOAD + py`
monthly_mean = ...
best_month = ...
print(best_month)
monthly_mean
`,
      solution: DAILY_LOAD + py`
monthly_mean = daily["sales"].resample("ME").mean()
best_month = monthly_mean.idxmax().strftime("%b")
print(best_month)
monthly_mean
`,
      tests: DAILY_REF + py`
m = ref["sales"].resample("ME").mean()
check("monthly_mean มี 12 ค่า", lambda: len(monthly_mean) == 12, 'daily["sales"].resample("ME").mean()')
check("ค่าเฉลี่ยของแต่ละเดือนถูกต้อง", lambda: np.allclose(np.asarray(monthly_mean, dtype=float), m.to_numpy()))
check("best_month ถูกต้อง", lambda: best_month == m.idxmax().strftime("%b"), 'แปลงวันที่เป็นชื่อเดือนด้วย .strftime("%b")')
`,
      hints: ['<code>resample("ME").mean()</code> ได้ค่าเฉลี่ยรายเดือน', 'index ที่ได้เป็นวันสิ้นเดือน ใช้ <code>.strftime("%b")</code> แปลงเป็นชื่อเดือน'] },

    { title: 'ค่าเฉลี่ยเคลื่อนที่ 7 วัน', diff: 'กลาง',
      prompt: '<p>หา</p><ul><li><code>ma7</code> = ค่าเฉลี่ยเคลื่อนที่ 7 วันของยอดขาย (Series ยาวเท่าข้อมูลเดิม)</li><li><code>peak_day</code> = วันที่ที่ ma7 สูงที่สุด</li></ul>',
      starter: DAILY_LOAD + py`
ma7 = ...
peak_day = ...
print(peak_day)
ma7.head(10)
`,
      solution: DAILY_LOAD + py`
ma7 = daily["sales"].rolling(7).mean()
peak_day = ma7.idxmax()
print(peak_day)
ma7.head(10)
`,
      tests: DAILY_REF + py`
r = ref["sales"].rolling(7).mean()
check("ma7 ยาว 366 ค่า", lambda: len(ma7) == 366)
check("ค่าเฉลี่ยเคลื่อนที่ถูกต้อง (6 วันแรกเป็น NaN)", lambda: np.allclose(np.asarray(ma7, dtype=float), r.to_numpy(), equal_nan=True), 'daily["sales"].rolling(7).mean()')
check("peak_day ถูกต้อง", lambda: pd.Timestamp(peak_day) == r.idxmax())
`,
      hints: ['<code>.rolling(7).mean()</code>'] },

    { title: 'วันไหนในสัปดาห์ขายดี', diff: 'ยาก',
      prompt: '<p>หา</p><ul><li><code>by_weekday</code> = ยอดขายเฉลี่ยของแต่ละวันในสัปดาห์ เรียง Monday ถึง Sunday</li><li><code>weekend_lift</code> = ค่าเฉลี่ยของทุกวันเสาร์–อาทิตย์สูงกว่าค่าเฉลี่ยของทุกวันจันทร์–ศุกร์กี่เปอร์เซ็นต์</li></ul>',
      starter: DAILY_LOAD + py`
order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

by_weekday = ...
weekend_lift = ...
print(round(weekend_lift, 1), "%")
by_weekday
`,
      solution: DAILY_LOAD + py`
order = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

by_weekday = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)
is_weekend = daily.index.dayofweek >= 5
weekend_lift = (daily.loc[is_weekend, "sales"].mean() / daily.loc[~is_weekend, "sales"].mean() - 1) * 100
print(round(weekend_lift, 1), "%")
by_weekday
`,
      tests: DAILY_REF + py`
order0 = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
bw = ref.groupby(ref.index.day_name())["sales"].mean().reindex(order0)
we = ref.index.dayofweek >= 5
lift = (ref.loc[we, "sales"].mean() / ref.loc[~we, "sales"].mean() - 1) * 100
check("by_weekday เรียง Monday ถึง Sunday", lambda: list(by_weekday.index) == order0, "ใช้ .reindex(order)")
check("ค่าเฉลี่ยแต่ละวันถูกต้อง", lambda: np.allclose(np.asarray(by_weekday, dtype=float), bw.to_numpy()))
check("weekend_lift ถูกต้อง", lambda: approx(weekend_lift, lift, 0.01), "ค่าเฉลี่ยเสาร์–อาทิตย์ ÷ ค่าเฉลี่ยจันทร์–ศุกร์ − 1 แล้วคูณ 100")
`,
      hints: ['จัดกลุ่มด้วย <code>daily.index.day_name()</code> แล้วเรียงด้วย <code>.reindex(order)</code>', '<code>daily.index.dayofweek >= 5</code> คือเสาร์และอาทิตย์'] },
  ],
  exam: [
    { title: 'การเติบโตรายเดือน',
      prompt: '<p>หา</p><ul><li><code>growth</code> = เปอร์เซ็นต์การเปลี่ยนแปลงของยอดขายรวมรายเดือนเทียบกับเดือนก่อนหน้า (12 ค่า ค่าแรกเป็น NaN)</li><li><code>best_growth_month</code> = เลขเดือน (1–12) ที่โตมากที่สุด</li></ul>',
      starter: DAILY_LOAD + py`
growth = ...
best_growth_month = ...
print(best_growth_month)
growth
`,
      solution: DAILY_LOAD + py`
monthly = daily["sales"].resample("ME").sum()
growth = monthly.pct_change() * 100
best_growth_month = growth.idxmax().month
print(best_growth_month)
growth
`,
      tests: DAILY_REF + py`
g = ref["sales"].resample("ME").sum().pct_change() * 100
check("growth มี 12 ค่า", lambda: len(growth) == 12)
check("เปอร์เซ็นต์ถูกต้อง (ค่าแรกเป็น NaN)", lambda: np.allclose(np.asarray(growth, dtype=float), g.to_numpy(), equal_nan=True))
check("best_growth_month ถูกต้อง", lambda: int(best_growth_month) == g.idxmax().month)
` },
    { title: 'กราฟยอดขายพร้อมแนวโน้ม 30 วัน',
      prompt: '<p>วาดกราฟเส้นของยอดขายรายวัน และเส้นค่าเฉลี่ยเคลื่อนที่ 30 วันบนกราฟเดียวกัน พร้อม legend และชื่อกราฟ</p>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(9, 3.5))
ax.plot(daily.index, daily["sales"], linewidth=0.8, alpha=0.5, label="daily sales")
ax.plot(daily.index, daily["sales"].rolling(30).mean(), linewidth=2, label="30-day average")
ax.set_title("Daily sales in 2024")
ax.legend()
plt.show()
`,
      tests: DAILY_REF + py`
r30 = ref["sales"].rolling(30).mean().to_numpy()
ax2 = next((ax for ax in all_axes() if len(ax.get_lines()) >= 2), None)
check("มีกราฟที่มีอย่างน้อย 2 เส้น", lambda: ax2 is not None)
check("มีเส้นค่าเฉลี่ยเคลื่อนที่ 30 วัน", lambda: any(len(l.get_ydata()) == 366 and np.allclose(np.asarray(l.get_ydata(), dtype=float), r30, equal_nan=True) for l in ax2.get_lines()), 'daily["sales"].rolling(30).mean()')
check("มี legend", lambda: ax2.get_legend() is not None)
check("มีชื่อกราฟ", lambda: bool(ax2.get_title()))
` },
  ],
});

/* =====================================================================
   9 · SQL
   ===================================================================== */
const SHOP_NOTE = '<p><code>shop.db</code> คือฐานข้อมูล SQLite ของร้านขายสินค้าเกี่ยวกับกาแฟ (ข้อมูลจำลองปี 2024) มี 4 ตาราง</p><ul><li><code>customers</code>: customer_id, name, city, signup_date, segment</li><li><code>products</code>: product_id, name, category, price</li><li><code>orders</code>: order_id, customer_id, order_date, channel (web, app, store)</li><li><code>order_items</code>: order_id, product_id, qty</li></ul><p>ยอดขายของแต่ละรายการคือ <code>qty × price</code> ฐานข้อมูลถูกสร้างใหม่ทุกครั้งที่รัน แก้หรือลบข้อมูลได้โดยไม่ต้องกลัวพัง</p>';
const SQL_CONN = py`
import sqlite3
import pandas as pd

conn = sqlite3.connect("shop.db")
` + '\n';
const SQL_REF = py`
import sqlite3
import numpy as np
import pandas as pd
con0 = sqlite3.connect("shop.db")
q0 = lambda sql: pd.read_sql(sql, con0)
` + '\n';
levels.push({
  id: 'sql', tier: 'mid', title: 'SQL สำหรับงานข้อมูล', libs: ['SQL', 'pandas'], packages: ['pandas', 'sqlite3'],
  blurb: 'ดึงข้อมูลจากฐานข้อมูลด้วย SQL: SELECT, WHERE, GROUP BY, JOIN หลายตาราง, LEFT JOIN, CTE และ window function แล้วนำผลไปต่อใน pandas',
  note: SHOP_NOTE,
  intro: [
    { title: 'เชื่อมต่อฐานข้อมูลและดูตาราง',
      html: '<p><code>sqlite3.connect</code> เปิดฐานข้อมูล และ <code>pd.read_sql(คำสั่ง SQL, conn)</code> รันคำสั่งแล้วคืนผลเป็น DataFrame ทันที</p>',
      code: SQL_CONN + py`
print(pd.read_sql("SELECT name FROM sqlite_master WHERE type = 'table'", conn))
pd.read_sql("SELECT * FROM products", conn)
` },
    { title: 'SELECT, WHERE, ORDER BY และ LIMIT',
      html: '<p>ลำดับการเขียนคือ SELECT (คอลัมน์) → FROM (ตาราง) → WHERE (กรองแถว) → ORDER BY (เรียง) → LIMIT (จำนวนแถว) ข้อความใน SQL ใช้เครื่องหมายคำพูดเดี่ยว <code>\'beans\'</code></p>',
      code: SQL_CONN + py`
pd.read_sql("""
SELECT name, category, price
FROM products
WHERE category = 'beans' OR price >= 800
ORDER BY price DESC
LIMIT 5
""", conn)
` },
    { title: 'GROUP BY, HAVING และฟังก์ชันสรุป',
      html: '<p><code>COUNT</code> <code>SUM</code> <code>AVG</code> <code>MIN</code> <code>MAX</code> ใช้คู่กับ <code>GROUP BY</code> เหมือน groupby ของ pandas ส่วน <code>HAVING</code> กรองหลังจัดกลุ่มแล้ว (WHERE กรองก่อนจัดกลุ่ม)</p>',
      code: SQL_CONN + py`
pd.read_sql("""
SELECT city, COUNT(*) AS n_customers
FROM customers
GROUP BY city
HAVING COUNT(*) >= 5
ORDER BY n_customers DESC
""", conn)
` },
    { title: 'JOIN หลายตาราง',
      html: '<p>ข้อมูลยอดขายกระจายอยู่หลายตาราง JOIN เชื่อมด้วยคอลัมน์ที่ตรงกัน และตั้งชื่อย่อตาราง (alias) เช่น <code>oi</code> และ <code>p</code> ให้อ่านง่าย</p>',
      code: SQL_CONN + py`
pd.read_sql("""
SELECT p.category, SUM(oi.qty * p.price) AS revenue
FROM order_items AS oi
JOIN products AS p ON p.product_id = oi.product_id
GROUP BY p.category
ORDER BY revenue DESC
""", conn)
` },
    { title: 'LEFT JOIN, CTE และ window function',
      html: '<p><code>WITH ... AS</code> (CTE) ตั้งชื่อผลลัพธ์ย่อยไว้ใช้ต่อ LEFT JOIN เก็บลูกค้าที่ยังไม่เคยซื้อไว้ด้วย และ window function อย่าง <code>RANK() OVER (PARTITION BY ...)</code> จัดอันดับภายในกลุ่มโดยไม่ยุบแถว</p>',
      code: SQL_CONN + py`
pd.read_sql("""
WITH spend AS (
    SELECT o.customer_id, SUM(oi.qty * p.price) AS total
    FROM orders AS o
    JOIN order_items AS oi ON oi.order_id = o.order_id
    JOIN products AS p ON p.product_id = oi.product_id
    GROUP BY o.customer_id
)
SELECT c.name, c.city, COALESCE(s.total, 0) AS total,
       RANK() OVER (PARTITION BY c.city ORDER BY COALESCE(s.total, 0) DESC) AS rank_in_city
FROM customers AS c
LEFT JOIN spend AS s ON s.customer_id = c.customer_id
ORDER BY c.city, rank_in_city
LIMIT 12
""", conn)
` },
    { title: 'ให้ SQL ดึง แล้ว pandas วิเคราะห์ต่อ',
      html: '<p>งานจริงมักใช้ SQL ดึงและกรองข้อมูลก้อนใหญ่ แล้วใช้ pandas ทำส่วนที่ SQL ทำยาก เช่น resample ตามเวลาหรือวาดกราฟ</p>',
      code: SQL_CONN + py`
sales = pd.read_sql("""
SELECT o.order_date, o.channel, oi.qty * p.price AS amount
FROM orders AS o
JOIN order_items AS oi ON oi.order_id = o.order_id
JOIN products AS p ON p.product_id = oi.product_id
""", conn, parse_dates=["order_date"])
sales.set_index("order_date").groupby("channel")["amount"].resample("QE").sum().unstack(0)
` },
  ],
  exercises: [
    { title: 'สินค้าราคาสูง', diff: 'ง่าย',
      prompt: '<p>ใช้ SQL ดึงสินค้าที่ราคา<b>มากกว่า 150</b> บาท เฉพาะคอลัมน์ <code>name</code> และ <code>price</code> เรียงจากแพงไปถูก เก็บผลจาก <code>pd.read_sql</code> ไว้ใน <code>expensive</code></p>',
      starter: SQL_CONN + py`
expensive = ...   # pd.read_sql("SELECT ...", conn)
expensive
`,
      solution: SQL_CONN + py`
expensive = pd.read_sql("""
SELECT name, price
FROM products
WHERE price > 150
ORDER BY price DESC
""", conn)
expensive
`,
      tests: SQL_REF + py`
ref = q0("SELECT name, price FROM products WHERE price > 150 ORDER BY price DESC")
check("expensive เป็น DataFrame", lambda: isinstance(expensive, pd.DataFrame), 'pd.read_sql("SELECT ...", conn)')
check("มีเฉพาะคอลัมน์ name และ price", lambda: list(expensive.columns) == ["name", "price"])
check("ได้แถวและลำดับถูกต้อง", lambda: frame_equal(expensive, ref), "WHERE price > 150 ORDER BY price DESC")
`,
      hints: ['<code>SELECT name, price FROM products</code>', 'ต่อด้วย <code>WHERE price > 150</code> และ <code>ORDER BY price DESC</code>'] },

    { title: 'จำนวนออเดอร์ของแต่ละช่องทาง', diff: 'กลาง',
      prompt: '<p>นับจำนวนออเดอร์ของแต่ละ <code>channel</code> เก็บใน <code>by_channel</code> ที่มีคอลัมน์ <code>channel</code> และ <code>n_orders</code> เรียงจากมากไปน้อย</p>',
      starter: SQL_CONN + py`
by_channel = ...
by_channel
`,
      solution: SQL_CONN + py`
by_channel = pd.read_sql("""
SELECT channel, COUNT(*) AS n_orders
FROM orders
GROUP BY channel
ORDER BY n_orders DESC
""", conn)
by_channel
`,
      tests: SQL_REF + py`
ref = q0("SELECT channel, COUNT(*) AS n_orders FROM orders GROUP BY channel")
check("คอลัมน์คือ channel และ n_orders", lambda: list(by_channel.columns) == ["channel", "n_orders"], "ตั้งชื่อด้วย COUNT(*) AS n_orders")
check("จำนวนออเดอร์ถูกต้อง", lambda: frame_equal(by_channel, ref, ordered=False))
check("เรียงจากมากไปน้อย", lambda: list(by_channel["n_orders"]) == sorted(by_channel["n_orders"], reverse=True), "ORDER BY n_orders DESC")
`,
      hints: ['<code>SELECT channel, COUNT(*) AS n_orders FROM orders GROUP BY channel</code>'] },

    { title: 'รายได้ของแต่ละหมวดสินค้า', diff: 'กลาง',
      prompt: '<p>JOIN <code>order_items</code> กับ <code>products</code> แล้วหารายได้รวม (qty × price) ของแต่ละ <code>category</code> เก็บใน <code>revenue_by_category</code> ที่มีคอลัมน์ <code>category</code> และ <code>revenue</code> เรียงจากมากไปน้อย</p>',
      starter: SQL_CONN + py`
revenue_by_category = ...
revenue_by_category
`,
      solution: SQL_CONN + py`
revenue_by_category = pd.read_sql("""
SELECT p.category, SUM(oi.qty * p.price) AS revenue
FROM order_items AS oi
JOIN products AS p ON p.product_id = oi.product_id
GROUP BY p.category
ORDER BY revenue DESC
""", conn)
revenue_by_category
`,
      tests: SQL_REF + py`
ref = q0("SELECT p.category, SUM(oi.qty * p.price) AS revenue FROM order_items oi JOIN products p ON p.product_id = oi.product_id GROUP BY p.category ORDER BY revenue DESC")
check("คอลัมน์คือ category และ revenue", lambda: list(revenue_by_category.columns) == ["category", "revenue"])
check("รายได้และลำดับถูกต้อง", lambda: frame_equal(revenue_by_category, ref), "JOIN ด้วย product_id แล้ว SUM(oi.qty * p.price)")
`,
      hints: ['<code>FROM order_items AS oi JOIN products AS p ON p.product_id = oi.product_id</code>', 'แล้ว <code>GROUP BY p.category</code>'] },

    { title: 'ลูกค้าที่ยังไม่เคยสั่งซื้อ', diff: 'ยาก',
      prompt: '<p>หาลูกค้าที่ยังไม่มีออเดอร์เลย เก็บใน <code>inactive</code> ที่มีคอลัมน์ <code>customer_id</code> และ <code>name</code> เรียงตาม customer_id</p>',
      starter: SQL_CONN + py`
inactive = ...
inactive
`,
      solution: SQL_CONN + py`
inactive = pd.read_sql("""
SELECT c.customer_id, c.name
FROM customers AS c
LEFT JOIN orders AS o ON o.customer_id = c.customer_id
WHERE o.order_id IS NULL
ORDER BY c.customer_id
""", conn)
inactive
`,
      tests: SQL_REF + py`
ref = q0("SELECT customer_id, name FROM customers WHERE customer_id NOT IN (SELECT customer_id FROM orders) ORDER BY customer_id")
check("คอลัมน์คือ customer_id และ name", lambda: list(inactive.columns) == ["customer_id", "name"])
check("ได้ลูกค้าครบและถูกคน", lambda: frame_equal(inactive, ref), "LEFT JOIN orders แล้วกรอง WHERE o.order_id IS NULL")
`,
      hints: ['LEFT JOIN เก็บลูกค้าทุกคนไว้ คนที่ไม่มีออเดอร์จะได้ค่า NULL ในคอลัมน์ของ orders', 'กรองด้วย <code>WHERE o.order_id IS NULL</code>'] },
  ],
  exam: [
    { title: 'ลูกค้ายอดซื้อสูงสุด 5 อันดับ',
      prompt: '<p>หาลูกค้า 5 คนที่ยอดซื้อรวม (qty × price) สูงที่สุด เก็บใน <code>top5</code> ที่มีคอลัมน์ <code>name</code>, <code>city</code>, <code>total_spend</code> เรียงจากมากไปน้อย</p>',
      starter: SQL_CONN + py`
top5 = ...
top5
`,
      solution: SQL_CONN + py`
top5 = pd.read_sql("""
SELECT c.name, c.city, SUM(oi.qty * p.price) AS total_spend
FROM customers AS c
JOIN orders AS o ON o.customer_id = c.customer_id
JOIN order_items AS oi ON oi.order_id = o.order_id
JOIN products AS p ON p.product_id = oi.product_id
GROUP BY c.customer_id
ORDER BY total_spend DESC
LIMIT 5
""", conn)
top5
`,
      tests: SQL_REF + py`
ref = q0("SELECT c.name, c.city, SUM(oi.qty * p.price) AS total_spend FROM customers c JOIN orders o ON o.customer_id = c.customer_id JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id GROUP BY c.customer_id ORDER BY total_spend DESC LIMIT 5")
check("คอลัมน์คือ name, city, total_spend", lambda: list(top5.columns) == ["name", "city", "total_spend"])
check("ได้ 5 คนที่ยอดซื้อสูงสุดตามลำดับ", lambda: frame_equal(top5, ref))
` },
    { title: 'รายได้รายเดือนและยอดสะสม',
      prompt: '<p>สร้าง <code>monthly</code> ที่มีคอลัมน์</p><ul><li><code>month</code> ในรูป <code>"2024-01"</code> (ใช้ <code>strftime(\'%Y-%m\', order_date)</code>)</li><li><code>revenue</code> = รายได้รวมของเดือนนั้น</li><li><code>cumulative</code> = รายได้สะสมตั้งแต่ต้นปี (ใช้ window function <code>SUM(...) OVER (ORDER BY month)</code>)</li></ul><p>เรียงตามเดือน</p>',
      starter: SQL_CONN + py`
monthly = ...
monthly
`,
      solution: SQL_CONN + py`
monthly = pd.read_sql("""
WITH m AS (
    SELECT strftime('%Y-%m', o.order_date) AS month, SUM(oi.qty * p.price) AS revenue
    FROM orders AS o
    JOIN order_items AS oi ON oi.order_id = o.order_id
    JOIN products AS p ON p.product_id = oi.product_id
    GROUP BY month
)
SELECT month, revenue, SUM(revenue) OVER (ORDER BY month) AS cumulative
FROM m
ORDER BY month
""", conn)
monthly
`,
      tests: SQL_REF + py`
raw = q0("SELECT o.order_date, oi.qty * p.price AS amount FROM orders o JOIN order_items oi ON oi.order_id = o.order_id JOIN products p ON p.product_id = oi.product_id")
ref = raw.assign(month=raw["order_date"].str[:7]).groupby("month", as_index=False)["amount"].sum().rename(columns={"amount": "revenue"})
ref["cumulative"] = ref["revenue"].cumsum()
check("คอลัมน์คือ month, revenue, cumulative", lambda: list(monthly.columns) == ["month", "revenue", "cumulative"])
check("มี 12 เดือนในรูป 2024-01", lambda: list(monthly["month"]) == list(ref["month"]))
check("รายได้และยอดสะสมถูกต้อง", lambda: frame_equal(monthly, ref))
` },
  ],
});

/* =====================================================================
   10 · Advanced charts
   ===================================================================== */
const ORDER7 = '["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]';
levels.push({
  id: 'viz', tier: 'mid', title: 'กราฟขั้นสูง: ทำกราฟสำหรับรายงาน', libs: ['Matplotlib', 'pandas'], packages: ['pandas', 'matplotlib'],
  blurb: 'ทำกราฟที่คนอ่านเข้าใจในไม่กี่วินาที เน้นด้วยสี heatmap ชี้จุดสำคัญด้วย annotate สองแกน y และรวมหลายกราฟเป็น dashboard',
  note: DAILY_NOTE,
  intro: [
    { title: 'ใช้สีเน้นเฉพาะสิ่งที่อยากให้เห็น',
      html: '<p>กราฟสำหรับรายงานควรบอกข้อสรุปเดียวให้ชัด ใช้สีเด่นเฉพาะส่วนที่สำคัญ ส่วนที่เหลือเป็นสีเทา ตั้งชื่อกราฟเป็นข้อสรุป และตัดเส้นขอบที่ไม่จำเป็นออก</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}
by_day = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)
colors = ["tab:orange" if d in ("Saturday", "Sunday") else "lightgray" for d in order]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.bar([d[:3] for d in order], by_day.values, color=colors)
ax.spines[["top", "right"]].set_visible(False)
ax.set_title("Weekends sell the most")
ax.set_ylabel("Average sales (THB)")
plt.show()
` },
    { title: 'Heatmap ด้วย imshow',
      html: '<p>ตารางสองมิติ (เช่น วันในสัปดาห์ × เดือน) ดูง่ายขึ้นเมื่อแสดงเป็นสี <code>imshow</code> วาดตาราง <code>colorbar</code> บอกสเกล และ <code>ax.text</code> ใส่ตัวเลขในแต่ละช่อง</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

table = daily.pivot_table(values="sales", index=daily.index.dayofweek, columns=daily.index.month, aggfunc="mean")

fig, ax = plt.subplots(figsize=(9, 3.8))
im = ax.imshow(table.values, cmap="YlOrBr", aspect="auto")
ax.set_xticks(range(12), ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"])
ax.set_yticks(range(7), ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"])
fig.colorbar(im, ax=ax, label="THB per day")
for i in range(7):
    for j in range(12):
        ax.text(j, i, f"{table.values[i, j] / 1000:.1f}k", ha="center", va="center", fontsize=7)
plt.show()
` },
    { title: 'ชี้จุดสำคัญด้วย annotate, axhline และ axvspan',
      html: '<p><code>annotate</code> ใส่ข้อความพร้อมลูกศร <code>axhline</code> ลากเส้นแนวนอน เช่น ค่าเฉลี่ย และ <code>axvspan</code> แรเงาช่วงเวลา เช่น ฤดูฝน</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

monthly = daily["sales"].resample("ME").sum() / 1000
best = monthly.idxmax()

fig, ax = plt.subplots(figsize=(8, 3.5))
ax.plot(monthly.index, monthly.values, marker="o")
ax.annotate(f"peak {monthly.max():.0f}k", xy=(best, monthly.max()), xytext=(0, 18),
            textcoords="offset points", ha="center", arrowprops=dict(arrowstyle="->"))
ax.axhline(monthly.mean(), color="gray", linestyle="--", linewidth=1)
ax.axvspan(pd.Timestamp("2024-05-01"), pd.Timestamp("2024-10-31"), color="tab:blue", alpha=0.08)
ax.set_ylabel("Sales (k THB)")
plt.show()
` },
    { title: 'สองแกน y ด้วย twinx',
      html: '<p>เมื่อสองค่ามีหน่วยต่างกัน เช่น ยอดขาย (บาท) กับอุณหภูมิ (องศา) ใช้ <code>twinx()</code> สร้างแกน y ที่สองทางขวา และใช้สีของเส้นกับชื่อแกนให้ตรงกัน</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

m = daily.resample("ME").mean()
fig, ax1 = plt.subplots(figsize=(8, 3.5))
ax1.plot(m.index, m["sales"], color="tab:blue", marker="o")
ax1.set_ylabel("Sales (THB)", color="tab:blue")
ax2 = ax1.twinx()
ax2.plot(m.index, m["temp_c"], color="tab:red", marker="s")
ax2.set_ylabel("Temperature (C)", color="tab:red")
plt.show()
` },
    { title: 'Dashboard ด้วย subplot_mosaic',
      html: '<p><code>plt.subplot_mosaic</code> วางกราฟด้วยผังชื่อ กราฟที่ชื่อซ้ำกันจะขยายรวมช่อง เหมาะกับหน้าสรุปที่มีกราฟใหญ่หนึ่งรูปและกราฟเล็กประกอบ</p>',
      code: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}
fig, axd = plt.subplot_mosaic([["trend", "trend"], ["weekday", "scatter"]], figsize=(9, 6))
axd["trend"].plot(daily.index, daily["sales"].rolling(7).mean())
axd["trend"].set_title("7-day average sales")
by_day = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)
axd["weekday"].bar([d[:3] for d in order], by_day.values)
axd["weekday"].set_title("Average by weekday")
axd["scatter"].scatter(daily["temp_c"], daily["sales"], s=8, alpha=0.5)
axd["scatter"].set_title("Temperature vs sales")
fig.tight_layout()
plt.show()
` },
  ],
  exercises: [
    { title: 'เน้นวันหยุดด้วยสี', diff: 'ง่าย',
      prompt: '<p>วาดกราฟแท่งของยอดขายเฉลี่ยแต่ละวัน เรียง Monday ถึง Sunday โดยแท่งของวันเสาร์และอาทิตย์เป็นสี <code>"tab:orange"</code> และวันอื่นเป็นสี <code>"lightgray"</code> พร้อมชื่อกราฟ</p>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}
by_day = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}
by_day = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)
colors = ["tab:orange" if d in ("Saturday", "Sunday") else "lightgray" for d in order]

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.bar(order, by_day.values, color=colors)
ax.set_title("Weekends sell the most")
plt.show()
`,
      tests: DAILY_REF + py`
from matplotlib.colors import to_rgba
o0 = ${ORDER7}
want = ref.groupby(ref.index.day_name())["sales"].mean().reindex(o0).to_numpy()
ax7 = next((ax for ax in all_axes() if len(ax.patches) == 7), None)
bars = lambda: sorted(ax7.patches, key=lambda p: p.get_x())
check("มีแท่ง 7 แท่ง", lambda: ax7 is not None)
check("ความสูงเรียง Monday ถึง Sunday", lambda: np.allclose([p.get_height() for p in bars()], want))
check("เสาร์–อาทิตย์เป็นสีส้ม", lambda: all(np.allclose(p.get_facecolor(), to_rgba("tab:orange")) for p in bars()[5:]), 'color="tab:orange"')
check("วันธรรมดาเป็นสีเทา", lambda: all(np.allclose(p.get_facecolor(), to_rgba("lightgray")) for p in bars()[:5]), 'color="lightgray"')
check("มีชื่อกราฟ", lambda: bool(ax7.get_title()))
`,
      hints: ['สร้าง list สีด้วย comprehension: <code>["tab:orange" if d in ("Saturday", "Sunday") else "lightgray" for d in order]</code>', 'ส่ง list นั้นเข้า <code>ax.bar(..., color=colors)</code>'] },

    { title: 'Heatmap วันในสัปดาห์ × เดือน', diff: 'กลาง',
      prompt: '<p>สร้าง <code>table</code> = ยอดขายเฉลี่ยที่แถวเป็นวันในสัปดาห์ (0 = จันทร์ ถึง 6 = อาทิตย์) และคอลัมน์เป็นเดือน 1–12 แล้ววาดด้วย <code>imshow</code> พร้อม <code>colorbar</code></p>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

table = ...

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

table = daily.pivot_table(values="sales", index=daily.index.dayofweek, columns=daily.index.month, aggfunc="mean")

fig, ax = plt.subplots(figsize=(9, 3.8))
im = ax.imshow(table.values, cmap="YlOrBr", aspect="auto")
fig.colorbar(im, ax=ax)
plt.show()
`,
      tests: DAILY_REF + py`
t0 = ref.pivot_table(values="sales", index=ref.index.dayofweek, columns=ref.index.month, aggfunc="mean")
img = next((im for ax in all_axes() for im in ax.images), None)
check("table มีขนาด 7 × 12", lambda: np.shape(table) == (7, 12), "index=daily.index.dayofweek, columns=daily.index.month")
check("ค่าใน table ถูกต้อง", lambda: np.allclose(np.asarray(table, dtype=float), t0.to_numpy()))
check("มี heatmap จาก imshow", lambda: img is not None and np.allclose(np.asarray(img.get_array(), dtype=float), t0.to_numpy()), "ax.imshow(table.values)")
check("มี colorbar", lambda: img.colorbar is not None, "fig.colorbar(im, ax=ax)")
`,
      hints: ['<code>daily.pivot_table(values="sales", index=daily.index.dayofweek, columns=daily.index.month, aggfunc="mean")</code>', 'เก็บผลของ <code>ax.imshow(...)</code> ไว้ในตัวแปร แล้วส่งเข้า <code>fig.colorbar(...)</code>'] },

    { title: 'ชี้เดือนที่ขายดีที่สุด', diff: 'กลาง',
      prompt: '<p>วาดกราฟเส้นของยอดขายรวมรายเดือน (บาท) และใช้ <code>ax.annotate</code> ชี้จุดของเดือนที่ยอดขายสูงที่สุด</p>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

monthly = daily["sales"].resample("ME").sum()

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

monthly = daily["sales"].resample("ME").sum()
best = monthly.idxmax()

fig, ax = plt.subplots(figsize=(8, 3.5))
ax.plot(monthly.index, monthly.values, marker="o")
ax.annotate("best month", xy=(best, monthly.max()), xytext=(0, 15), textcoords="offset points",
            ha="center", arrowprops=dict(arrowstyle="->"))
plt.show()
`,
      tests: DAILY_REF + py`
from matplotlib.text import Annotation
m0 = ref["sales"].resample("ME").sum()
axs = all_axes()
check("มีเส้นของยอดขายรายเดือน 12 จุด", lambda: any(len(l.get_ydata()) == 12 and np.allclose(np.asarray(l.get_ydata(), dtype=float), m0.to_numpy()) for ax in axs for l in ax.get_lines()))
anns = [t for ax in axs for t in ax.texts if isinstance(t, Annotation)]
check("มี annotate", lambda: len(anns) >= 1, "ax.annotate(ข้อความ, xy=(x, y))")
check("annotate ชี้ที่ยอดขายสูงสุด", lambda: any(approx(a.xy[1], m0.max(), 1e-6) for a in anns), "xy=(monthly.idxmax(), monthly.max())")
`,
      hints: ['หาตำแหน่งด้วย <code>monthly.idxmax()</code> และ <code>monthly.max()</code>', '<code>ax.annotate("ข้อความ", xy=(x, y), xytext=(0, 15), textcoords="offset points")</code>'] },

    { title: 'ยอดขายกับอุณหภูมิบนสองแกน', diff: 'ยาก',
      prompt: '<p>วาดค่าเฉลี่ยรายเดือนของ <code>sales</code> บนแกน y ซ้าย และค่าเฉลี่ยรายเดือนของ <code>temp_c</code> บนแกน y ขวา (twinx) ตั้งชื่อแกน y ทั้งสองฝั่ง</p>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

m = daily.resample("ME").mean()

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

m = daily.resample("ME").mean()
fig, ax1 = plt.subplots(figsize=(8, 3.5))
ax1.plot(m.index, m["sales"], color="tab:blue", marker="o")
ax1.set_ylabel("Sales (THB)")
ax2 = ax1.twinx()
ax2.plot(m.index, m["temp_c"], color="tab:red", marker="s")
ax2.set_ylabel("Temperature (C)")
plt.show()
`,
      tests: DAILY_REF + py`
m0 = ref.resample("ME").mean()
axs = all_axes()
pairs = [(a, b) for a in axs for b in axs if a is not b and a.get_shared_x_axes().joined(a, b) and a.figure is b.figure]
has_line = lambda ax, s: any(np.allclose(np.asarray(l.get_ydata(), dtype=float), s.to_numpy()) for l in ax.get_lines())
check("มีสองแกนที่ใช้แกน x ร่วมกัน", lambda: len(pairs) > 0, "ax2 = ax1.twinx()")
check("แกนหนึ่งเป็นยอดขาย อีกแกนเป็นอุณหภูมิ", lambda: any(has_line(a, m0["sales"]) and has_line(b, m0["temp_c"]) for a, b in pairs))
check("ตั้งชื่อแกน y ทั้งสองฝั่ง", lambda: any(a.get_ylabel() and b.get_ylabel() for a, b in pairs))
`,
      hints: ['สร้างแกนที่สองด้วย <code>ax2 = ax1.twinx()</code>', 'วาดยอดขายที่ ax1 และอุณหภูมิที่ ax2 แล้ว <code>set_ylabel</code> ทั้งคู่'] },
  ],
  exam: [
    { title: 'Dashboard 3 กราฟ',
      prompt: '<p>สร้างรูปเดียวที่มี 3 กราฟ (ใช้ subplot_mosaic หรือ subplots ก็ได้) และทุกกราฟต้องมีชื่อ</p><ul><li>กราฟเส้นค่าเฉลี่ยเคลื่อนที่ 7 วันของยอดขาย</li><li>กราฟแท่งยอดขายเฉลี่ยแต่ละวันในสัปดาห์ (7 แท่ง)</li><li>scatter ของ temp_c กับ sales ทุกวัน</li></ul>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

order = ${ORDER7}
fig, axd = plt.subplot_mosaic([["trend", "trend"], ["weekday", "scatter"]], figsize=(9, 6))
axd["trend"].plot(daily.index, daily["sales"].rolling(7).mean())
axd["trend"].set_title("7-day average sales")
by_day = daily.groupby(daily.index.day_name())["sales"].mean().reindex(order)
axd["weekday"].bar([d[:3] for d in order], by_day.values)
axd["weekday"].set_title("Average by weekday")
axd["scatter"].scatter(daily["temp_c"], daily["sales"], s=8)
axd["scatter"].set_title("Temperature vs sales")
fig.tight_layout()
plt.show()
`,
      tests: DAILY_REF + py`
r7 = ref["sales"].rolling(7).mean().to_numpy()
axs = all_axes()
trend = next((ax for ax in axs for l in ax.get_lines() if len(l.get_ydata()) == 366 and np.allclose(np.asarray(l.get_ydata(), dtype=float), r7, equal_nan=True)), None)
week = next((ax for ax in axs if len(ax.patches) == 7), None)
scat = next((ax for ax in axs for c in ax.collections if len(c.get_offsets()) == 366), None)
check("มีกราฟเส้นค่าเฉลี่ย 7 วัน", lambda: trend is not None)
check("มีกราฟแท่ง 7 วัน", lambda: week is not None)
check("มี scatter ทุกวัน", lambda: scat is not None)
check("ทั้งสามกราฟอยู่ในรูปเดียวกัน", lambda: trend.figure is week.figure is scat.figure)
check("ทุกกราฟมีชื่อ", lambda: all(ax.get_title() for ax in (trend, week, scat)))
` },
    { title: 'แถบฤดูฝนและเส้นค่าเฉลี่ย',
      prompt: '<p>วาดกราฟเส้นยอดขายรายวัน แล้วเพิ่ม</p><ul><li>แถบแรเงาช่วงฤดูฝน 1 พ.ค. ถึง 31 ต.ค. 2024 ด้วย <code>axvspan</code></li><li>เส้นแนวนอนที่ค่าเฉลี่ยยอดขายทั้งปีด้วย <code>axhline</code></li><li>ชื่อกราฟ</li></ul>',
      starter: DAILY_LOAD + py`
import matplotlib.pyplot as plt

plt.show()
`,
      solution: DAILY_LOAD + py`
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(9, 3.5))
ax.plot(daily.index, daily["sales"], linewidth=0.8)
ax.axvspan(pd.Timestamp("2024-05-01"), pd.Timestamp("2024-10-31"), color="tab:blue", alpha=0.1)
ax.axhline(daily["sales"].mean(), color="tab:red", linestyle="--")
ax.set_title("Daily sales with the rainy season shaded")
plt.show()
`,
      tests: DAILY_REF + py`
mean0 = ref["sales"].mean()
ax1 = next((ax for ax in all_axes() for l in ax.get_lines() if len(l.get_ydata()) == 366), None)
check("มีกราฟเส้นยอดขายรายวัน", lambda: ax1 is not None)
check("มีเส้นแนวนอนที่ค่าเฉลี่ย", lambda: any(len(l.get_ydata()) == 2 and np.allclose(np.asarray(l.get_ydata(), dtype=float), mean0) for l in ax1.get_lines()), 'ax.axhline(daily["sales"].mean())')
check("มีแถบแรเงา", lambda: len(ax1.patches) >= 1, 'ax.axvspan(pd.Timestamp("2024-05-01"), pd.Timestamp("2024-10-31"))')
check("มีชื่อกราฟ", lambda: bool(ax1.get_title()))
` },
  ],
});

/* =====================================================================
   11 · Intermediate project
   ===================================================================== */
const PM_LOAD = py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
pm["pm25"] = pm["pm25"].fillna(pm.groupby("station")["pm25"].transform("median"))
pm["month"] = pm["date"].dt.month
` + '\n';
const PM_EXPECT = py`
import numpy as np
import pandas as pd
ref = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
ref["pm25"] = ref["pm25"].fillna(ref.groupby("station")["pm25"].transform("median"))
ref["month"] = ref["date"].dt.month
` + '\n';
levels.push({
  id: 'eda', tier: 'mid', title: 'โปรเจกต์ระดับกลาง: ฝุ่น PM2.5', libs: ['NumPy', 'pandas', 'Matplotlib'], packages: ['pandas', 'matplotlib'],
  blurb: 'ใช้ทุกอย่างในช่วงพื้นฐานและช่วงกลางวิเคราะห์ค่าฝุ่นรายวันของ 3 สถานีในกรุงเทพฯ ตั้งแต่ทำความสะอาดข้อมูลจนสรุปเป็นกราฟ',
  note: '<b>ข้อมูล</b> <code>pm25_bkk.csv</code> เป็นข้อมูลจำลองเพื่อการฝึก รูปแบบเหมือนข้อมูลจริงจากสถานีตรวจวัด: 3 สถานี × 90 วัน (ม.ค.–มี.ค. 2025) และมีบางวันที่เครื่องวัดไม่ได้ส่งค่า',
  intro: [
    { title: 'รู้จักข้อมูล',
      html: '<p><code>parse_dates=["date"]</code> บอก pandas ให้อ่านคอลัมน์ date เป็นวันที่ ทำให้ดึงเดือนหรือวันในสัปดาห์ออกมาได้</p>',
      code: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
print(pm.shape)
print(pm["station"].unique())
pm.head()
` },
    { title: 'ขั้นตอนของ EDA',
      html: '<ol><li>โหลดและตรวจข้อมูล: ขนาด ชนิด ค่าว่าง</li><li>ทำความสะอาด: จัดการค่าว่างและค่าผิดปกติ</li><li>ตั้งคำถามแล้วสรุปด้วย groupby</li><li>สื่อสารผลด้วยกราฟที่ตอบคำถามได้ตรง</li></ol>',
      code: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
pm.isna().sum()
` },
    { title: 'เติมค่าว่างแยกตามกลุ่มด้วย transform',
      html: '<p>แต่ละสถานีมีระดับฝุ่นต่างกัน จึงควรเติมค่าว่างด้วยค่ามัธยฐานของสถานีนั้นเอง <code>transform("median")</code> คืนค่ามัธยฐานของกลุ่มกลับมาในทุกแถว ยาวเท่าข้อมูลเดิม</p>',
      code: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
station_median = pm.groupby("station")["pm25"].transform("median")
pm.assign(station_median=station_median)[pm["pm25"].isna()].head()
` },
    { title: 'ดึงเดือนจากวันที่',
      html: '<p>คอลัมน์วันที่มีตัวช่วย <code>.dt</code> เช่น <code>.dt.month</code> หรือ <code>.dt.day_name()</code></p>',
      code: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
pm["month"] = pm["date"].dt.month
pm.groupby("month")["pm25"].mean().round(1)
` },
  ],
  exercises: [
    { title: 'สำรวจค่าว่าง', diff: 'ง่าย',
      prompt: '<p>หา</p><ul><li><code>n_missing</code> = จำนวนค่าว่างทั้งหมดในคอลัมน์ <code>pm25</code></li><li><code>missing_by_station</code> = จำนวนค่าว่างของแต่ละสถานี (Series)</li></ul>',
      starter: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])

n_missing = ...
missing_by_station = ...
print(n_missing)
missing_by_station
`,
      solution: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])

n_missing = pm["pm25"].isna().sum()
missing_by_station = pm["pm25"].isna().groupby(pm["station"]).sum()
print(n_missing)
missing_by_station
`,
      tests: py`
import pandas as pd
ref = pd.read_csv("pm25_bkk.csv")
exp = ref["pm25"].isna().groupby(ref["station"]).sum()
check("n_missing ถูกต้อง", lambda: int(n_missing) == int(ref["pm25"].isna().sum()), 'pm["pm25"].isna().sum()')
check("missing_by_station เป็น Series", lambda: isinstance(missing_by_station, pd.Series))
check("จำนวนค่าว่างของแต่ละสถานีถูกต้อง", lambda: all(int(missing_by_station.get(s, 0)) == int(v) for s, v in exp.items()), "กรองแถวที่ว่างก่อน แล้ว groupby station")
`,
      hints: ['<code>pm["pm25"].isna()</code> ได้ True/False ทีละแถว', 'กรองแถวที่ว่าง: <code>pm[pm["pm25"].isna()]</code> แล้วต่อด้วย <code>.groupby("station").size()</code>'] },

    { title: 'ทำความสะอาดข้อมูล', diff: 'กลาง',
      prompt: '<p>สร้าง <code>clean</code> เป็นสำเนาของ <code>pm</code> ที่เติมค่าว่างใน <code>pm25</code> ด้วย<b>ค่ามัธยฐานของสถานีนั้น</b></p>',
      starter: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])

clean = pm.copy()
# เติมค่าว่างใน clean["pm25"] ด้วยค่ามัธยฐานของแต่ละสถานี

clean.isna().sum()
`,
      solution: py`
import pandas as pd

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])

clean = pm.copy()
station_median = clean.groupby("station")["pm25"].transform("median")
clean["pm25"] = clean["pm25"].fillna(station_median)

clean.isna().sum()
`,
      tests: PM_EXPECT + py`
check("clean เป็น DataFrame", lambda: isinstance(clean, pd.DataFrame))
check("ไม่มีค่าว่างเหลือ", lambda: int(clean["pm25"].isna().sum()) == 0)
check("จำนวนแถวเท่าเดิม", lambda: len(clean) == len(ref))
check("ค่าที่เติมเป็นมัธยฐานของสถานีนั้น", lambda: np.allclose(clean.sort_values(["station", "date"])["pm25"].to_numpy(dtype=float), ref.sort_values(["station", "date"])["pm25"].to_numpy(dtype=float)), 'ใช้ groupby("station")["pm25"].transform("median")')
`,
      hints: ['<code>clean.groupby("station")["pm25"].transform("median")</code> ได้ค่ามัธยฐานของสถานีในทุกแถว', 'นำไปใส่ใน <code>fillna(...)</code>'] },

    { title: 'ค่าเฉลี่ยรายเดือน', diff: 'กลาง',
      prompt: '<p>จากข้อมูลที่ทำความสะอาดแล้ว สร้าง <code>monthly</code> ที่แถวเป็นเดือน (1, 2, 3) คอลัมน์เป็นสถานี และค่าคือค่าเฉลี่ย <code>pm25</code></p>',
      starter: PM_LOAD + py`

monthly = ...
monthly.round(1)
`,
      solution: PM_LOAD + py`

monthly = pd.pivot_table(pm, values="pm25", index="month", columns="station", aggfunc="mean")
monthly.round(1)
`,
      tests: PM_EXPECT + py`
exp = pd.pivot_table(ref, values="pm25", index="month", columns="station", aggfunc="mean")
check("monthly เป็น DataFrame", lambda: isinstance(monthly, pd.DataFrame))
check("ขนาดตารางคือ 3 เดือน × 3 สถานี", lambda: monthly.shape == (3, 3), "index คือ month และ columns คือ station")
check("ค่าเฉลี่ยถูกต้อง", lambda: np.allclose(monthly.loc[exp.index, exp.columns].to_numpy(dtype=float), exp.to_numpy(dtype=float)))
`,
      hints: ['ใช้ <code>pd.pivot_table(pm, values="pm25", index="month", columns="station", aggfunc="mean")</code>'] },

    { title: 'กราฟแนวโน้มรายเดือน', diff: 'ยาก',
      prompt: '<p>วาดกราฟเส้นของ <code>monthly</code> ให้มี<b>หนึ่งเส้นต่อสถานี</b> พร้อมคำอธิบายเส้น (legend) และชื่อกราฟ</p>',
      starter: PM_LOAD + py`
import matplotlib.pyplot as plt

monthly = pd.pivot_table(pm, values="pm25", index="month", columns="station", aggfunc="mean")

# วาดกราฟเส้น 3 เส้น พร้อม legend และชื่อกราฟ

plt.show()
`,
      solution: PM_LOAD + py`
import matplotlib.pyplot as plt

monthly = pd.pivot_table(pm, values="pm25", index="month", columns="station", aggfunc="mean")

fig, ax = plt.subplots(figsize=(7, 3.5))
for station in monthly.columns:
    ax.plot(monthly.index, monthly[station], marker="o", label=station)
ax.set_title("Average PM2.5 by month")
ax.set_xlabel("Month")
ax.set_ylabel("PM2.5 (ug/m3)")
ax.legend()
plt.show()
`,
      tests: PM_EXPECT + py`
exp = pd.pivot_table(ref, values="pm25", index="month", columns="station", aggfunc="mean")
ax3 = next((ax for ax in all_axes() if len(ax.get_lines()) == 3), None)
check("มี 3 เส้น (หนึ่งเส้นต่อสถานี)", lambda: ax3 is not None, "วนลูปทีละสถานีแล้ว ax.plot(...) หรือใช้ monthly.plot(ax=ax)")
check("ข้อมูลของแต่ละเส้นตรงกับค่าเฉลี่ยรายเดือน", lambda: sorted(tuple(np.round(np.asarray(l.get_ydata(), dtype=float), 3)) for l in ax3.get_lines()) == sorted(tuple(np.round(exp[c].to_numpy(dtype=float), 3)) for c in exp.columns))
check("มีคำอธิบายเส้น (legend)", lambda: ax3.get_legend() is not None, "ใส่ label= ตอนวาด แล้วเรียก ax.legend()")
check("มีชื่อกราฟ", lambda: bool(ax3.get_title()))
`,
      hints: ['วนลูป <code>for station in monthly.columns:</code> แล้ว <code>ax.plot(monthly.index, monthly[station], label=station)</code>', 'จบด้วย <code>ax.legend()</code> และ <code>ax.set_title(...)</code>'] },
  ],
  exam: [
    { title: 'สถานีที่อากาศแย่ที่สุด',
      prompt: '<p>จากข้อมูลที่ทำความสะอาดแล้ว นับจำนวนวันที่ค่า <code>pm25</code> <b>เกิน 50</b> ของแต่ละสถานี แล้วหา</p><ul><li><code>unhealthy</code> = Series จำนวนวันที่เกิน 50 ของแต่ละสถานี</li><li><code>worst_station</code> = สถานีที่มีวันเกิน 50 มากที่สุด</li><li><code>worst_days</code> = จำนวนวันของสถานีนั้น</li></ul>',
      starter: PM_LOAD + py`

unhealthy = ...
worst_station = ...
worst_days = ...
print(worst_station, worst_days)
unhealthy
`,
      solution: PM_LOAD + py`

unhealthy = pm[pm["pm25"] > 50].groupby("station").size()
worst_station = unhealthy.idxmax()
worst_days = unhealthy.max()
print(worst_station, worst_days)
unhealthy
`,
      tests: PM_EXPECT + py`
exp = (ref["pm25"] > 50).groupby(ref["station"]).sum()
check("unhealthy เป็น Series", lambda: isinstance(unhealthy, pd.Series))
check("จำนวนวันของแต่ละสถานีถูกต้อง", lambda: all(int(unhealthy.get(s, 0)) == int(v) for s, v in exp.items()))
check("worst_station ถูกต้อง", lambda: worst_station == exp.idxmax())
check("worst_days ถูกต้อง", lambda: int(worst_days) == int(exp.max()))
` },
    { title: 'กราฟสรุปสำหรับรายงาน',
      prompt: '<p>สร้างรูปเดียวที่มี 2 กราฟเรียงซ้ายขวา และทั้งสองกราฟต้องมีชื่อ</p><ul><li>ซ้าย: กราฟเส้นค่าเฉลี่ยรายเดือนของแต่ละสถานี (3 เส้น)</li><li>ขวา: กราฟแท่งจำนวนวันที่ค่าฝุ่นเกิน 50 ของแต่ละสถานี (3 แท่ง)</li></ul>',
      starter: PM_LOAD + py`
import matplotlib.pyplot as plt

plt.show()
`,
      solution: PM_LOAD + py`
import matplotlib.pyplot as plt

monthly = pd.pivot_table(pm, values="pm25", index="month", columns="station", aggfunc="mean")
unhealthy = pm[pm["pm25"] > 50].groupby("station").size().sort_values(ascending=False)

fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(10, 3.8))
for station in monthly.columns:
    ax1.plot(monthly.index, monthly[station], marker="o", label=station)
ax1.set_title("Average PM2.5 by month")
ax1.set_xticks([1, 2, 3], ["Jan", "Feb", "Mar"])
ax1.legend()
ax2.bar(unhealthy.index, unhealthy.values, color="tab:red")
ax2.set_title("Days above 50 ug/m3")
fig.tight_layout()
plt.show()
`,
      tests: PM_EXPECT + py`
import matplotlib.pyplot as plt
monthly0 = pd.pivot_table(ref, values="pm25", index="month", columns="station", aggfunc="mean")
bad0 = (ref["pm25"] > 50).groupby(ref["station"]).sum()
pair = next((plt.figure(n) for n in plt.get_fignums() if len(plt.figure(n).axes) == 2), None)
check("มีรูปที่มี 2 กราฟ", lambda: pair is not None, "fig, (ax1, ax2) = plt.subplots(1, 2)")
check("กราฟซ้ายมี 3 เส้นของค่าเฉลี่ยรายเดือน", lambda: sorted(tuple(np.round(np.asarray(l.get_ydata(), dtype=float), 3)) for l in pair.axes[0].get_lines()) == sorted(tuple(np.round(monthly0[c].to_numpy(dtype=float), 3)) for c in monthly0.columns))
check("กราฟขวามี 3 แท่งของจำนวนวันที่เกิน 50", lambda: sorted(round(p.get_height()) for p in pair.axes[1].patches) == sorted(int(v) for v in bad0.values))
check("ทั้งสองกราฟมีชื่อ", lambda: all(ax.get_title() for ax in pair.axes))
` },
  ],
});

/* =====================================================================
   10 · Statistics
   ===================================================================== */
const STUDENTS_NOTE = '<p><code>students.csv</code> คือข้อมูลนักเรียน 400 คน (ข้อมูลจำลอง) มีคอลัมน์ <code>study_hours</code> (ชั่วโมงอ่านหนังสือต่อสัปดาห์), <code>attendance</code> (% การเข้าเรียน), <code>sleep_hours</code>, <code>part_time</code> (1 = ทำงานพิเศษ), <code>prev_score</code> (คะแนนสอบครั้งก่อน), <code>final_score</code> และ <code>passed</code> (1 = final_score ตั้งแต่ 60)</p>';
levels.push({
  id: 'stats', tier: 'adv', title: 'สถิติสำหรับ Data Science', libs: ['NumPy', 'pandas', 'SciPy'], packages: ['pandas', 'scipy', 'matplotlib'],
  blurb: 'อธิบายข้อมูลด้วยค่ากลางและการกระจาย หา outlier วัดความสัมพันธ์ สร้างช่วงความเชื่อมั่นด้วย bootstrap และทดสอบสมมติฐานด้วย t-test',
  note: STUDENTS_NOTE + DAILY_NOTE,
  intro: [
    { title: 'ค่ากลาง การกระจาย และ outlier',
      html: '<p>median ทนต่อค่าผิดปกติมากกว่า mean ส่วน IQR = Q3 − Q1 ใช้หา outlier ได้ด้วยกฎ “ต่ำกว่า Q1 − 1.5·IQR หรือสูงกว่า Q3 + 1.5·IQR”</p>',
      code: py`
import pandas as pd

daily = pd.read_csv("daily_sales.csv")
s = daily["sales"]
q1, q3 = s.quantile([0.25, 0.75])
iqr = q3 - q1
print(f"mean={s.mean():.0f} median={s.median():.0f} std={s.std():.0f} IQR={iqr:.0f}")
s.describe()
` },
    { title: 'ความสัมพันธ์ (correlation)',
      html: '<p>ค่า r อยู่ระหว่าง −1 ถึง 1 ใกล้ ±1 แปลว่าสัมพันธ์เชิงเส้นแรง ใกล้ 0 แปลว่าแทบไม่สัมพันธ์ และสัมพันธ์กันไม่ได้แปลว่าตัวหนึ่งเป็นสาเหตุของอีกตัว</p>',
      code: py`
import pandas as pd

st = pd.read_csv("students.csv")
st[["study_hours", "attendance", "sleep_hours", "prev_score", "final_score"]].corr().round(2)
` },
    { title: 'การแจกแจงปกติและ z-score',
      html: '<p>z-score บอกว่าค่าหนึ่งห่างจากค่าเฉลี่ยกี่เท่าของส่วนเบี่ยงเบนมาตรฐาน ถ้าข้อมูลใกล้การแจกแจงปกติ ประมาณ 95% จะมี |z| ไม่เกิน 2 <code>scipy.stats.norm</code> คำนวณความน่าจะเป็นได้</p>',
      code: py`
import pandas as pd
from scipy import stats

st = pd.read_csv("students.csv")
z = (st["final_score"] - st["final_score"].mean()) / st["final_score"].std()
print("สัดส่วนที่ |z| <= 2:", round((z.abs() <= 2).mean(), 3))
print("P(Z < 1.96) =", round(stats.norm.cdf(1.96), 4))
` },
    { title: 'Bootstrap: ช่วงความเชื่อมั่นด้วยการสุ่มซ้ำ',
      html: '<p>สุ่มข้อมูลจากตัวอย่างเดิมแบบใส่คืนหลายพันรอบ คำนวณค่าเฉลี่ยทุกรอบ แล้วใช้เปอร์เซ็นไทล์ที่ 2.5 และ 97.5 เป็นช่วงความเชื่อมั่น 95% โดยไม่ต้องจำสูตร</p>',
      code: py`
import numpy as np
import pandas as pd

st = pd.read_csv("students.csv")
x = st["study_hours"].to_numpy()
rng = np.random.default_rng(1)
means = rng.choice(x, size=(2000, len(x)), replace=True).mean(axis=1)
low, high = np.percentile(means, [2.5, 97.5])
print(f"ค่าเฉลี่ย {x.mean():.2f} ชั่วโมง ช่วงความเชื่อมั่น 95%: {low:.2f} ถึง {high:.2f}")
` },
    { title: 'ทดสอบสมมติฐานด้วย t-test',
      html: '<p>คำถาม: วันที่มีโปรโมชันขายได้ต่างจากวันปกติจริง หรือเป็นแค่ความบังเอิญ t-test ให้ค่า p ถ้า p น้อยกว่า 0.05 มักสรุปว่าต่างกันอย่างมีนัยสำคัญ <code>equal_var=False</code> คือ Welch t-test ที่ไม่ต้องสมมติว่าความแปรปรวนเท่ากัน</p>',
      code: py`
import pandas as pd
from scipy import stats

daily = pd.read_csv("daily_sales.csv")
promo = daily.loc[daily["promo"] == 1, "sales"]
normal = daily.loc[daily["promo"] == 0, "sales"]
t, p = stats.ttest_ind(promo, normal, equal_var=False)
print(f"ต่างกันเฉลี่ย {promo.mean() - normal.mean():.0f} บาท, t = {t:.2f}, p = {p:.2g}")
` },
  ],
  exercises: [
    { title: 'หาวันที่ฝนตกหนักผิดปกติด้วย IQR', diff: 'ง่าย',
      prompt: '<p>ใช้เฉพาะวันที่ฝนตก (<code>rain</code>) หา</p><ul><li><code>q1</code>, <code>q3</code> และ <code>iqr</code> = q3 − q1</li><li><code>heavy</code> = ค่าใน rain ที่มากกว่า q3 + 1.5 × iqr</li></ul>',
      starter: py`
import pandas as pd

daily = pd.read_csv("daily_sales.csv")
rain = daily.loc[daily["rain_mm"] > 0, "rain_mm"]

q1 = ...
q3 = ...
iqr = ...
heavy = ...
print(q1, q3, iqr, len(heavy))
`,
      solution: py`
import pandas as pd

daily = pd.read_csv("daily_sales.csv")
rain = daily.loc[daily["rain_mm"] > 0, "rain_mm"]

q1 = rain.quantile(0.25)
q3 = rain.quantile(0.75)
iqr = q3 - q1
heavy = rain[rain > q3 + 1.5 * iqr]
print(q1, q3, iqr, len(heavy))
`,
      tests: py`
import pandas as pd
d = pd.read_csv("daily_sales.csv")
r = d.loc[d["rain_mm"] > 0, "rain_mm"]
a, b = r.quantile(0.25), r.quantile(0.75)
check("q1 และ q3 ถูกต้อง", lambda: approx(q1, a) and approx(q3, b), "rain.quantile(0.25) และ rain.quantile(0.75)")
check("iqr ถูกต้อง", lambda: approx(iqr, b - a))
check("heavy มีครบทุกวันที่เกินเกณฑ์", lambda: len(heavy) == int((r > b + 1.5 * (b - a)).sum()) and float(min(heavy)) > b + 1.5 * (b - a))
`,
      hints: ['<code>Series.quantile(0.25)</code> ได้ควอร์ไทล์ที่ 1', 'เกณฑ์คือ <code>q3 + 1.5 * iqr</code> แล้วกรองด้วย <code>rain[rain > เกณฑ์]</code>'] },

    { title: 'อะไรสัมพันธ์กับคะแนนสอบมากที่สุด', diff: 'กลาง',
      prompt: '<p>หา</p><ul><li><code>corr_hours</code> = สหสัมพันธ์แบบเพียร์สันระหว่าง study_hours กับ final_score</li><li><code>strongest</code> = ชื่อคอลัมน์ใน <code>features</code> ที่มีค่าสหสัมพันธ์กับ final_score ห่างจาก 0 มากที่สุด (ดูค่าสัมบูรณ์)</li></ul>',
      starter: py`
import pandas as pd

st = pd.read_csv("students.csv")
features = ["study_hours", "attendance", "sleep_hours", "prev_score"]

corr_hours = ...
strongest = ...
print(round(corr_hours, 3), strongest)
`,
      solution: py`
import pandas as pd

st = pd.read_csv("students.csv")
features = ["study_hours", "attendance", "sleep_hours", "prev_score"]

corr_hours = st["study_hours"].corr(st["final_score"])
corrs = st[features].corrwith(st["final_score"])
strongest = corrs.abs().idxmax()
print(round(corr_hours, 3), strongest)
`,
      tests: py`
import pandas as pd
s0 = pd.read_csv("students.csv")
c = s0[["study_hours", "attendance", "sleep_hours", "prev_score"]].corrwith(s0["final_score"])
check("corr_hours ถูกต้อง", lambda: approx(corr_hours, s0["study_hours"].corr(s0["final_score"])), 'st["study_hours"].corr(st["final_score"])')
check("strongest ถูกต้อง", lambda: strongest == c.abs().idxmax(), "ใช้ .abs() ก่อน .idxmax()")
`,
      hints: ['<code>Series.corr(อีก Series)</code> ได้ค่า r', '<code>st[features].corrwith(st["final_score"])</code> คำนวณทุกคอลัมน์พร้อมกัน'] },

    { title: 'ช่วงความเชื่อมั่นด้วย bootstrap', diff: 'กลาง',
      prompt: '<p>ใช้ <code>rng</code> ที่ให้มา สุ่มซ้ำแบบใส่คืน 5,000 รอบจาก <code>x</code> (จำนวนลูกค้าต่อวัน) โดยแต่ละรอบสุ่มขนาดเท่าข้อมูลเดิม</p><ul><li><code>boot_means</code> = ค่าเฉลี่ยของแต่ละรอบ (5,000 ค่า)</li><li><code>ci_low</code>, <code>ci_high</code> = เปอร์เซ็นไทล์ที่ 2.5 และ 97.5 ของ boot_means</li></ul>',
      starter: py`
import numpy as np
import pandas as pd

daily = pd.read_csv("daily_sales.csv")
x = daily["customers"].to_numpy()
rng = np.random.default_rng(0)

boot_means = ...
ci_low, ci_high = ...
print(round(x.mean(), 1), round(ci_low, 1), round(ci_high, 1))
`,
      solution: py`
import numpy as np
import pandas as pd

daily = pd.read_csv("daily_sales.csv")
x = daily["customers"].to_numpy()
rng = np.random.default_rng(0)

samples = rng.choice(x, size=(5000, len(x)), replace=True)
boot_means = samples.mean(axis=1)
ci_low, ci_high = np.percentile(boot_means, [2.5, 97.5])
print(round(x.mean(), 1), round(ci_low, 1), round(ci_high, 1))
`,
      tests: py`
import numpy as np
import pandas as pd
x0 = pd.read_csv("daily_sales.csv")["customers"].to_numpy()
se = x0.std(ddof=1) / np.sqrt(len(x0))
check("boot_means มี 5,000 ค่า", lambda: len(boot_means) == 5000)
check("ช่วงความเชื่อมั่นครอบค่าเฉลี่ยของข้อมูล", lambda: ci_low < x0.mean() < ci_high)
check("ความกว้างของช่วงสมเหตุสมผล", lambda: 0.75 < (ci_high - ci_low) / (2 * 1.96 * se) < 1.25, "สุ่มแบบใส่คืน (replace=True) ขนาดเท่าข้อมูลเดิมทุกรอบ")
check("ci มาจากเปอร์เซ็นไทล์ 2.5 และ 97.5", lambda: np.allclose([ci_low, ci_high], np.percentile(boot_means, [2.5, 97.5])))
`,
      hints: ['<code>rng.choice(x, size=(5000, len(x)), replace=True)</code> สุ่มทุกรอบพร้อมกัน แล้ว <code>.mean(axis=1)</code>', '<code>np.percentile(boot_means, [2.5, 97.5])</code> ได้สองค่าพร้อมกัน'] },

    { title: 'โปรโมชันช่วยเพิ่มยอดขายจริงไหม', diff: 'ยาก',
      prompt: '<p>เปรียบเทียบยอดขายวันที่มีโปรโมชัน (promo = 1) กับวันปกติ (promo = 0)</p><ul><li><code>diff</code> = ค่าเฉลี่ยวันโปรโมชัน − ค่าเฉลี่ยวันปกติ</li><li><code>t_stat</code>, <code>p_value</code> จาก <code>stats.ttest_ind(..., equal_var=False)</code> โดยใส่กลุ่มโปรโมชันก่อน</li><li><code>significant</code> = True ถ้า p_value น้อยกว่า 0.05</li></ul>',
      starter: py`
import pandas as pd
from scipy import stats

daily = pd.read_csv("daily_sales.csv")

diff = ...
t_stat, p_value = ...
significant = ...
print(round(diff), round(t_stat, 2), p_value, significant)
`,
      solution: py`
import pandas as pd
from scipy import stats

daily = pd.read_csv("daily_sales.csv")
promo = daily.loc[daily["promo"] == 1, "sales"]
normal = daily.loc[daily["promo"] == 0, "sales"]

diff = promo.mean() - normal.mean()
t_stat, p_value = stats.ttest_ind(promo, normal, equal_var=False)
significant = p_value < 0.05
print(round(diff), round(t_stat, 2), p_value, significant)
`,
      tests: py`
import pandas as pd
from scipy import stats
d = pd.read_csv("daily_sales.csv")
a, b = d.loc[d["promo"] == 1, "sales"], d.loc[d["promo"] == 0, "sales"]
t0, p0 = stats.ttest_ind(a, b, equal_var=False)
check("diff ถูกต้อง", lambda: approx(diff, a.mean() - b.mean()))
check("t_stat ถูกต้อง", lambda: approx(t_stat, t0, 1e-6), "ใส่กลุ่มโปรโมชันเป็นตัวแรก และ equal_var=False")
check("p_value ถูกต้อง", lambda: approx(p_value, p0, 1e-9))
check("significant ถูกต้อง", lambda: bool(significant) == bool(p0 < 0.05))
`,
      hints: ['แยกสองกลุ่มด้วย <code>daily.loc[daily["promo"] == 1, "sales"]</code>', '<code>stats.ttest_ind(กลุ่ม1, กลุ่ม2, equal_var=False)</code> คืนค่า t และ p'] },
  ],
  exam: [
    { title: 'การทำงานพิเศษกับคะแนนสอบ',
      prompt: '<p>เปรียบเทียบ final_score ของนักเรียนที่ไม่ทำงานพิเศษ (part_time = 0) กับที่ทำ (part_time = 1)</p><ul><li><code>gap</code> = ค่าเฉลี่ยกลุ่มไม่ทำงาน − ค่าเฉลี่ยกลุ่มทำงาน</li><li><code>p_value</code> จาก Welch t-test (equal_var=False)</li><li><code>conclusion</code> = <code>"significant"</code> ถ้า p_value น้อยกว่า 0.05 ไม่เช่นนั้น <code>"not significant"</code></li></ul>',
      starter: py`
import pandas as pd
from scipy import stats

st = pd.read_csv("students.csv")

gap = ...
p_value = ...
conclusion = ...
print(round(gap, 2), p_value, conclusion)
`,
      solution: py`
import pandas as pd
from scipy import stats

st = pd.read_csv("students.csv")
no_job = st.loc[st["part_time"] == 0, "final_score"]
job = st.loc[st["part_time"] == 1, "final_score"]

gap = no_job.mean() - job.mean()
p_value = stats.ttest_ind(no_job, job, equal_var=False).pvalue
conclusion = "significant" if p_value < 0.05 else "not significant"
print(round(gap, 2), p_value, conclusion)
`,
      tests: py`
import pandas as pd
from scipy import stats
s0 = pd.read_csv("students.csv")
a, b = s0.loc[s0["part_time"] == 0, "final_score"], s0.loc[s0["part_time"] == 1, "final_score"]
p0 = stats.ttest_ind(a, b, equal_var=False).pvalue
check("gap ถูกต้อง", lambda: approx(gap, a.mean() - b.mean()))
check("p_value ถูกต้อง", lambda: approx(p_value, p0, 1e-9))
check("conclusion ถูกต้อง", lambda: conclusion == ("significant" if p0 < 0.05 else "not significant"))
` },
    { title: 'z-score และค่าสุดโต่ง',
      prompt: '<p>เพิ่มคอลัมน์ <code>z</code> ใน <code>st</code> = (final_score − ค่าเฉลี่ย) ÷ ส่วนเบี่ยงเบนมาตรฐาน โดยใช้ <code>.std()</code> ของ pandas แล้วหา</p><ul><li><code>n_extreme</code> = จำนวนนักเรียนที่ |z| มากกว่า 2</li><li><code>pct_within_2</code> = เปอร์เซ็นต์ของนักเรียนที่ |z| ไม่เกิน 2</li></ul>',
      starter: py`
import pandas as pd

st = pd.read_csv("students.csv")

n_extreme = ...
pct_within_2 = ...
print(n_extreme, round(pct_within_2, 1))
`,
      solution: py`
import pandas as pd

st = pd.read_csv("students.csv")
score = st["final_score"]
st["z"] = (score - score.mean()) / score.std()

n_extreme = int((st["z"].abs() > 2).sum())
pct_within_2 = (st["z"].abs() <= 2).mean() * 100
print(n_extreme, round(pct_within_2, 1))
`,
      tests: py`
import numpy as np
import pandas as pd
f = pd.read_csv("students.csv")["final_score"]
z0 = (f - f.mean()) / f.std()
check("st มีคอลัมน์ z ที่ถูกต้อง", lambda: np.allclose(st["z"].to_numpy(dtype=float), z0.to_numpy()), "ใช้ score.std() ของ pandas")
check("n_extreme ถูกต้อง", lambda: int(n_extreme) == int((z0.abs() > 2).sum()))
check("pct_within_2 ถูกต้อง", lambda: approx(pct_within_2, (z0.abs() <= 2).mean() * 100, 1e-6))
` },
  ],
});

/* =====================================================================
   11 · Machine learning
   ===================================================================== */
const ST_LOAD = py`
import pandas as pd

st = pd.read_csv("students.csv")
features = ["study_hours", "attendance", "sleep_hours", "part_time", "prev_score"]
X = st[features]
` + '\n';
const ST_REF = py`
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
s0 = pd.read_csv("students.csv")
F0 = ["study_hours", "attendance", "sleep_hours", "part_time", "prev_score"]
` + '\n';
levels.push({
  id: 'ml', tier: 'adv', title: 'Machine Learning ด้วย scikit-learn', libs: ['scikit-learn', 'pandas'], packages: ['pandas', 'scikit-learn', 'matplotlib'],
  timeLimit: 60000,
  blurb: 'แบ่งข้อมูลฝึกและทดสอบ สร้างโมเดลทำนายตัวเลข (regression) และจัดกลุ่ม (classification) วัดผลให้ถูกวิธี ใช้ Pipeline และ cross-validation',
  note: STUDENTS_NOTE + '<p class="muted">โหลด scikit-learn ครั้งแรกใช้เวลานานกว่าไลบรารีอื่นสักครู่</p>',
  intro: [
    { title: 'แนวคิด: X, y และการแบ่งข้อมูล',
      html: '<p><code>X</code> คือข้อมูลที่ใช้ทำนาย (features) <code>y</code> คือสิ่งที่อยากทำนาย (target) ต้องแบ่งข้อมูลส่วนหนึ่งไว้ทดสอบ เพื่อวัดว่าโมเดลทำนายข้อมูลที่ไม่เคยเห็นได้ดีแค่ไหน <code>random_state</code> ทำให้แบ่งซ้ำได้ผลเดิม</p>',
      code: ST_LOAD + py`
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
print(X_train.shape, X_test.shape)
` },
    { title: 'Linear regression และการวัดผล',
      html: '<p>ทุกโมเดลใน scikit-learn ใช้รูปแบบเดียวกัน: <code>fit</code> กับชุดฝึก แล้ว <code>predict</code> ชุดทดสอบ MAE คือคลาดเฉลี่ยกี่หน่วย R² บอกว่าอธิบายความแปรปรวนได้กี่ส่วน (1 = สมบูรณ์)</p>',
      code: ST_LOAD + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = LinearRegression().fit(X_train, y_train)
pred = model.predict(X_test)
print("MAE:", round(mean_absolute_error(y_test, pred), 2), "คะแนน")
print("R2:", round(r2_score(y_test, pred), 3))
pd.Series(model.coef_, index=features).round(2)
` },
    { title: 'Classification และ confusion matrix',
      html: '<p>เมื่อสิ่งที่ทำนายเป็นกลุ่ม เช่น สอบผ่านหรือไม่ ใช้โมเดล classification อย่าง LogisticRegression confusion matrix แสดงว่าทายถูกและผิดแบบไหน แถวคือค่าจริง คอลัมน์คือค่าที่ทาย</p>',
      code: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
pred = clf.predict(X_test)
print("accuracy:", round(accuracy_score(y_test, pred), 3))
confusion_matrix(y_test, pred)
` },
    { title: 'StandardScaler และ Pipeline',
      html: '<p>หลายโมเดลทำงานดีขึ้นเมื่อทุกคอลัมน์อยู่ในสเกลใกล้กัน Pipeline รวมขั้นเตรียมข้อมูลกับโมเดลเป็นชิ้นเดียว ทำให้ scaler เรียนรู้จากชุดฝึกเท่านั้น ไม่รั่วไหลข้อมูลจากชุดทดสอบ</p>',
      code: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
pipe = make_pipeline(StandardScaler(), LogisticRegression())
pipe.fit(X_train, y_train)
print("accuracy:", round(pipe.score(X_test, y_test), 3))
pipe
` },
    { title: 'Cross-validation',
      html: '<p>ผลจากชุดทดสอบชุดเดียวอาจโชคดีหรือโชคร้าย cross-validation แบ่งข้อมูลเป็น k ส่วน สลับกันเป็นชุดทดสอบ แล้วเฉลี่ยผล จึงเชื่อถือได้มากกว่า</p>',
      code: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

scores = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression()), X, st["passed"], cv=5)
print(scores.round(3), "เฉลี่ย", round(scores.mean(), 3))
` },
    { title: 'Decision tree และ overfitting',
      html: '<p>ต้นไม้ที่ลึกเกินไปจำชุดฝึกได้เกือบหมดแต่ทำนายชุดทดสอบแย่ลง เรียกว่า overfitting เทียบความแม่นของชุดฝึกกับชุดทดสอบเมื่อเปลี่ยน <code>max_depth</code></p>',
      code: ST_LOAD + py`
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
for depth in [2, 4, 8, None]:
    tree = DecisionTreeClassifier(max_depth=depth, random_state=0).fit(X_train, y_train)
    print(f"max_depth={depth}: train {tree.score(X_train, y_train):.3f}  test {tree.score(X_test, y_test):.3f}")
pd.Series(tree.feature_importances_, index=features).round(3)
` },
  ],
  exercises: [
    { title: 'แบ่งข้อมูลฝึกและทดสอบ', diff: 'ง่าย',
      prompt: '<p>ให้ <code>y</code> = final_score แล้วแบ่ง X และ y เป็นชุดฝึก 75% ชุดทดสอบ 25% ด้วย <code>train_test_split(..., test_size=0.25, random_state=0)</code> เก็บใน <code>X_train</code>, <code>X_test</code>, <code>y_train</code>, <code>y_test</code></p>',
      starter: ST_LOAD + py`
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = ...
print(X_train.shape, X_test.shape)
`,
      solution: ST_LOAD + py`
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)
print(X_train.shape, X_test.shape)
`,
      tests: ST_REF + py`
a, b, c, d = train_test_split(s0[F0], s0["final_score"], test_size=0.25, random_state=0)
check("ชุดฝึก 300 แถว ชุดทดสอบ 100 แถว", lambda: len(X_train) == 300 and len(X_test) == 100)
check("แบ่งได้แถวเดียวกับเฉลย", lambda: list(X_test.index) == list(b.index), "ใส่ test_size=0.25 และ random_state=0")
check("y ตรงกับ X ทุกแถว", lambda: list(y_test.index) == list(X_test.index) and list(y_train.index) == list(X_train.index))
`,
      hints: ['<code>train_test_split(X, y, test_size=..., random_state=...)</code> คืนค่า 4 ตัวตามลำดับ X_train, X_test, y_train, y_test'] },

    { title: 'ทำนายคะแนนด้วย linear regression', diff: 'กลาง',
      prompt: '<p>สร้าง <code>model</code> = LinearRegression ที่ fit กับชุดฝึกแล้ว ทำนายชุดทดสอบ และหา <code>mae</code> กับ <code>r2</code> บนชุดทดสอบ</p>',
      starter: ST_LOAD + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = ...
mae = ...
r2 = ...
print(round(mae, 2), round(r2, 3))
`,
      solution: ST_LOAD + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
from sklearn.model_selection import train_test_split

y = st["final_score"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LinearRegression().fit(X_train, y_train)
pred = model.predict(X_test)
mae = mean_absolute_error(y_test, pred)
r2 = r2_score(y_test, pred)
print(round(mae, 2), round(r2, 3))
`,
      tests: ST_REF + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score
a, b, c, d = train_test_split(s0[F0], s0["final_score"], test_size=0.2, random_state=42)
p = LinearRegression().fit(a, c).predict(b)
check("model เป็น LinearRegression ที่ fit แล้ว", lambda: isinstance(model, LinearRegression) and hasattr(model, "coef_"), "LinearRegression().fit(X_train, y_train)")
check("mae ถูกต้อง", lambda: approx(mae, mean_absolute_error(d, p), 1e-6), "วัดบนชุดทดสอบ: mean_absolute_error(y_test, pred)")
check("r2 ถูกต้อง", lambda: approx(r2, r2_score(d, p), 1e-6))
`,
      hints: ['<code>model = LinearRegression().fit(X_train, y_train)</code>', 'ทำนายด้วย <code>model.predict(X_test)</code> แล้วเทียบกับ y_test'] },

    { title: 'ทำนายว่าสอบผ่านไหม', diff: 'กลาง',
      prompt: '<p>ให้ <code>y</code> = passed แล้วสร้าง <code>clf</code> = LogisticRegression(max_iter=1000) ที่ fit กับชุดฝึก หา</p><ul><li><code>acc</code> = accuracy บนชุดทดสอบ</li><li><code>cm</code> = confusion matrix บนชุดทดสอบ</li></ul>',
      starter: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

clf = ...
acc = ...
cm = ...
print(round(acc, 3))
cm
`,
      solution: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
from sklearn.model_selection import train_test_split

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

clf = LogisticRegression(max_iter=1000).fit(X_train, y_train)
pred = clf.predict(X_test)
acc = accuracy_score(y_test, pred)
cm = confusion_matrix(y_test, pred)
print(round(acc, 3))
cm
`,
      tests: ST_REF + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
a, b, c, d = train_test_split(s0[F0], s0["passed"], test_size=0.2, random_state=42)
p = LogisticRegression(max_iter=1000).fit(a, c).predict(b)
check("clf เป็น LogisticRegression ที่ fit แล้ว", lambda: isinstance(clf, LogisticRegression) and hasattr(clf, "coef_"))
check("acc ถูกต้อง", lambda: approx(acc, accuracy_score(d, p), 1e-6))
check("cm ถูกต้อง", lambda: np.array_equal(np.asarray(cm), confusion_matrix(d, p)), "confusion_matrix(y_test, pred)")
`,
      hints: ['ใส่ <code>max_iter=1000</code> เพื่อให้โมเดลเรียนจบ', '<code>accuracy_score(y_test, pred)</code> และ <code>confusion_matrix(y_test, pred)</code>'] },

    { title: 'Pipeline และ cross-validation', diff: 'ยาก',
      prompt: '<p>ให้ <code>y</code> = passed แล้ว</p><ul><li>สร้าง <code>pipe</code> = Pipeline ที่มี StandardScaler ตามด้วย LogisticRegression</li><li><code>cv_scores</code> = accuracy จาก cross-validation 5 ส่วนกับข้อมูลทั้งหมด</li><li><code>cv_mean</code> = ค่าเฉลี่ยของ cv_scores</li></ul>',
      starter: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

y = st["passed"]

pipe = ...
cv_scores = ...
cv_mean = ...
print(cv_scores, round(cv_mean, 3))
`,
      solution: ST_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

y = st["passed"]

pipe = make_pipeline(StandardScaler(), LogisticRegression())
cv_scores = cross_val_score(pipe, X, y, cv=5)
cv_mean = cv_scores.mean()
print(cv_scores, round(cv_mean, 3))
`,
      tests: ST_REF + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import StandardScaler
ref_scores = cross_val_score(make_pipeline(StandardScaler(), LogisticRegression()), s0[F0], s0["passed"], cv=5)
check("pipe เป็น Pipeline", lambda: isinstance(pipe, Pipeline), "make_pipeline(StandardScaler(), LogisticRegression())")
check("pipe มี StandardScaler และ LogisticRegression", lambda: any(isinstance(s, StandardScaler) for _, s in pipe.steps) and isinstance(pipe.steps[-1][1], LogisticRegression))
check("cv_scores มี 5 ค่า", lambda: len(cv_scores) == 5, "cross_val_score(pipe, X, y, cv=5)")
check("cv_mean ถูกต้อง", lambda: approx(cv_mean, ref_scores.mean(), 1e-6))
`,
      hints: ['<code>make_pipeline(StandardScaler(), LogisticRegression())</code>', '<code>cross_val_score(pipe, X, y, cv=5)</code> ไม่ต้อง fit เอง'] },
  ],
  exam: [
    { title: 'ทำนายยอดขายรายวัน',
      prompt: '<p>ใช้ <code>daily_sales.csv</code> ทำนาย <code>sales</code></p><ul><li>สร้างคอลัมน์ <code>is_weekend</code> = 1 ถ้าเป็นวันเสาร์หรืออาทิตย์ ไม่เช่นนั้น 0</li><li>ใช้ features: temp_c, rain_mm, promo, is_weekend</li><li>แบ่งด้วย test_size=0.2, random_state=42 แล้วสร้าง <code>model</code> = LinearRegression</li><li><code>r2</code> = R² บนชุดทดสอบ ต้องได้อย่างน้อย 0.55</li></ul>',
      starter: py`
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
from sklearn.model_selection import train_test_split

daily = pd.read_csv("daily_sales.csv", parse_dates=["date"])

model = ...
r2 = ...
print(round(r2, 3))
`,
      solution: py`
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
from sklearn.model_selection import train_test_split

daily = pd.read_csv("daily_sales.csv", parse_dates=["date"])
daily["is_weekend"] = (daily["date"].dt.dayofweek >= 5).astype(int)

X = daily[["temp_c", "rain_mm", "promo", "is_weekend"]]
y = daily["sales"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

model = LinearRegression().fit(X_train, y_train)
r2 = r2_score(y_test, model.predict(X_test))
print(round(r2, 3))
`,
      tests: py`
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import r2_score
d0 = pd.read_csv("daily_sales.csv", parse_dates=["date"])
check("is_weekend ถูกต้องทุกแถว", lambda: list(daily["is_weekend"].astype(int)) == list((d0["date"].dt.dayofweek >= 5).astype(int)), "dt.dayofweek มีค่า 5 และ 6 สำหรับเสาร์และอาทิตย์")
check("ชุดทดสอบมี 74 แถว (20%)", lambda: len(X_test) == 74)
check("model เป็น LinearRegression ที่ fit แล้ว", lambda: isinstance(model, LinearRegression) and hasattr(model, "coef_"))
check("r2 ตรงกับผลของ model บนชุดทดสอบ", lambda: approx(r2, r2_score(y_test, model.predict(X_test)), 1e-6))
check("r2 ตั้งแต่ 0.55", lambda: r2 >= 0.55, "ตรวจว่าใส่ครบทั้ง 4 features")
` },
    { title: 'ต้นไม้ตัดสินใจกับปัจจัยที่สำคัญที่สุด',
      prompt: '<p>ทำนาย <code>passed</code> จาก <code>features</code> ด้วย <code>DecisionTreeClassifier(max_depth=3, random_state=0)</code> แบ่งด้วย test_size=0.2, random_state=42 แล้วหา</p><ul><li><code>acc</code> = accuracy บนชุดทดสอบ</li><li><code>top_feature</code> = ชื่อ feature ที่มีค่า feature_importances_ สูงสุด</li></ul>',
      starter: ST_LOAD + py`
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

acc = ...
top_feature = ...
print(round(acc, 3), top_feature)
`,
      solution: ST_LOAD + py`
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

y = st["passed"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
tree = DecisionTreeClassifier(max_depth=3, random_state=0).fit(X_train, y_train)

acc = tree.score(X_test, y_test)
top_feature = pd.Series(tree.feature_importances_, index=features).idxmax()
print(round(acc, 3), top_feature)
`,
      tests: ST_REF + py`
from sklearn.tree import DecisionTreeClassifier
a, b, c, d = train_test_split(s0[F0], s0["passed"], test_size=0.2, random_state=42)
t0 = DecisionTreeClassifier(max_depth=3, random_state=0).fit(a, c)
check("acc ถูกต้อง", lambda: approx(acc, t0.score(b, d), 1e-6))
check("top_feature ถูกต้อง", lambda: top_feature == F0[int(np.argmax(t0.feature_importances_))])
` },
  ],
});

/* =====================================================================
   14 · Model evaluation and tuning
   ===================================================================== */
const CHURN_NOTE = '<p><code>churn.csv</code> คือข้อมูลสมาชิกร้านกาแฟ 1,500 คน (ข้อมูลจำลอง) มีคอลัมน์ <code>tenure_months</code> (เป็นสมาชิกมากี่เดือน), <code>monthly_spend</code>, <code>visits_30d</code> (มาร้านกี่ครั้งใน 30 วัน), <code>app_user</code>, <code>complaints</code> (จำนวนครั้งที่ร้องเรียน), <code>discount_used</code> และ <code>churn</code> (1 = เลิกเป็นสมาชิก) มีคนเลิกไม่ถึง 1 ใน 5 จึงเป็นข้อมูลไม่สมดุล</p>';
const CHURN_LOAD = py`
import pandas as pd
from sklearn.model_selection import train_test_split

churn = pd.read_csv("churn.csv")
features = ["tenure_months", "monthly_spend", "visits_30d", "app_user", "complaints", "discount_used"]
X = churn[features]
y = churn["churn"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)
` + '\n';
const CHURN_REF = py`
import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, precision_score, recall_score, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import StandardScaler
ch0 = pd.read_csv("churn.csv")
F1 = ["tenure_months", "monthly_spend", "visits_30d", "app_user", "complaints", "discount_used"]
Xtr1, Xte1, ytr1, yte1 = train_test_split(ch0[F1], ch0["churn"], test_size=0.25, random_state=0, stratify=ch0["churn"])
` + '\n';
levels.push({
  id: 'tune', tier: 'adv', title: 'วัดผลและปรับจูนโมเดล', libs: ['scikit-learn'], packages: ['pandas', 'scikit-learn', 'matplotlib'],
  timeLimit: 60000,
  blurb: 'เมื่อข้อมูลไม่สมดุล accuracy อย่างเดียวหลอกได้ ฝึกใช้ precision, recall, F1, ROC AUC ปรับ threshold ใช้ class_weight และหา hyperparameter ด้วย GridSearchCV',
  note: CHURN_NOTE,
  intro: [
    { title: 'เมื่อ accuracy หลอกตา',
      html: '<p>ถ้ามีคนเลิกแค่ 18% โมเดลที่ทายว่า “ไม่มีใครเลิกเลย” ก็ได้ accuracy ราว 82% แล้ว ทั้งที่ไม่มีประโยชน์ เพราะเป้าหมายคือหาคนที่กำลังจะเลิก จึงต้องมีตัววัดอื่น</p>',
      code: CHURN_LOAD + py`
from sklearn.dummy import DummyClassifier

print("สัดส่วนคนเลิก:", round(y.mean(), 3))
dummy = DummyClassifier(strategy="most_frequent").fit(X_train, y_train)
print("accuracy ของโมเดลที่ทายว่าไม่มีใครเลิก:", round(dummy.score(X_test, y_test), 3))
` },
    { title: 'Precision, recall และ F1',
      html: '<ul><li><b>precision</b>: ในคนที่โมเดลทายว่าจะเลิก ทายถูกกี่ %</li><li><b>recall</b>: ในคนที่เลิกจริง โมเดลจับได้กี่ %</li><li><b>F1</b>: ค่าเฉลี่ยแบบ harmonic ของสองค่านี้</li></ul>',
      code: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
print(classification_report(y_test, model.predict(X_test), digits=3))
` },
    { title: 'ปรับ threshold ด้วย predict_proba',
      html: '<p>โมเดลให้ความน่าจะเป็นด้วย <code>predict_proba</code> และ <code>predict</code> ใช้เกณฑ์ 0.5 เป็นค่าเริ่มต้น ลดเกณฑ์ลงจะจับคนเลิกได้มากขึ้น (recall สูงขึ้น) แต่ทายผิดมากขึ้น (precision ลดลง) เลือกเกณฑ์ตามต้นทุนของธุรกิจ</p>',
      code: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
proba = model.predict_proba(X_test)[:, 1]
for th in [0.5, 0.35, 0.2]:
    pred = (proba >= th).astype(int)
    print(f"threshold {th}: precision {precision_score(y_test, pred):.2f}  recall {recall_score(y_test, pred):.2f}")
` },
    { title: 'ROC AUC และ class_weight',
      html: '<p>ROC AUC วัดว่าโมเดลเรียงลำดับคนเสี่ยงได้ดีแค่ไหนโดยไม่ขึ้นกับ threshold (0.5 = เดาสุ่ม, 1 = สมบูรณ์) ส่วน <code>class_weight="balanced"</code> ให้น้ำหนักกลุ่มน้อยมากขึ้นตอนเรียน ทำให้ recall สูงขึ้น</p>',
      code: CHURN_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import RocCurveDisplay, recall_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

balanced = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")).fit(X_train, y_train)
print("AUC:", round(roc_auc_score(y_test, balanced.predict_proba(X_test)[:, 1]), 3))
print("recall:", round(recall_score(y_test, balanced.predict(X_test)), 3))
disp = RocCurveDisplay.from_estimator(balanced, X_test, y_test)
plt.show()
` },
    { title: 'GridSearchCV: หา hyperparameter ที่ดีที่สุด',
      html: '<p>ลองค่าพารามิเตอร์หลายค่าด้วย cross-validation บนชุดฝึกเท่านั้น แล้วเลือกค่าที่ได้คะแนนดีที่สุด ชื่อพารามิเตอร์ใน Pipeline เขียนเป็น <code>ชื่อขั้น__พารามิเตอร์</code></p>',
      code: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

pipe = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced"))
grid = GridSearchCV(pipe, {"logisticregression__C": [0.01, 0.1, 1, 10]}, scoring="f1", cv=5)
grid.fit(X_train, y_train)
print(grid.best_params_, round(grid.best_score_, 3))
pd.DataFrame(grid.cv_results_)[["param_logisticregression__C", "mean_test_score"]]
` },
  ],
  exercises: [
    { title: 'โมเดลที่ไม่ทำอะไรเลยได้คะแนนเท่าไร', diff: 'ง่าย',
      prompt: '<p>หา</p><ul><li><code>churn_rate</code> = สัดส่วนคนที่เลิกในข้อมูลทั้งหมด</li><li><code>baseline_acc</code> = accuracy บนชุดทดสอบ ถ้าทายว่าทุกคน “ไม่เลิก” (0)</li></ul>',
      starter: CHURN_LOAD + py`
churn_rate = ...
baseline_acc = ...
print(round(churn_rate, 3), round(baseline_acc, 3))
`,
      solution: CHURN_LOAD + py`
churn_rate = y.mean()
baseline_acc = (y_test == 0).mean()
print(round(churn_rate, 3), round(baseline_acc, 3))
`,
      tests: CHURN_REF + py`
check("churn_rate ถูกต้อง", lambda: approx(churn_rate, ch0["churn"].mean()), 'y.mean() เพราะ churn เป็น 0 กับ 1')
check("baseline_acc ถูกต้อง", lambda: approx(baseline_acc, (yte1 == 0).mean()), "สัดส่วนของ y_test ที่เป็น 0")
`,
      hints: ['ค่าเฉลี่ยของคอลัมน์ 0/1 คือสัดส่วนของ 1', 'ถ้าทายว่า 0 ทุกคน จะถูกเฉพาะคนที่ y_test เป็น 0'] },

    { title: 'Precision, recall และ F1', diff: 'กลาง',
      prompt: '<p>สร้าง <code>model</code> = Pipeline ของ StandardScaler กับ LogisticRegression ที่ fit กับชุดฝึก แล้วหา <code>precision</code>, <code>recall</code> และ <code>f1</code> ของกลุ่มที่เลิก (1) บนชุดทดสอบ</p>',
      starter: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, precision_score, recall_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = ...
precision = ...
recall = ...
f1 = ...
print(round(precision, 3), round(recall, 3), round(f1, 3))
`,
      solution: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import f1_score, precision_score, recall_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)
pred = model.predict(X_test)
precision = precision_score(y_test, pred)
recall = recall_score(y_test, pred)
f1 = f1_score(y_test, pred)
print(round(precision, 3), round(recall, 3), round(f1, 3))
`,
      tests: CHURN_REF + py`
p1 = make_pipeline(StandardScaler(), LogisticRegression()).fit(Xtr1, ytr1).predict(Xte1)
check("model เป็น Pipeline", lambda: isinstance(model, Pipeline))
check("precision ถูกต้อง", lambda: approx(precision, precision_score(yte1, p1)))
check("recall ถูกต้อง", lambda: approx(recall, recall_score(yte1, p1)))
check("f1 ถูกต้อง", lambda: approx(f1, f1_score(yte1, p1)))
`,
      hints: ['<code>make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)</code>', '<code>precision_score(y_test, pred)</code> คิดของกลุ่ม 1 เป็นค่าเริ่มต้น'] },

    { title: 'ลด threshold เพื่อจับคนเลิกให้ได้มากขึ้น', diff: 'กลาง',
      prompt: '<p>ใช้ <code>model</code> ที่ fit ไว้แล้ว</p><ul><li><code>proba</code> = ความน่าจะเป็นที่จะเลิกของชุดทดสอบ (คอลัมน์ที่ 1 ของ predict_proba)</li><li><code>pred_03</code> = ทายว่าเลิก (1) เมื่อ proba ตั้งแต่ 0.3</li><li><code>recall_03</code> และ <code>precision_03</code> ของ pred_03</li></ul>',
      starter: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)

proba = ...
pred_03 = ...
recall_03 = ...
precision_03 = ...
print(round(recall_03, 3), round(precision_03, 3))
`,
      solution: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

model = make_pipeline(StandardScaler(), LogisticRegression()).fit(X_train, y_train)

proba = model.predict_proba(X_test)[:, 1]
pred_03 = (proba >= 0.3).astype(int)
recall_03 = recall_score(y_test, pred_03)
precision_03 = precision_score(y_test, pred_03)
print(round(recall_03, 3), round(precision_03, 3))
`,
      tests: CHURN_REF + py`
pr = make_pipeline(StandardScaler(), LogisticRegression()).fit(Xtr1, ytr1).predict_proba(Xte1)[:, 1]
pd3 = (pr >= 0.3).astype(int)
check("proba ถูกต้อง", lambda: np.allclose(proba, pr), "model.predict_proba(X_test)[:, 1]")
check("pred_03 ถูกต้อง", lambda: np.array_equal(np.asarray(pred_03).astype(int), pd3), "(proba >= 0.3).astype(int)")
check("recall_03 ถูกต้อง", lambda: approx(recall_03, recall_score(yte1, pd3)))
check("precision_03 ถูกต้อง", lambda: approx(precision_03, precision_score(yte1, pd3)))
`,
      hints: ['<code>predict_proba</code> คืน 2 คอลัมน์ (ไม่เลิก, เลิก) ใช้ <code>[:, 1]</code>', 'เปรียบเทียบ <code>proba >= 0.3</code> ได้ True/False แล้วแปลงเป็น 0/1 ด้วย <code>.astype(int)</code>'] },

    { title: 'class_weight และ ROC AUC', diff: 'ยาก',
      prompt: '<p>สร้าง <code>balanced</code> = Pipeline ของ StandardScaler กับ <code>LogisticRegression(class_weight="balanced")</code> fit กับชุดฝึก แล้วหา</p><ul><li><code>auc</code> = ROC AUC บนชุดทดสอบ (ใช้ predict_proba)</li><li><code>recall_bal</code> = recall บนชุดทดสอบที่ threshold ปกติ</li></ul>',
      starter: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

balanced = ...
auc = ...
recall_bal = ...
print(round(auc, 3), round(recall_bal, 3))
`,
      solution: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score, roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

balanced = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")).fit(X_train, y_train)
auc = roc_auc_score(y_test, balanced.predict_proba(X_test)[:, 1])
recall_bal = recall_score(y_test, balanced.predict(X_test))
print(round(auc, 3), round(recall_bal, 3))
`,
      tests: CHURN_REF + py`
b0 = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")).fit(Xtr1, ytr1)
check("balanced ใช้ class_weight แบบ balanced", lambda: isinstance(balanced, Pipeline) and balanced.steps[-1][1].class_weight == "balanced", 'LogisticRegression(class_weight="balanced")')
check("auc ถูกต้อง", lambda: approx(auc, roc_auc_score(yte1, b0.predict_proba(Xte1)[:, 1])), "roc_auc_score ต้องใช้ความน่าจะเป็น ไม่ใช่ค่า 0/1")
check("recall_bal ถูกต้อง", lambda: approx(recall_bal, recall_score(yte1, b0.predict(Xte1))))
`,
      hints: ['ใส่ <code>class_weight="balanced"</code> ใน LogisticRegression', '<code>roc_auc_score(y_test, balanced.predict_proba(X_test)[:, 1])</code>'] },
  ],
  exam: [
    { title: 'หา C ที่ดีที่สุดด้วย GridSearchCV',
      prompt: '<p>ใช้ <code>GridSearchCV</code> กับ Pipeline ของ StandardScaler และ <code>LogisticRegression(class_weight="balanced")</code> ลองค่า C = 0.01, 0.1, 1, 10 ด้วย <code>scoring="f1"</code> และ <code>cv=5</code> บนชุดฝึก แล้วหา</p><ul><li><code>best_C</code> = ค่า C ที่ดีที่สุด</li><li><code>best_cv_f1</code> = F1 เฉลี่ยจาก cross-validation ของค่านั้น</li></ul>',
      starter: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

best_C = ...
best_cv_f1 = ...
print(best_C, round(best_cv_f1, 3))
`,
      solution: CHURN_LOAD + py`
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GridSearchCV
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

pipe = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced"))
grid = GridSearchCV(pipe, {"logisticregression__C": [0.01, 0.1, 1, 10]}, scoring="f1", cv=5)
grid.fit(X_train, y_train)
best_C = grid.best_params_["logisticregression__C"]
best_cv_f1 = grid.best_score_
print(best_C, round(best_cv_f1, 3))
`,
      tests: CHURN_REF + py`
from sklearn.model_selection import GridSearchCV
g0 = GridSearchCV(make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")), {"logisticregression__C": [0.01, 0.1, 1, 10]}, scoring="f1", cv=5).fit(Xtr1, ytr1)
check("best_C ถูกต้อง", lambda: approx(best_C, g0.best_params_["logisticregression__C"]), 'grid.best_params_["logisticregression__C"]')
check("best_cv_f1 ถูกต้อง", lambda: approx(best_cv_f1, g0.best_score_))
` },
    { title: 'RandomForest กับ LogisticRegression',
      prompt: '<p>เปรียบเทียบสองโมเดลด้วย ROC AUC บนชุดทดสอบ</p><ul><li><code>lr_auc</code> จาก Pipeline StandardScaler + <code>LogisticRegression(class_weight="balanced")</code></li><li><code>rf_auc</code> จาก <code>RandomForestClassifier(n_estimators=200, min_samples_leaf=5, class_weight="balanced", random_state=0)</code></li><li><code>winner</code> = <code>"rf"</code> หรือ <code>"lr"</code> ตาม AUC ที่สูงกว่า</li></ul>',
      starter: CHURN_LOAD + py`
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

lr_auc = ...
rf_auc = ...
winner = ...
print(round(lr_auc, 3), round(rf_auc, 3), winner)
`,
      solution: CHURN_LOAD + py`
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import roc_auc_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

lr = make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")).fit(X_train, y_train)
rf = RandomForestClassifier(n_estimators=200, min_samples_leaf=5, class_weight="balanced", random_state=0).fit(X_train, y_train)
lr_auc = roc_auc_score(y_test, lr.predict_proba(X_test)[:, 1])
rf_auc = roc_auc_score(y_test, rf.predict_proba(X_test)[:, 1])
winner = "rf" if rf_auc > lr_auc else "lr"
print(round(lr_auc, 3), round(rf_auc, 3), winner)
`,
      tests: CHURN_REF + py`
from sklearn.ensemble import RandomForestClassifier
a0 = roc_auc_score(yte1, make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced")).fit(Xtr1, ytr1).predict_proba(Xte1)[:, 1])
r0 = roc_auc_score(yte1, RandomForestClassifier(n_estimators=200, min_samples_leaf=5, class_weight="balanced", random_state=0).fit(Xtr1, ytr1).predict_proba(Xte1)[:, 1])
check("lr_auc ถูกต้อง", lambda: approx(lr_auc, a0))
check("rf_auc ถูกต้อง", lambda: approx(rf_auc, r0), "ใช้พารามิเตอร์ตามโจทย์ทุกตัว รวม random_state=0")
check("winner ถูกต้อง", lambda: winner == ("rf" if r0 > a0 else "lr"))
` },
  ],
});

/* =====================================================================
   15 · Clustering and PCA
   ===================================================================== */
const MEMBERS_NOTE = '<p><code>members.csv</code> คือข้อมูลสมาชิก 300 คน (ข้อมูลจำลอง) ไม่มีคำตอบว่าใครอยู่กลุ่มไหน มีคอลัมน์ <code>age</code>, <code>income_k</code> (รายได้ต่อเดือน พันบาท), <code>visits_month</code>, <code>avg_spend</code> (บาทต่อครั้ง) และ <code>online_share</code> (สัดส่วนการสั่งผ่านแอป 0–1)</p>';
const MEM_LOAD = py`
import pandas as pd
from sklearn.preprocessing import StandardScaler

members = pd.read_csv("members.csv")
features = ["age", "income_k", "visits_month", "avg_spend", "online_share"]
X_scaled = StandardScaler().fit_transform(members[features])
` + '\n';
const MEM_REF = py`
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
m0 = pd.read_csv("members.csv")
F2 = ["age", "income_k", "visits_month", "avg_spend", "online_share"]
Xs0 = StandardScaler().fit_transform(m0[F2])
km0 = KMeans(n_clusters=4, n_init=10, random_state=0).fit(Xs0)
` + '\n';
levels.push({
  id: 'clust', tier: 'adv', title: 'จัดกลุ่มลูกค้าด้วย KMeans และ PCA', libs: ['scikit-learn', 'Matplotlib'], packages: ['pandas', 'scikit-learn', 'matplotlib'],
  timeLimit: 60000,
  blurb: 'การเรียนรู้แบบไม่มีผู้สอน (unsupervised): ปรับสเกล จัดกลุ่มด้วย KMeans เลือกจำนวนกลุ่มด้วย elbow และ silhouette ลดมิติด้วย PCA และตีความกลุ่มลูกค้า',
  note: MEMBERS_NOTE,
  intro: [
    { title: 'ไม่มีคำตอบ แต่อยากรู้ว่ามีลูกค้ากี่แบบ',
      html: '<p>KMeans จัดกลุ่มจากระยะห่างระหว่างจุด ถ้าไม่ปรับสเกลก่อน คอลัมน์ที่ตัวเลขใหญ่อย่าง avg_spend จะมีผลมากกว่า online_share ที่อยู่แค่ 0–1 ทั้งที่ไม่ได้สำคัญกว่า</p>',
      code: py`
import pandas as pd

members = pd.read_csv("members.csv")
members.describe().round(2)
` },
    { title: 'KMeans',
      html: '<p>กำหนดจำนวนกลุ่ม (k) แล้ว KMeans จะหาจุดศูนย์กลางของแต่ละกลุ่ม ใส่ <code>n_init=10</code> ให้ลองเริ่มหลายครั้งแล้วเลือกผลที่ดีที่สุด และ <code>random_state</code> ให้ได้ผลเดิมทุกครั้ง</p>',
      code: MEM_LOAD + py`
from sklearn.cluster import KMeans

km = KMeans(n_clusters=4, n_init=10, random_state=0).fit(X_scaled)
members["cluster"] = km.labels_
members["cluster"].value_counts().sort_index()
` },
    { title: 'เลือกจำนวนกลุ่ม: elbow และ silhouette',
      html: '<p><b>inertia</b> (ผลรวมระยะห่างภายในกลุ่ม) ลดลงเสมอเมื่อเพิ่ม k ให้มองหาจุดหักศอก ส่วน <b>silhouette</b> (−1 ถึง 1) ยิ่งสูงยิ่งแปลว่ากลุ่มแยกกันชัด</p>',
      code: MEM_LOAD + py`
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

for k in range(2, 8):
    km = KMeans(n_clusters=k, n_init=10, random_state=0).fit(X_scaled)
    print(k, round(km.inertia_, 1), round(silhouette_score(X_scaled, km.labels_), 3))
` },
    { title: 'PCA: ลด 5 มิติให้เหลือ 2 เพื่อดูภาพ',
      html: '<p>PCA หาทิศทางที่ข้อมูลกระจายมากที่สุด แล้วฉายข้อมูลลงไป ทำให้วาดข้อมูลหลายมิติบนกราฟ 2 มิติได้ <code>explained_variance_ratio_</code> บอกว่าแต่ละแกนเก็บข้อมูลไว้กี่ส่วน</p>',
      code: MEM_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

pca = PCA(n_components=2)
pts = pca.fit_transform(X_scaled)
print("สัดส่วนความแปรปรวนที่อธิบายได้:", pca.explained_variance_ratio_.round(3))
labels = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(X_scaled)

fig, ax = plt.subplots(figsize=(5.5, 4.5))
ax.scatter(pts[:, 0], pts[:, 1], c=labels, cmap="tab10", s=16)
ax.set_xlabel("PC1")
ax.set_ylabel("PC2")
plt.show()
` },
    { title: 'ตีความกลุ่มเป็นภาษาธุรกิจ',
      html: '<p>ตัวเลขกลุ่ม 0–3 ไม่มีความหมายในตัวเอง ต้องดูค่าเฉลี่ยของแต่ละกลุ่มแล้วตั้งชื่อ เช่น “วัยเรียน มาบ่อย จ่ายน้อย” หรือ “ครอบครัว มานาน ๆ ครั้ง จ่ายเยอะ”</p>',
      code: MEM_LOAD + py`
from sklearn.cluster import KMeans

members["cluster"] = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(X_scaled)
members.groupby("cluster")[features].mean().round(1)
` },
  ],
  exercises: [
    { title: 'ปรับสเกลก่อนจัดกลุ่ม', diff: 'ง่าย',
      prompt: '<p>สร้าง <code>X_scaled</code> = ผลของ <code>StandardScaler().fit_transform</code> กับคอลัมน์ใน <code>features</code> (ทุกคอลัมน์จะมีค่าเฉลี่ย 0 และส่วนเบี่ยงเบนมาตรฐาน 1)</p>',
      starter: py`
import pandas as pd
from sklearn.preprocessing import StandardScaler

members = pd.read_csv("members.csv")
features = ["age", "income_k", "visits_month", "avg_spend", "online_share"]

X_scaled = ...
print(X_scaled.mean(axis=0).round(3), X_scaled.std(axis=0).round(3))
`,
      solution: py`
import pandas as pd
from sklearn.preprocessing import StandardScaler

members = pd.read_csv("members.csv")
features = ["age", "income_k", "visits_month", "avg_spend", "online_share"]

X_scaled = StandardScaler().fit_transform(members[features])
print(X_scaled.mean(axis=0).round(3), X_scaled.std(axis=0).round(3))
`,
      tests: MEM_REF + py`
check("X_scaled มี shape (300, 5)", lambda: np.shape(X_scaled) == (300, 5))
check("ทุกคอลัมน์มีค่าเฉลี่ย 0 และส่วนเบี่ยงเบนมาตรฐาน 1", lambda: np.allclose(np.mean(X_scaled, axis=0), 0, atol=1e-6) and np.allclose(np.std(X_scaled, axis=0), 1, atol=1e-6))
check("ค่าตรงกับ StandardScaler", lambda: np.allclose(X_scaled, Xs0))
`,
      hints: ['<code>StandardScaler().fit_transform(members[features])</code>'] },

    { title: 'จัดกลุ่ม 4 กลุ่มด้วย KMeans', diff: 'กลาง',
      prompt: '<p>สร้าง <code>km</code> = <code>KMeans(n_clusters=4, n_init=10, random_state=0)</code> ที่ fit กับ X_scaled แล้วหา <code>sizes</code> = จำนวนสมาชิกในแต่ละกลุ่ม (Series หรือ list ก็ได้)</p>',
      starter: MEM_LOAD + py`
from sklearn.cluster import KMeans

km = ...
sizes = ...
sizes
`,
      solution: MEM_LOAD + py`
from sklearn.cluster import KMeans

km = KMeans(n_clusters=4, n_init=10, random_state=0).fit(X_scaled)
sizes = pd.Series(km.labels_).value_counts().sort_index()
sizes
`,
      tests: MEM_REF + py`
from sklearn.metrics import adjusted_rand_score
check("km เป็น KMeans 4 กลุ่มที่ fit แล้ว", lambda: isinstance(km, KMeans) and km.n_clusters == 4 and hasattr(km, "labels_"))
check("จัดกลุ่มได้ผลเดียวกับเฉลย", lambda: adjusted_rand_score(km.labels_, km0.labels_) == 1.0, "ใช้ n_init=10 และ random_state=0")
check("sizes ถูกต้อง", lambda: sorted(int(v) for v in list(sizes)) == sorted(np.bincount(km0.labels_).tolist()), "นับจาก km.labels_ ด้วย value_counts()")
`,
      hints: ['<code>KMeans(n_clusters=4, n_init=10, random_state=0).fit(X_scaled)</code>', 'กลุ่มของแต่ละคนอยู่ใน <code>km.labels_</code>'] },

    { title: 'เลือก k ด้วย silhouette', diff: 'กลาง',
      prompt: '<p>สำหรับ k = 2 ถึง 7 ให้ fit <code>KMeans(n_clusters=k, n_init=10, random_state=0)</code> แล้วคำนวณ silhouette score เก็บใน <code>scores</code> (dict หรือ Series ที่ key เป็น k) และหา <code>best_k</code> = k ที่ silhouette สูงสุด</p>',
      starter: MEM_LOAD + py`
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

scores = {}
# วนลูป k = 2 ถึง 7

best_k = ...
print(scores, best_k)
`,
      solution: MEM_LOAD + py`
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

scores = {}
for k in range(2, 8):
    labels = KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(X_scaled)
    scores[k] = silhouette_score(X_scaled, labels)

best_k = max(scores, key=scores.get)
print(scores, best_k)
`,
      tests: MEM_REF + py`
from sklearn.metrics import silhouette_score
ref = {k: silhouette_score(Xs0, KMeans(n_clusters=k, n_init=10, random_state=0).fit_predict(Xs0)) for k in range(2, 8)}
check("scores มีครบ k = 2 ถึง 7", lambda: all(k in scores for k in range(2, 8)) and len(scores) == 6)
check("silhouette ของทุก k ถูกต้อง", lambda: all(approx(scores[k], ref[k], 1e-6) for k in range(2, 8)))
check("best_k ถูกต้อง", lambda: int(best_k) == max(ref, key=ref.get), "max(scores, key=scores.get)")
`,
      hints: ['ในลูป: <code>labels = KMeans(...).fit_predict(X_scaled)</code> แล้ว <code>scores[k] = silhouette_score(X_scaled, labels)</code>', 'หา key ที่ค่ามากสุดด้วย <code>max(scores, key=scores.get)</code>'] },

    { title: 'ดูกลุ่มด้วย PCA', diff: 'ยาก',
      prompt: '<p>สร้าง <code>pca</code> = PCA 2 องค์ประกอบที่ fit กับ X_scaled แล้วหา</p><ul><li><code>X_pca</code> = ข้อมูลที่ฉายแล้ว shape (300, 2)</li><li><code>explained</code> = สัดส่วนความแปรปรวนรวมที่ 2 องค์ประกอบอธิบายได้</li></ul><p>แล้ววาด scatter ของ X_pca ระบายสีตาม <code>labels</code></p>',
      starter: MEM_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

labels = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(X_scaled)

pca = ...
X_pca = ...
explained = ...
print(round(explained, 3))

plt.show()
`,
      solution: MEM_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA

labels = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(X_scaled)

pca = PCA(n_components=2)
X_pca = pca.fit_transform(X_scaled)
explained = pca.explained_variance_ratio_.sum()
print(round(explained, 3))

fig, ax = plt.subplots(figsize=(5.5, 4.5))
ax.scatter(X_pca[:, 0], X_pca[:, 1], c=labels, cmap="tab10", s=16)
ax.set_xlabel("PC1")
ax.set_ylabel("PC2")
plt.show()
`,
      tests: MEM_REF + py`
from sklearn.decomposition import PCA
p0 = PCA(n_components=2).fit(Xs0)
check("X_pca มี shape (300, 2)", lambda: np.shape(X_pca) == (300, 2))
check("ค่าที่ฉายแล้วถูกต้อง", lambda: np.allclose(np.abs(X_pca), np.abs(p0.transform(Xs0)), atol=1e-6), "pca.fit_transform(X_scaled)")
check("explained ถูกต้อง", lambda: approx(explained, p0.explained_variance_ratio_.sum()), "pca.explained_variance_ratio_.sum()")
check("มี scatter 300 จุด", lambda: any(len(c.get_offsets()) == 300 for ax in all_axes() for c in ax.collections), "ax.scatter(X_pca[:, 0], X_pca[:, 1], c=labels)")
`,
      hints: ['<code>pca = PCA(n_components=2)</code> แล้ว <code>X_pca = pca.fit_transform(X_scaled)</code>', 'ระบายสีด้วย <code>ax.scatter(..., c=labels, cmap="tab10")</code>'] },
  ],
  exam: [
    { title: 'โปรไฟล์ของแต่ละกลุ่ม',
      prompt: '<p>เพิ่มคอลัมน์ <code>cluster</code> ใน <code>members</code> จาก <code>KMeans(n_clusters=4, n_init=10, random_state=0)</code> แล้วหา</p><ul><li><code>profile</code> = ค่าเฉลี่ยของทุกคอลัมน์ใน features แยกตาม cluster</li><li><code>big_spender</code> = หมายเลขกลุ่มที่ avg_spend เฉลี่ยสูงสุด</li></ul>',
      starter: MEM_LOAD + py`
from sklearn.cluster import KMeans

profile = ...
big_spender = ...
print(big_spender)
profile
`,
      solution: MEM_LOAD + py`
from sklearn.cluster import KMeans

members["cluster"] = KMeans(n_clusters=4, n_init=10, random_state=0).fit_predict(X_scaled)
profile = members.groupby("cluster")[features].mean()
big_spender = profile["avg_spend"].idxmax()
print(big_spender)
profile
`,
      tests: MEM_REF + py`
pr0 = m0.assign(cluster=km0.labels_).groupby("cluster")[F2].mean()
check("members มีคอลัมน์ cluster ที่ตรงกับเฉลย", lambda: np.array_equal(members["cluster"].to_numpy(), km0.labels_))
check("profile มีครบ 4 กลุ่ม 5 คอลัมน์", lambda: np.shape(profile) == (4, 5))
check("ค่าเฉลี่ยใน profile ถูกต้อง", lambda: np.allclose(profile.loc[pr0.index, F2].to_numpy(dtype=float), pr0.to_numpy()))
check("big_spender ถูกต้อง", lambda: int(big_spender) == int(pr0["avg_spend"].idxmax()))
` },
    { title: 'กราฟ elbow',
      prompt: '<p>คำนวณ inertia ของ <code>KMeans(n_clusters=k, n_init=10, random_state=0)</code> สำหรับ k = 1 ถึง 8 เก็บเป็น list ชื่อ <code>inertias</code> แล้ววาดกราฟเส้นของ k กับ inertia พร้อมชื่อแกนทั้งสอง</p>',
      starter: MEM_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans

inertias = []

plt.show()
`,
      solution: MEM_LOAD + py`
import matplotlib.pyplot as plt
from sklearn.cluster import KMeans

inertias = []
for k in range(1, 9):
    inertias.append(KMeans(n_clusters=k, n_init=10, random_state=0).fit(X_scaled).inertia_)

fig, ax = plt.subplots(figsize=(6, 3.5))
ax.plot(range(1, 9), inertias, marker="o")
ax.set_xlabel("k")
ax.set_ylabel("Inertia")
plt.show()
`,
      tests: MEM_REF + py`
ref = [KMeans(n_clusters=k, n_init=10, random_state=0).fit(Xs0).inertia_ for k in range(1, 9)]
check("inertias มี 8 ค่า", lambda: len(inertias) == 8)
check("inertia ของทุก k ถูกต้อง", lambda: np.allclose(inertias, ref, rtol=1e-6))
ax8 = next((ax for ax in all_axes() for l in ax.get_lines() if len(l.get_ydata()) == 8 and np.allclose(np.asarray(l.get_ydata(), dtype=float), ref, rtol=1e-6)), None)
check("มีกราฟเส้น 8 จุดของ inertia", lambda: ax8 is not None)
check("มีชื่อแกน x และ y", lambda: bool(ax8.get_xlabel() and ax8.get_ylabel()))
` },
  ],
});

/* =====================================================================
   16 · Text data
   ===================================================================== */
const REVIEWS_NOTE = '<p><code>reviews.csv</code> คือรีวิวร้านกาแฟภาษาไทย 400 ข้อความ (ข้อมูลจำลอง) มีคอลัมน์ <code>review</code>, <code>rating</code> (1–5) และ <code>label</code> (<code>pos</code> = ชม, <code>neg</code> = ติ) บางรีวิวมีทั้งคำชมและคำติปนกัน</p>';
const REV_LOAD = py`
import pandas as pd
from sklearn.model_selection import train_test_split

reviews = pd.read_csv("reviews.csv")
X_train, X_test, y_train, y_test = train_test_split(
    reviews["review"], reviews["label"], test_size=0.25, random_state=0, stratify=reviews["label"]
)
` + '\n';
const REV_REF = py`
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
r0 = pd.read_csv("reviews.csv")
Xtr2, Xte2, ytr2, yte2 = train_test_split(r0["review"], r0["label"], test_size=0.25, random_state=0, stratify=r0["label"])
mdl0 = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(Xtr2, ytr2)
` + '\n';
levels.push({
  id: 'text', tier: 'adv', title: 'ข้อมูลข้อความ: วิเคราะห์รีวิวภาษาไทย', libs: ['scikit-learn', 'pandas'], packages: ['pandas', 'scikit-learn'],
  timeLimit: 60000,
  blurb: 'แปลงข้อความเป็นตัวเลขด้วย character n-gram และ TF-IDF สร้างโมเดลแยกรีวิวชมกับติ วัดผล และดูว่าโมเดลให้น้ำหนักกับคำไหน',
  note: REVIEWS_NOTE,
  intro: [
    { title: 'สำรวจข้อความ',
      html: '<p>ข้อความเป็นข้อมูลชนิดหนึ่ง เริ่มจากดูสัดส่วนของแต่ละกลุ่ม ความยาว และคำที่พบบ่อยด้วย <code>.str</code></p>',
      code: py`
import pandas as pd

reviews = pd.read_csv("reviews.csv")
print(reviews["label"].value_counts())
reviews["length"] = reviews["review"].str.len()
print(reviews.groupby("label")["length"].mean().round(1))
reviews.head(8)
` },
    { title: 'ภาษาไทยไม่เว้นวรรคระหว่างคำ',
      html: '<p>ภาษาอังกฤษแยกคำด้วยช่องว่างได้ แต่ภาษาไทยเขียนติดกัน วิธีง่ายที่ใช้ได้ทันทีคือ character n-gram คือตัดข้อความเป็นชิ้นละ 2–3 ตัวอักษร งานจริงมักใช้ไลบรารีตัดคำอย่าง PyThaiNLP ซึ่งยังติดตั้งในเว็บนี้ไม่ได้</p>',
      code: py`
from sklearn.feature_extraction.text import CountVectorizer

vec = CountVectorizer(analyzer="char", ngram_range=(2, 2))
X = vec.fit_transform(["กาแฟอร่อย", "กาแฟจืด"])
print(vec.get_feature_names_out())
X.toarray()
` },
    { title: 'TF-IDF',
      html: '<p>TF-IDF ให้น้ำหนักชิ้นข้อความที่พบบ่อยในรีวิวนั้น แต่ไม่ได้พบในทุกรีวิว ชิ้นที่มีอยู่ทั่วไปอย่าง “มา” จึงได้น้ำหนักน้อย ผลลัพธ์เป็น sparse matrix ที่ส่วนใหญ่เป็น 0</p>',
      code: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer

vec = TfidfVectorizer(analyzer="char", ngram_range=(2, 3))
X_train_vec = vec.fit_transform(X_train)
print(X_train_vec.shape, "แถว × ชิ้นข้อความ")
print("สัดส่วนช่องที่ไม่เป็น 0:", round(X_train_vec.nnz / (X_train_vec.shape[0] * X_train_vec.shape[1]), 4))
` },
    { title: 'Pipeline: TF-IDF + LogisticRegression',
      html: '<p>รวมการแปลงข้อความกับโมเดลเป็น Pipeline เดียว จึงส่งข้อความดิบเข้า <code>predict</code> ได้เลย</p>',
      code: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
print("accuracy:", round(model.score(X_test, y_test), 3))
model.predict(["กาแฟอร่อย พนักงานยิ้มแย้ม", "รอนานมาก กาแฟจืด"])
` },
    { title: 'โมเดลให้น้ำหนักกับอะไร',
      html: '<p>ค่าสัมประสิทธิ์ของ LogisticRegression บอกว่าชิ้นข้อความไหนดึงไปทางชมหรือทางติ ช่วยตรวจว่าโมเดลเรียนสิ่งที่สมเหตุสมผล</p>',
      code: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(X_train, y_train)
vec = model.named_steps["tfidfvectorizer"]
clf = model.named_steps["logisticregression"]
coef = pd.Series(clf.coef_[0], index=vec.get_feature_names_out())
print("ดึงไปทาง", clf.classes_[1], ":", list(coef.nlargest(10).index))
print("ดึงไปทาง", clf.classes_[0], ":", list(coef.nsmallest(10).index))
` },
  ],
  exercises: [
    { title: 'นับรีวิวและความยาว', diff: 'ง่าย',
      prompt: '<p>หา</p><ul><li><code>n_pos</code> และ <code>n_neg</code> = จำนวนรีวิวชมและติ</li><li><code>avg_len</code> = ความยาวเฉลี่ย (จำนวนตัวอักษร) ของรีวิวแยกตาม label (Series)</li></ul>',
      starter: py`
import pandas as pd

reviews = pd.read_csv("reviews.csv")

n_pos = ...
n_neg = ...
avg_len = ...
print(n_pos, n_neg)
avg_len
`,
      solution: py`
import pandas as pd

reviews = pd.read_csv("reviews.csv")

counts = reviews["label"].value_counts()
n_pos = counts["pos"]
n_neg = counts["neg"]
avg_len = reviews.groupby("label")["review"].apply(lambda s: s.str.len().mean())
print(n_pos, n_neg)
avg_len
`,
      tests: py`
import pandas as pd
r = pd.read_csv("reviews.csv")
L = r["review"].str.len().groupby(r["label"]).mean()
check("n_pos และ n_neg ถูกต้อง", lambda: int(n_pos) == int((r["label"] == "pos").sum()) and int(n_neg) == int((r["label"] == "neg").sum()), 'reviews["label"].value_counts()')
check("avg_len มีทั้ง pos และ neg", lambda: set(avg_len.index) == {"pos", "neg"})
check("ความยาวเฉลี่ยถูกต้อง", lambda: all(approx(avg_len[k], L[k]) for k in ["pos", "neg"]), '.str.len() แล้ว groupby label')
`,
      hints: ['<code>reviews["review"].str.len()</code> ได้จำนวนตัวอักษรของทุกรีวิว', 'จัดกลุ่มตาม label: <code>.groupby(reviews["label"]).mean()</code>'] },

    { title: 'รีวิวที่พูดถึงราคา', diff: 'กลาง',
      prompt: '<p>หา</p><ul><li><code>price_reviews</code> = แถวของรีวิวที่มีคำว่า “ราคา”</li><li><code>neg_share_price</code> = สัดส่วนรีวิวติ (neg) ในกลุ่มนี้</li></ul>',
      starter: py`
import pandas as pd

reviews = pd.read_csv("reviews.csv")

price_reviews = ...
neg_share_price = ...
print(len(price_reviews), round(neg_share_price, 3))
`,
      solution: py`
import pandas as pd

reviews = pd.read_csv("reviews.csv")

price_reviews = reviews[reviews["review"].str.contains("ราคา")]
neg_share_price = (price_reviews["label"] == "neg").mean()
print(len(price_reviews), round(neg_share_price, 3))
`,
      tests: py`
import pandas as pd
r = pd.read_csv("reviews.csv")
p = r[r["review"].str.contains("ราคา")]
check("price_reviews มีครบทุกรีวิวที่มีคำว่า ราคา", lambda: sorted(price_reviews.index) == sorted(p.index), '.str.contains("ราคา")')
check("neg_share_price ถูกต้อง", lambda: approx(neg_share_price, (p["label"] == "neg").mean()))
`,
      hints: ['<code>reviews["review"].str.contains("ราคา")</code> ได้ True/False', 'สัดส่วน neg คือค่าเฉลี่ยของ <code>price_reviews["label"] == "neg"</code>'] },

    { title: 'แปลงข้อความเป็นตัวเลขด้วย TF-IDF', diff: 'กลาง',
      prompt: '<p>สร้าง <code>vec</code> = <code>TfidfVectorizer(analyzer="char", ngram_range=(2, 3))</code> แล้ว</p><ul><li><code>X_train_vec</code> = ผลของ fit_transform กับ X_train</li><li><code>X_test_vec</code> = ผลของ transform กับ X_test (ห้าม fit ซ้ำ)</li><li><code>n_features</code> = จำนวนชิ้นข้อความ (คอลัมน์)</li></ul>',
      starter: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer

vec = ...
X_train_vec = ...
X_test_vec = ...
n_features = ...
print(X_train_vec.shape, X_test_vec.shape, n_features)
`,
      solution: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer

vec = TfidfVectorizer(analyzer="char", ngram_range=(2, 3))
X_train_vec = vec.fit_transform(X_train)
X_test_vec = vec.transform(X_test)
n_features = X_train_vec.shape[1]
print(X_train_vec.shape, X_test_vec.shape, n_features)
`,
      tests: REV_REF + py`
v0 = TfidfVectorizer(analyzer="char", ngram_range=(2, 3)).fit(Xtr2)
check("X_train_vec มี 300 แถว", lambda: X_train_vec.shape[0] == 300)
check("n_features ถูกต้อง", lambda: int(n_features) == len(v0.get_feature_names_out()), "X_train_vec.shape[1]")
check("X_test_vec ใช้คำศัพท์ชุดเดียวกับชุดฝึก", lambda: X_test_vec.shape == (100, len(v0.get_feature_names_out())), "ใช้ vec.transform(X_test) ไม่ใช่ fit_transform")
`,
      hints: ['<code>fit_transform</code> กับชุดฝึก แล้ว <code>transform</code> กับชุดทดสอบ', 'จำนวนคอลัมน์คือ <code>X_train_vec.shape[1]</code>'] },

    { title: 'โมเดลแยกรีวิวชมกับติ', diff: 'ยาก',
      prompt: '<p>สร้าง <code>model</code> = Pipeline ของ <code>TfidfVectorizer(analyzer="char", ngram_range=(2, 3))</code> กับ <code>LogisticRegression(max_iter=1000)</code> fit กับชุดฝึก แล้วหา</p><ul><li><code>acc</code> = accuracy บนชุดทดสอบ</li><li><code>pred_new</code> = ผลทำนายของ <code>new_reviews</code> ทั้ง 3 ข้อความ</li></ul>',
      starter: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

new_reviews = ["กาแฟอร่อย ร้านสะอาด", "ราคาแพงเกินไป รอนานมาก", "มานั่งทำงาน บรรยากาศดี"]

model = ...
acc = ...
pred_new = ...
print(round(acc, 3), pred_new)
`,
      solution: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

new_reviews = ["กาแฟอร่อย ร้านสะอาด", "ราคาแพงเกินไป รอนานมาก", "มานั่งทำงาน บรรยากาศดี"]

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000))
model.fit(X_train, y_train)
acc = model.score(X_test, y_test)
pred_new = model.predict(new_reviews)
print(round(acc, 3), pred_new)
`,
      tests: REV_REF + py`
check("acc ถูกต้อง", lambda: approx(acc, mdl0.score(Xte2, yte2)), "model.score(X_test, y_test)")
check("pred_new ถูกต้อง", lambda: list(pred_new) == list(mdl0.predict(["กาแฟอร่อย ร้านสะอาด", "ราคาแพงเกินไป รอนานมาก", "มานั่งทำงาน บรรยากาศดี"])))
`,
      hints: ['<code>make_pipeline(TfidfVectorizer(...), LogisticRegression(max_iter=1000))</code>', 'Pipeline รับข้อความดิบได้เลย: <code>model.predict(new_reviews)</code>'] },
  ],
  exam: [
    { title: 'วัดผลกลุ่มรีวิวติ',
      prompt: '<p>ใช้ model ที่ fit แล้ว หา</p><ul><li><code>cm</code> = confusion matrix บนชุดทดสอบ โดยเรียงกลุ่มเป็น <code>["neg", "pos"]</code></li><li><code>f1_neg</code> = F1 ของกลุ่ม <code>"neg"</code></li></ul>',
      starter: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, f1_score
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(X_train, y_train)

cm = ...
f1_neg = ...
print(cm, round(f1_neg, 3))
`,
      solution: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, f1_score
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(X_train, y_train)

pred = model.predict(X_test)
cm = confusion_matrix(y_test, pred, labels=["neg", "pos"])
f1_neg = f1_score(y_test, pred, pos_label="neg")
print(cm, round(f1_neg, 3))
`,
      tests: REV_REF + py`
from sklearn.metrics import confusion_matrix, f1_score
pr = mdl0.predict(Xte2)
check("cm ถูกต้อง", lambda: np.array_equal(np.asarray(cm), confusion_matrix(yte2, pr, labels=["neg", "pos"])), 'confusion_matrix(y_test, pred, labels=["neg", "pos"])')
check("f1_neg ถูกต้อง", lambda: approx(f1_neg, f1_score(yte2, pr, pos_label="neg")), 'f1_score(..., pos_label="neg")')
` },
    { title: 'ชิ้นข้อความที่บ่งบอกคำชม',
      prompt: '<p>จาก model ที่ fit แล้ว หา <code>top_pos</code> = list ของชิ้นข้อความ 10 ชิ้นที่มีค่าสัมประสิทธิ์สูงสุด (ดึงไปทาง pos มากที่สุด)</p>',
      starter: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(X_train, y_train)

top_pos = ...
print(top_pos)
`,
      solution: REV_LOAD + py`
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

model = make_pipeline(TfidfVectorizer(analyzer="char", ngram_range=(2, 3)), LogisticRegression(max_iter=1000)).fit(X_train, y_train)

vec = model.named_steps["tfidfvectorizer"]
clf = model.named_steps["logisticregression"]
coef = pd.Series(clf.coef_[0], index=vec.get_feature_names_out())
top_pos = list(coef.nlargest(10).index)
print(top_pos)
`,
      tests: REV_REF + py`
c0 = pd.Series(mdl0.named_steps["logisticregression"].coef_[0], index=mdl0.named_steps["tfidfvectorizer"].get_feature_names_out())
check("top_pos มี 10 ชิ้น", lambda: len(top_pos) == 10)
check("เป็นชิ้นที่สัมประสิทธิ์สูงสุด 10 อันดับ", lambda: set(top_pos) == set(c0.nlargest(10).index), 'pd.Series(clf.coef_[0], index=vec.get_feature_names_out()).nlargest(10)')
` },
  ],
});

/* =====================================================================
   17 · Capstone
   ===================================================================== */
const CONDO_NOTE = '<p><code>condos.csv</code> คือราคาคอนโดมือสองในกรุงเทพฯ 500 ห้อง (ข้อมูลจำลอง) มีคอลัมน์ <code>district</code>, <code>size_sqm</code>, <code>floor</code>, <code>age_years</code> (บางห้องไม่มีข้อมูล), <code>bts_m</code> (ระยะถึงสถานีรถไฟฟ้า เมตร) และ <code>price_mb</code> (ราคา ล้านบาท)</p>';
const CONDO_SETUP = py`
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

condos = pd.read_csv("condos.csv")
num = ["size_sqm", "floor", "age_years", "bts_m"]
cat = ["district"]
X = condos[num + cat]
y = condos["price_mb"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)


def make_preprocess():
    return ColumnTransformer([
        ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), num),
        ("cat", OneHotEncoder(handle_unknown="ignore"), cat),
    ])
` + '\n';
const CONDO_REF = py`
import numpy as np
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestRegressor
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline, make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
c0 = pd.read_csv("condos.csv")
N0, C0 = ["size_sqm", "floor", "age_years", "bts_m"], ["district"]
Xtr0, Xte0, ytr0, yte0 = train_test_split(c0[N0 + C0], c0["price_mb"], test_size=0.2, random_state=42)
def pre0():
    return ColumnTransformer([("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), N0), ("cat", OneHotEncoder(handle_unknown="ignore"), C0)])
` + '\n';
levels.push({
  id: 'cap', tier: 'adv', title: 'โปรเจกต์สุดท้าย: ทำนายราคาคอนโด', libs: ['pandas', 'scikit-learn', 'Matplotlib'], packages: ['pandas', 'scikit-learn', 'matplotlib'],
  timeLimit: 60000,
  blurb: 'ทำโปรเจกต์ Machine Learning ครบวงจร สำรวจข้อมูล จัดการค่าว่างและข้อมูลหมวดหมู่ด้วย ColumnTransformer เปรียบเทียบโมเดล และนำโมเดลไปทำนายห้องใหม่',
  note: CONDO_NOTE,
  intro: [
    { title: 'สำรวจข้อมูลก่อนสร้างโมเดล',
      html: '<p>ดูขนาด ชนิดข้อมูล ค่าว่าง และการกระจายของแต่ละย่านก่อนเสมอ เพราะจะกำหนดว่าต้องเตรียมข้อมูลอย่างไร</p>',
      code: py`
import pandas as pd

condos = pd.read_csv("condos.csv")
print(condos.isna().sum())
print(condos["district"].value_counts())
condos.describe().round(1)
` },
    { title: 'ราคาต่อตารางเมตรของแต่ละย่าน',
      html: '<p>ราคาห้องขึ้นกับขนาดมาก การเทียบราคาต่อตารางเมตรช่วยให้เห็นว่าย่านไหนแพงจริง</p>',
      code: py`
import pandas as pd
import matplotlib.pyplot as plt

condos = pd.read_csv("condos.csv")
condos["price_per_sqm"] = condos["price_mb"] * 1_000_000 / condos["size_sqm"]
med = condos.groupby("district")["price_per_sqm"].median().sort_values()

fig, ax = plt.subplots(figsize=(7, 3.5))
ax.barh(med.index, med.values / 1000)
ax.set_xlabel("Median price (thousand THB per sqm)")
plt.show()
` },
    { title: 'เตรียมข้อมูลด้วย ColumnTransformer',
      html: '<p>คอลัมน์แต่ละแบบต้องเตรียมต่างกัน ตัวเลขเติมค่าว่างด้วยมัธยฐานแล้วปรับสเกล ส่วนชื่อย่านแปลงเป็นคอลัมน์ 0/1 ด้วย OneHotEncoder ColumnTransformer ทำทั้งหมดในขั้นเดียว</p>',
      code: CONDO_SETUP + py`
X_ready = make_preprocess().fit_transform(X)
print(X_ready.shape)
X_ready[:3].round(2)
` },
    { title: 'เปรียบเทียบโมเดลด้วย cross-validation',
      html: '<p>LinearRegression สมมติว่าผลของแต่ละปัจจัยบวกกันตรง ๆ ส่วน RandomForest จับความสัมพันธ์ที่ซับซ้อนกว่าได้ แต่ช้ากว่าและอธิบายยากกว่า วัดด้วย MAE หน่วยล้านบาท</p>',
      code: CONDO_SETUP + py`
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score

for name, reg in [("linear", LinearRegression()), ("forest", RandomForestRegressor(n_estimators=100, random_state=0))]:
    pipe = make_pipeline(make_preprocess(), reg)
    mae = -cross_val_score(pipe, X, y, cv=5, scoring="neg_mean_absolute_error").mean()
    print(f"{name}: MAE {mae:.3f} ล้านบาท")
` },
    { title: 'อ่านผลโมเดล',
      html: '<p>กราฟค่าจริงเทียบค่าทำนายช่วยให้เห็นว่าโมเดลคลาดช่วงไหน จุดที่อยู่ใกล้เส้นทแยงคือทายแม่น</p>',
      code: CONDO_SETUP + py`
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestRegressor

model = make_pipeline(make_preprocess(), RandomForestRegressor(n_estimators=100, random_state=0)).fit(X_train, y_train)
pred = model.predict(X_test)

fig, ax = plt.subplots(figsize=(4.5, 4.5))
ax.scatter(y_test, pred, s=14, alpha=0.7)
ax.plot([0, y.max()], [0, y.max()], color="tab:red", linewidth=1)
ax.set_xlabel("Actual price (MB)")
ax.set_ylabel("Predicted price (MB)")
plt.show()
` },
  ],
  exercises: [
    { title: 'สำรวจราคาต่อตารางเมตร', diff: 'ง่าย',
      prompt: '<p>หา</p><ul><li><code>n_missing_age</code> = จำนวนห้องที่ไม่มีข้อมูล age_years</li><li>สร้างคอลัมน์ <code>price_per_sqm</code> = ราคาเป็นบาท ÷ size_sqm (price_mb × 1,000,000 ÷ size_sqm)</li><li><code>by_district</code> = ค่ามัธยฐานของ price_per_sqm ของแต่ละย่าน เรียงจากมากไปน้อย</li></ul>',
      starter: py`
import pandas as pd

condos = pd.read_csv("condos.csv")

n_missing_age = ...
by_district = ...
print(n_missing_age)
by_district
`,
      solution: py`
import pandas as pd

condos = pd.read_csv("condos.csv")

n_missing_age = condos["age_years"].isna().sum()
condos["price_per_sqm"] = condos["price_mb"] * 1_000_000 / condos["size_sqm"]
by_district = condos.groupby("district")["price_per_sqm"].median().sort_values(ascending=False)
print(n_missing_age)
by_district
`,
      tests: py`
import numpy as np
import pandas as pd
c = pd.read_csv("condos.csv")
c["pps"] = c["price_mb"] * 1_000_000 / c["size_sqm"]
exp = c.groupby("district")["pps"].median().sort_values(ascending=False)
check("n_missing_age ถูกต้อง", lambda: int(n_missing_age) == int(c["age_years"].isna().sum()))
check("price_per_sqm ถูกต้อง", lambda: np.allclose(condos["price_per_sqm"].to_numpy(dtype=float), c["pps"].to_numpy()))
check("by_district เรียงย่านจากแพงไปถูก", lambda: list(by_district.index) == list(exp.index))
check("ค่ามัธยฐานถูกต้อง", lambda: np.allclose(np.asarray(by_district, dtype=float), exp.to_numpy()))
`,
      hints: ['ราคาบาทคือ <code>condos["price_mb"] * 1_000_000</code>', 'groupby district แล้ว <code>.median().sort_values(ascending=False)</code>'] },

    { title: 'เตรียมข้อมูลด้วย ColumnTransformer', diff: 'กลาง',
      prompt: '<p>สร้าง <code>preprocess</code> = ColumnTransformer ที่</p><ul><li>คอลัมน์ใน <code>num</code>: เติมค่าว่างด้วย SimpleImputer(strategy="median") แล้วปรับสเกลด้วย StandardScaler</li><li>คอลัมน์ใน <code>cat</code>: แปลงด้วย OneHotEncoder(handle_unknown="ignore")</li></ul><p>แล้ว <code>X_ready</code> = ผลของ fit_transform กับ X (ได้ 500 แถว 9 คอลัมน์ และไม่มีค่าว่าง)</p>',
      starter: py`
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

condos = pd.read_csv("condos.csv")
num = ["size_sqm", "floor", "age_years", "bts_m"]
cat = ["district"]
X = condos[num + cat]

preprocess = ...
X_ready = ...
print(X_ready.shape)
`,
      solution: py`
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

condos = pd.read_csv("condos.csv")
num = ["size_sqm", "floor", "age_years", "bts_m"]
cat = ["district"]
X = condos[num + cat]

preprocess = ColumnTransformer([
    ("num", make_pipeline(SimpleImputer(strategy="median"), StandardScaler()), num),
    ("cat", OneHotEncoder(handle_unknown="ignore"), cat),
])
X_ready = preprocess.fit_transform(X)
print(X_ready.shape)
`,
      tests: py`
import numpy as np
import scipy.sparse as sp
from sklearn.compose import ColumnTransformer
arr = lambda: X_ready.toarray() if sp.issparse(X_ready) else np.asarray(X_ready, dtype=float)
check("preprocess เป็น ColumnTransformer", lambda: isinstance(preprocess, ColumnTransformer))
check("X_ready มี 500 แถว 9 คอลัมน์", lambda: X_ready.shape == (500, 9), "ตัวเลข 4 คอลัมน์ + ย่าน 5 คอลัมน์จาก OneHotEncoder")
check("ไม่มีค่าว่างเหลือ", lambda: not np.isnan(arr()).any(), 'ใส่ SimpleImputer(strategy="median") ก่อน StandardScaler')
check("คอลัมน์ตัวเลขถูกปรับสเกลแล้ว", lambda: np.allclose(arr()[:, :4].mean(axis=0), 0, atol=1e-6))
`,
      hints: ['ColumnTransformer รับ list ของ <code>("ชื่อ", ตัวแปลง, รายชื่อคอลัมน์)</code>', 'ตัวแปลงของตัวเลขคือ <code>make_pipeline(SimpleImputer(strategy="median"), StandardScaler())</code>'] },

    { title: 'โมเดลพื้นฐาน: linear regression', diff: 'กลาง',
      prompt: '<p>สร้าง <code>model_lr</code> = Pipeline ของ <code>make_preprocess()</code> ตามด้วย LinearRegression แล้ว fit กับชุดฝึก และหา <code>mae_lr</code> = MAE บนชุดทดสอบ (ล้านบาท)</p>',
      starter: CONDO_SETUP + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

model_lr = ...
mae_lr = ...
print(round(mae_lr, 3), "ล้านบาท")
`,
      solution: CONDO_SETUP + py`
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

model_lr = make_pipeline(make_preprocess(), LinearRegression())
model_lr.fit(X_train, y_train)
mae_lr = mean_absolute_error(y_test, model_lr.predict(X_test))
print(round(mae_lr, 3), "ล้านบาท")
`,
      tests: CONDO_REF + py`
ref_lr = mean_absolute_error(yte0, make_pipeline(pre0(), LinearRegression()).fit(Xtr0, ytr0).predict(Xte0))
check("model_lr เป็น Pipeline ที่จบด้วย LinearRegression", lambda: isinstance(model_lr, Pipeline) and isinstance(model_lr.steps[-1][1], LinearRegression), "make_pipeline(make_preprocess(), LinearRegression())")
check("ชุดทดสอบยังเป็น 100 ห้อง", lambda: len(X_test) == 100)
check("mae_lr วัดจาก model_lr บนชุดทดสอบ", lambda: approx(mae_lr, mean_absolute_error(y_test, model_lr.predict(X_test)), 1e-6))
check("mae_lr อยู่ในเกณฑ์", lambda: mae_lr <= ref_lr * 1.05)
`,
      hints: ['<code>make_pipeline(make_preprocess(), LinearRegression())</code> แล้ว <code>.fit(X_train, y_train)</code>', 'MAE คือ <code>mean_absolute_error(y_test, model_lr.predict(X_test))</code>'] },

    { title: 'RandomForest ดีกว่าไหม', diff: 'ยาก',
      prompt: '<p>สร้าง <code>model_rf</code> = Pipeline ของ <code>make_preprocess()</code> กับ <code>RandomForestRegressor(n_estimators=100, random_state=0)</code> fit กับชุดฝึก แล้วหา</p><ul><li><code>mae_rf</code> = MAE บนชุดทดสอบ</li><li><code>best</code> = <code>"rf"</code> ถ้า mae_rf น้อยกว่า mae_lr ไม่เช่นนั้น <code>"lr"</code></li></ul>',
      starter: CONDO_SETUP + py`
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

model_lr = make_pipeline(make_preprocess(), LinearRegression()).fit(X_train, y_train)
mae_lr = mean_absolute_error(y_test, model_lr.predict(X_test))

model_rf = ...
mae_rf = ...
best = ...
print(round(mae_lr, 3), round(mae_rf, 3), best)
`,
      solution: CONDO_SETUP + py`
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error

model_lr = make_pipeline(make_preprocess(), LinearRegression()).fit(X_train, y_train)
mae_lr = mean_absolute_error(y_test, model_lr.predict(X_test))

model_rf = make_pipeline(make_preprocess(), RandomForestRegressor(n_estimators=100, random_state=0))
model_rf.fit(X_train, y_train)
mae_rf = mean_absolute_error(y_test, model_rf.predict(X_test))
best = "rf" if mae_rf < mae_lr else "lr"
print(round(mae_lr, 3), round(mae_rf, 3), best)
`,
      tests: CONDO_REF + py`
ref_rf = mean_absolute_error(yte0, make_pipeline(pre0(), RandomForestRegressor(n_estimators=100, random_state=0)).fit(Xtr0, ytr0).predict(Xte0))
check("model_rf เป็น Pipeline ที่จบด้วย RandomForestRegressor", lambda: isinstance(model_rf, Pipeline) and isinstance(model_rf.steps[-1][1], RandomForestRegressor))
check("mae_rf วัดจาก model_rf บนชุดทดสอบ", lambda: approx(mae_rf, mean_absolute_error(y_test, model_rf.predict(X_test)), 1e-6))
check("mae_rf อยู่ในเกณฑ์", lambda: mae_rf <= ref_rf * 1.05, "ใช้ n_estimators=100 และ random_state=0")
check("best ตรงกับผลการเปรียบเทียบ", lambda: best == ("rf" if mae_rf < mae_lr else "lr"))
`,
      hints: ['สร้างแบบเดียวกับ model_lr แต่เปลี่ยนโมเดลเป็น <code>RandomForestRegressor(n_estimators=100, random_state=0)</code>', 'เทียบ MAE ที่น้อยกว่าคือโมเดลที่ดีกว่า'] },
  ],
  exam: [
    { title: 'เปรียบเทียบด้วย cross-validation',
      prompt: '<p>ใช้ cross-validation 5 ส่วนกับข้อมูลทั้งหมด (X, y) และ <code>scoring="neg_mean_absolute_error"</code> หา</p><ul><li><code>cv_lr</code> = MAE เฉลี่ยของ Pipeline make_preprocess() + LinearRegression (เป็นค่าบวก)</li><li><code>cv_rf</code> = MAE เฉลี่ยของ Pipeline make_preprocess() + RandomForestRegressor(n_estimators=100, random_state=0)</li><li><code>winner</code> = <code>"rf"</code> หรือ <code>"lr"</code> ตามที่ MAE น้อยกว่า</li></ul>',
      starter: CONDO_SETUP + py`
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score

cv_lr = ...
cv_rf = ...
winner = ...
print(round(cv_lr, 3), round(cv_rf, 3), winner)
`,
      solution: CONDO_SETUP + py`
from sklearn.ensemble import RandomForestRegressor
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import cross_val_score


def cv_mae(model):
    pipe = make_pipeline(make_preprocess(), model)
    return -cross_val_score(pipe, X, y, cv=5, scoring="neg_mean_absolute_error").mean()


cv_lr = cv_mae(LinearRegression())
cv_rf = cv_mae(RandomForestRegressor(n_estimators=100, random_state=0))
winner = "rf" if cv_rf < cv_lr else "lr"
print(round(cv_lr, 3), round(cv_rf, 3), winner)
`,
      tests: CONDO_REF + py`
from sklearn.model_selection import cross_val_score
X0, y0 = c0[N0 + C0], c0["price_mb"]
ref_lr = -cross_val_score(make_pipeline(pre0(), LinearRegression()), X0, y0, cv=5, scoring="neg_mean_absolute_error").mean()
ref_rf = -cross_val_score(make_pipeline(pre0(), RandomForestRegressor(n_estimators=100, random_state=0)), X0, y0, cv=5, scoring="neg_mean_absolute_error").mean()
check("cv_lr ถูกต้องและเป็นค่าบวก", lambda: approx(cv_lr, ref_lr, 1e-6), "cross_val_score คืนค่าติดลบ ให้ใส่เครื่องหมายลบกลับ")
check("cv_rf ถูกต้อง", lambda: approx(cv_rf, ref_rf, 1e-6))
check("winner ถูกต้อง", lambda: winner == ("rf" if ref_rf < ref_lr else "lr"))
` },
    { title: 'ทำนายห้องใหม่และสรุปด้วยกราฟ',
      prompt: '<p>ใช้ <code>model</code> ที่ fit ไว้แล้ว</p><ul><li><code>predictions</code> = ราคาที่ทำนายของห้องใน <code>new_rooms</code> (3 ค่า ห้องที่สองไม่มีข้อมูลอายุ)</li><li>วาด scatter ของราคาจริง (y_test) เทียบราคาที่ทำนายของชุดทดสอบ พร้อมเส้นทแยง ชื่อแกนทั้งสอง และชื่อกราฟ</li></ul>',
      starter: CONDO_SETUP + py`
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestRegressor

model = make_pipeline(make_preprocess(), RandomForestRegressor(n_estimators=100, random_state=0)).fit(X_train, y_train)

new_rooms = pd.DataFrame({
    "size_sqm": [35, 62, 48],
    "floor": [12, 28, 5],
    "age_years": [5, None, 15],
    "bts_m": [300, 150, 1200],
    "district": ["Ari", "Sukhumvit", "Bang Na"],
})

predictions = ...
print(predictions.round(2))

plt.show()
`,
      solution: CONDO_SETUP + py`
import matplotlib.pyplot as plt
from sklearn.ensemble import RandomForestRegressor

model = make_pipeline(make_preprocess(), RandomForestRegressor(n_estimators=100, random_state=0)).fit(X_train, y_train)

new_rooms = pd.DataFrame({
    "size_sqm": [35, 62, 48],
    "floor": [12, 28, 5],
    "age_years": [5, None, 15],
    "bts_m": [300, 150, 1200],
    "district": ["Ari", "Sukhumvit", "Bang Na"],
})

predictions = model.predict(new_rooms)
print(predictions.round(2))

pred_test = model.predict(X_test)
fig, ax = plt.subplots(figsize=(4.5, 4.5))
ax.scatter(y_test, pred_test, s=14, alpha=0.7)
ax.plot([0, y.max()], [0, y.max()], color="tab:red", linewidth=1)
ax.set_xlabel("Actual price (MB)")
ax.set_ylabel("Predicted price (MB)")
ax.set_title("Random forest on the test set")
plt.show()
`,
      tests: CONDO_REF + py`
check("predictions มี 3 ค่า", lambda: np.shape(predictions) == (3,), "model.predict(new_rooms)")
check("predictions มาจาก model", lambda: np.allclose(predictions, model.predict(new_rooms)))
axs = all_axes()
ax1 = next((ax for ax in axs for c in ax.collections if len(c.get_offsets()) == len(X_test)), None)
check("มี scatter ของชุดทดสอบทุกห้อง", lambda: ax1 is not None, "ax.scatter(y_test, model.predict(X_test))")
check("จุดแกน x คือราคาจริง", lambda: any(np.allclose(np.sort(np.asarray(c.get_offsets())[:, 0]), np.sort(np.asarray(y_test, dtype=float))) for c in ax1.collections))
check("มีเส้นทแยง", lambda: len(ax1.get_lines()) >= 1, "ax.plot([0, y.max()], [0, y.max()])")
check("มีชื่อแกนทั้งสองและชื่อกราฟ", lambda: bool(ax1.get_xlabel() and ax1.get_ylabel() and ax1.get_title()))
` },
  ],
});

window.COURSE = {
  levels,
  tiers: [
    { id: 'basic', title: 'ช่วงพื้นฐาน', blurb: 'Python, NumPy, pandas และ Matplotlib ที่ต้องใช้ทุกวัน' },
    { id: 'mid', title: 'ช่วงกลาง', blurb: 'เทคนิคที่ใช้กับข้อมูลจริง: broadcasting, รวมและปรับรูปตาราง, อนุกรมเวลา, SQL, กราฟสำหรับรายงาน และโปรเจกต์ EDA' },
    { id: 'adv', title: 'ช่วงขั้นสูง', blurb: 'สถิติ, Machine Learning, การวัดผลและปรับจูนโมเดล, การจัดกลุ่ม, ข้อมูลข้อความ และโปรเจกต์ทำนายผลครบวงจร' },
  ],
  preludes: [
    { when: 'sqlite3|read_sql|shop\\.db', code: py`
def _build_shop_db():
    import csv, os, sqlite3
    if os.path.exists("shop.db"):
        os.remove("shop.db")
    con = sqlite3.connect("shop.db")
    schema = {
        "customers": "customer_id INTEGER PRIMARY KEY, name TEXT, city TEXT, signup_date TEXT, segment TEXT",
        "products": "product_id INTEGER PRIMARY KEY, name TEXT, category TEXT, price REAL",
        "orders": "order_id INTEGER PRIMARY KEY, customer_id INTEGER, order_date TEXT, channel TEXT",
        "order_items": "order_id INTEGER, product_id INTEGER, qty INTEGER",
    }
    for table, cols in schema.items():
        con.execute(f"CREATE TABLE {table} ({cols})")
        with open(f"{table}.csv", newline="", encoding="utf-8") as f:
            rows = list(csv.reader(f))[1:]
        con.executemany(f"INSERT INTO {table} VALUES ({','.join('?' * len(rows[0]))})", rows)
    con.commit()
    con.close()


_build_shop_db()
del _build_shop_db
` },
  ],
  files: [
    { name: 'coffee_sales.csv', desc: 'ยอดขายร้านกาแฟ 3 สาขา 4 เมนู 3 วัน (36 แถว): date, branch, menu, qty, price' },
    { name: 'menu.csv', desc: 'ต้นทุนของแต่ละเมนู: menu, category, cost' },
    { name: 'branches.csv', desc: 'ข้อมูลสาขา: branch, district, seats, opened' },
    { name: 'pm25_bkk.csv', desc: 'PM2.5 รายวัน 3 สถานี ม.ค.–มี.ค. 2025 (270 แถว): date, station, pm25' },
    { name: 'daily_sales.csv', desc: 'ยอดขายรายวันทั้งปี 2024 (366 แถว): date, sales, customers, temp_c, rain_mm, promo' },
    { name: 'students.csv', desc: 'นักเรียน 400 คน: study_hours, attendance, sleep_hours, part_time, prev_score, final_score, passed' },
    { name: 'condos.csv', desc: 'คอนโดมือสอง 500 ห้อง: district, size_sqm, floor, age_years, bts_m, price_mb' },
    { name: 'shop.db', desc: 'ฐานข้อมูล SQLite 4 ตาราง: customers, products, orders, order_items (มีเป็น CSV แยกตารางด้วย)' },
    { name: 'churn.csv', desc: 'สมาชิก 1,500 คนกับการเลิกเป็นสมาชิก: tenure_months, monthly_spend, visits_30d, app_user, complaints, discount_used, churn' },
    { name: 'members.csv', desc: 'สมาชิก 300 คนสำหรับจัดกลุ่ม: age, income_k, visits_month, avg_spend, online_share' },
    { name: 'reviews.csv', desc: 'รีวิวร้านกาแฟภาษาไทย 400 ข้อความ: review, rating, label' },
  ],
  playground: [
    { title: 'สำรวจยอดขายร้านกาแฟ', code: py`
import pandas as pd

df = pd.read_csv("coffee_sales.csv")
df["sales"] = df["qty"] * df["price"]
print(df.groupby("branch")["sales"].sum())
df.head(10)
` },
    { title: 'กราฟค่าฝุ่นรายวัน', code: py`
import pandas as pd
import matplotlib.pyplot as plt

pm = pd.read_csv("pm25_bkk.csv", parse_dates=["date"])
fig, ax = plt.subplots(figsize=(9, 3.5))
for station, part in pm.groupby("station"):
    ax.plot(part["date"], part["pm25"], label=station, linewidth=1)
ax.axhline(50, color="tab:red", linestyle="--", linewidth=1)
ax.set_ylabel("PM2.5")
ax.legend()
plt.show()
` },
    { title: 'จำลองการทอยลูกเต๋า', code: py`
import numpy as np

rng = np.random.default_rng(42)
rolls = rng.integers(1, 7, size=10_000)
values, counts = np.unique(rolls, return_counts=True)
for v, c in zip(values, counts):
    print(v, "#" * (c // 100))
` },
  ],
};
})();
