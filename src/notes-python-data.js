export const PYTHON_LEVELS = [
  "All",
  "Level 1: Absolute Basics",
  "Level 2: Core Logic",
  "Level 3: Intermediate & DSA",
  "Level 4: Advanced Python",
];

export const PYTHON_MODULES = [
  {
    id: "py-intro",
    num: "01",
    category: "Level 1: Absolute Basics",
    readTime: "4 min",
    title: "What is Python & Your Very First Program",
    summary: "Never written code before? Start right here. Learn what a program is, how Python reads your instructions top-to-bottom, and run your first script.",
    analogy: "Think of a Python program like a recipe written in plain English for a super-fast kitchen helper. Python reads your recipe line by line from top to bottom and follows every step literally.",
    points: [
      "print(...) displays text or numbers on the screen. Put text inside quotes (\"like this\" or 'like this').",
      "Lines starting with # are comments — notes for humans that Python completely ignores.",
      "Python uses indentation (4 spaces at the start of a line) to group blocks of code instead of noisy curly braces {}.",
    ],
    codeTitle: "01_first_program.py",
    code: String.raw`# My very first Python program!
print("Namaste, Garuda Club!")
print("2 + 3 equals:", 2 + 3)

# Indentation groups lines inside a block:
if True:
    print("This line is indented by 4 spaces, so it belongs inside 'if'.")`,
    output: `Namaste, Garuda Club!
2 + 3 equals: 5
This line is indented by 4 spaces, so it belongs inside 'if'.`,
    lineByLine: [
      "Line 1 starts with # so Python skips it — it's just a note for you.",
      "Line 2 prints exact text inside quotes to your terminal.",
      "Line 3 prints text AND calculates 2 + 3 automatically, separating items with a space.",
    ],
    mistake: "Mixing random spaces before lines causes an IndentationError. Keep top-level lines flush against the left margin, and indent 4 spaces only after a colon (:).",
    practice: {
      prompt: "Write a 2-line program that prints your name on line 1 and the result of 12 * 5 on line 2.",
      solution: `print("Aarav Sharma")
print("12 * 5 =", 12 * 5)`,
    },
  },
  {
    id: "py-variables",
    num: "02",
    category: "Level 1: Absolute Basics",
    readTime: "5 min",
    title: "Variables & Data Types (Labeled Boxes for Data)",
    summary: "Store numbers, decimal values, text, and True/False flags in memory without worrying about manual type declarations.",
    analogy: "Imagine labeled tiffin boxes on a shelf: the sticker on the outside is the variable name (like score), and the food inside is the value (like 95). You can swap the contents anytime!",
    points: [
<<<<<<< HEAD
      "int = whole numbers (10, -4, 0) | float = decimals (3.14, 98.6) | str = text (\"Garuda\") | bool = True or False | None = empty/nothing.",
=======
      "int = whole numbers (10, -4, 0) | float = decimals (3.14, 98.6) | str = text (\"Kanpur\") | bool = True or False | None = empty/nothing.",
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
      "Variable names can use letters, digits, and underscores (student_age), must NOT start with a digit, and are case-sensitive (age != Age).",
      "Use type(x) anytime you want Python to tell you what kind of value is stored inside x.",
    ],
    codeTitle: "02_variables_types.py",
    code: String.raw`student_name = "Riya"     # str (string / text)
semester = 1              # int (whole number)
cgpa = 8.75               # float (decimal number)
is_member = True          # bool (True or False — capital T and F!)
project_link = None       # NoneType (no value yet)

print(student_name, "is in semester", semester)
print("Types:", type(semester), type(cgpa), type(is_member))`,
    output: `Riya is in semester 1
Types: <class 'int'> <class 'float'> <class 'bool'>`,
    lineByLine: [
      "= is the assignment operator: it puts the value on the right into the variable name on the left.",
      "True, False, and None ALWAYS start with a capital letter in Python.",
    ],
    mistake: "Writing true instead of True (lowercase) gives NameError: name 'true' is not defined. Always capitalize True, False, and None!",
    practice: {
<<<<<<< HEAD
      prompt: "Create variables club = 'Garuda' and year = 2026, then print both along with their types.",
      solution: `club = "Garuda"
year = 2026
print(club, type(club))
print(year, type(year))`,
=======
      prompt: "Create variables city = 'Kanpur' and pin = 208001, then print both along with their types.",
      solution: `city = "Kanpur"
pin = 208001
print(city, type(city))
print(pin, type(pin))`,
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    },
  },
  {
    id: "py-input-casting",
    num: "03",
    category: "Level 1: Absolute Basics",
    readTime: "4 min",
    title: "User Input, Type Casting & f-Strings",
    summary: "Ask the user for input from the keyboard, convert text into numbers safely, and format clean output sentences with f-strings.",
    analogy: "input() is like a paper form — even if someone writes the digits '20', Python receives it as text characters \"20\". Wrapping it with int(\"20\") turns that text into an actual number you can add or multiply.",
    points: [
      "input('Prompt: ') pauses the program, waits for the user to type something and press Enter, and ALWAYS returns a str.",
      "Use int(x), float(x), and str(x) to convert (cast) between types.",
      "Prefix a string with f — like f\"Hello {name}, next year you turn {age + 1}\" — to plug variables directly inside {curly braces}!",
    ],
    codeTitle: "03_input_and_fstrings.py",
    code: String.raw`# Suppose the user typed "19" for age and "87.456" for marks:
raw_age = "19"            # in an interactive script: input("Enter age: ")
raw_marks = "87.456"

age = int(raw_age)        # "19" -> 19 (int)
marks = float(raw_marks)  # "87.456" -> 87.456 (float)

print(f"In 5 years you will be {age + 5} years old.")
print(f"Rounded percentage: {marks:.2f}%")`,
    output: `In 5 years you will be 24 years old.
Rounded percentage: 87.46%`,
    lineByLine: [
      "int(raw_age) converts text '19' into integer 19 so age + 5 equals 24 (not '195'!).",
      "{marks:.2f} inside an f-string formats a float neatly to 2 decimal places.",
    ],
    mistake: "Doing a = input() and b = input() then a + b joins strings ('5' + '3' -> '53')! Always write int(input()) when reading whole numbers.",
    practice: {
      prompt: "Convert price_str = '250' and qty_str = '3' to integers and print total bill using an f-string.",
      solution: `price = int("250")
qty = int("3")
print(f"Total bill: Rs. {price * qty}")`,
    },
  },
  {
    id: "py-operators",
    num: "04",
    category: "Level 1: Absolute Basics",
    readTime: "4 min",
    title: "Operators: Math, Comparisons & Logic",
    summary: "Master Python's 3 division tools (/, //, %), power (**), value comparisons, and combining conditions with and, or, not.",
    analogy: "Sharing 17 samosas among 5 friends: 17 // 5 gives 3 whole samosas per friend (floor division), and 17 % 5 gives the 2 leftover samosas (remainder / modulo)!",
    points: [
      "Arithmetic: + (add), - (subtract), * (multiply), / (decimal division: 7/2 -> 3.5), // (whole division: 7//2 -> 3), % (remainder: 7%2 -> 1), ** (power: 2**5 -> 32).",
      "Comparison: == (equal to), != (not equal), <, <=, >, >=. Python even lets you chain them: 18 <= age <= 25!",
      "Logical: and (both True), or (at least one True), not (flips True <-> False), in (checks membership).",
    ],
    codeTitle: "04_operators.py",
    code: String.raw`samosas = 17
friends = 5

print("Exact division / :", samosas / friends)
print("Whole each //    :", samosas // friends)
print("Leftover %       :", samosas % friends)
print("2 to power 10 ** :", 2 ** 10)

n = 24
print("Is 24 even?", n % 2 == 0)
print("Between 10 and 30?", 10 <= n <= 30)`,
    output: `Exact division / : 3.4
Whole each //    : 3
Leftover %       : 2
2 to power 10 ** : 1024
Is 24 even? True
Between 10 and 30? True`,
    lineByLine: [
      "n % 2 == 0 is the universal programming test for an even number (remainder when divided by 2 is zero).",
      "== checks if two values are equal; single = assigns a variable.",
    ],
    mistake: "Using ^ for exponentiation! In Python (and C), ^ is bitwise XOR (2 ^ 3 is 1, NOT 8). Always use ** for powers (2 ** 3 == 8).",
    practice: {
      prompt: "Given total_seconds = 135, compute minutes and remaining seconds using // and %.",
      solution: `total_seconds = 135
mins = total_seconds // 60
secs = total_seconds % 60
print(f"{mins} min {secs} sec")  # 2 min 15 sec`,
    },
  },
  {
    id: "py-conditionals",
    num: "05",
    category: "Level 2: Core Logic",
    readTime: "5 min",
    title: "Decision Making (if, elif, else & match-case)",
    summary: "Teach your program to make smart choices based on conditions, understand truthy/falsy values, and route commands cleanly.",
    analogy: "if / elif / else works just like a railway track switch: Python checks conditions from top to bottom, takes the FIRST branch that evaluates to True, and skips the rest.",
    points: [
      "Use if for the first check, elif ('else if') for extra checks, and else as the catch-all fallback.",
      "Empty values (0, '', [], {}, None, False) count as False in conditions; non-empty values count as True.",
      "One-line ternary shortcut: status = 'Pass' if marks >= 40 else 'Retry'.",
    ],
    codeTitle: "05_conditionals.py",
    code: String.raw`score = 82

if score >= 90:
    grade = "A+ (Outstanding)"
elif score >= 75:
    grade = "A (Distinction)"
elif score >= 60:
    grade = "B (First Division)"
else:
    grade = "Keep Practicing"

# Python 3.10+ match-case for clean menu/command routing:
role = "maintainer"
match role:
    case "maintainer" | "lead":
        access = "Can merge PRs"
    case "member":
        access = "Can open PRs"
    case _:
        access = "Read-only guest"

print(f"Score {score} -> {grade} | {access}")`,
    output: `Score 82 -> A (Distinction) | Can merge PRs`,
    lineByLine: [
      "score = 82 fails >= 90, succeeds at >= 75, sets grade, and skips >= 60 and else.",
      "case _: in match-case acts like the default fallback when nothing above matched.",
    ],
    mistake: "Writing if role == 'admin' or 'lead': — because 'lead' is a non-empty string, it is ALWAYS truthy! Write if role == 'admin' or role == 'lead': (or better: if role in ('admin', 'lead'):).",
    practice: {
      prompt: "Write an if/elif/else check that prints 'Positive', 'Negative', or 'Zero' for a number num.",
      solution: `num = -7
if num > 0:
    print("Positive")
elif num < 0:
    print("Negative")
else:
    print("Zero")`,
    },
  },
  {
    id: "py-loops",
    num: "06",
    category: "Level 2: Core Logic",
    readTime: "5 min",
    title: "Loops — Repeating Tasks (for, while, break & enumerate)",
    summary: "Automate repetitive tasks over ranges and lists without copy-pasting code.",
    analogy: "A for loop is like taking attendance down a class roll list one student at a time; a while loop is like stirring chai 'while it hasn't boiled yet'.",
    points: [
      "range(5) generates 0, 1, 2, 3, 4 (stops BEFORE 5!). range(1, 6) generates 1, 2, 3, 4, 5.",
      "break exits the loop immediately; continue skips the rest of the current turn and jumps to the next turn.",
      "enumerate(items, start=1) gives you BOTH the serial number and the item cleanly.",
    ],
    codeTitle: "06_loops.py",
    code: String.raw`# 1. Sum of numbers from 1 to 5 using for + range
total = 0
for n in range(1, 6):
    total += n
print("Sum 1..5 =", total)

# 2. Looping over a list with serial numbers
wings = ["Open Source", "Hackathons", "Systems Lab"]
for idx, wing in enumerate(wings, start=1):
    print(f"  {idx}. {wing}")

# 3. while loop countdown
count = 3
while count > 0:
    print(f"T-minus {count}...")
    count -= 1`,
    output: `Sum 1..5 = 15
  1. Open Source
  2. Hackathons
  3. Systems Lab
T-minus 3...
T-minus 2...
T-minus 1...`,
    lineByLine: [
      "total += n is shorthand for total = total + n.",
      "In a while loop, always update the loop variable (count -= 1) so it eventually stops!",
    ],
    mistake: "Forgetting to update count inside a while loop creates an infinite loop that freezes your terminal (press Ctrl + C to stop an infinite loop).",
    practice: {
      prompt: "Print the multiplication table of 7 from 7 x 1 up to 7 x 5 using a for loop.",
      solution: `for i in range(1, 6):
    print(f"7 x {i} = {7 * i}")`,
    },
  },
  {
    id: "py-strings",
    num: "07",
    category: "Level 2: Core Logic",
    readTime: "5 min",
    title: "Strings, Indexing & Slicing Mastery",
    summary: "Extract substrings, reverse text in one expression, clean messy input, and split/join words effortlessly.",
    analogy: "Picture a string like coaches of a train numbered 0, 1, 2... from the engine, AND -1, -2, -3... counting backward from the guard coach at the tail!",
    points: [
      "s[0] is the first character; s[-1] is the last character.",
      "Slice syntax s[start : stop : step] grabs characters from start up to (not including) stop. s[::-1] reverses any string!",
      "Strings are immutable (cannot be changed in place) — methods like .lower(), .strip(), .replace() return a new string.",
    ],
    codeTitle: "07_strings_slicing.py",
    code: String.raw`word = "GARUDA"
#       012345   (positive index)
#      -6-5-4-3-2-1 (negative index)

print("First:", word[0], "| Last:", word[-1])
print("Slice [0:3]:", word[0:3], "| Reversed:", word[::-1])

raw_line = "   python, c, git, linux   "
items = [x.strip().upper() for x in raw_line.strip().split(",")]
joined = " -> ".join(items)
print("Parsed:", joined)`,
    output: `First: G | Last: A
Slice [0:3]: GAR | Reversed: ADURAG
Parsed: PYTHON -> C -> GIT -> LINUX`,
    lineByLine: [
      "raw_line.strip() trims leading/trailing spaces; .split(',') breaks text into a list at every comma.",
      "' -> '.join(items) glues a list of strings together with ' -> ' in between.",
    ],
    mistake: "Trying word[0] = 'b' raises TypeError: 'str' object does not support item assignment. Build a new string instead: 'b' + word[1:].",
    practice: {
      prompt: "Check whether s = 'madam' is a palindrome (reads the same forward and backward) in 1 line.",
      solution: `s = "madam"
print("Palindrome?", s == s[::-1])  # True`,
    },
  },
  {
    id: "py-lists-tuples",
    num: "08",
    category: "Level 3: Intermediate & DSA",
    readTime: "6 min",
    title: "Lists & Tuples (Ordered Collections)",
    summary: "Manage dynamic growable arrays with list, lock fixed records with tuple, sort custom data, and unpack values cleanly.",
    analogy: "A list [1, 2, 3] is a whiteboard list where you can add, erase, or reorder items anytime. A tuple (26.44, 80.33) is laminated ID-card data — readable and fast, but locked against edits.",
    points: [
      "List essentials: .append(x) adds at end (O(1)), .pop() removes last item (O(1)), .sort() sorts in-place, len(arr) gives length.",
      "Copying a list: b = a[:] or b = a.copy() makes a real copy; b = a just points both names at the SAME list!",
      "Tuple unpacking lets you swap two variables in one breath: a, b = b, a.",
    ],
    codeTitle: "08_lists_tuples.py",
    code: String.raw`scores = [78, 92, 65, 88]
scores.append(95)          # add 95 at the end
scores.sort(reverse=True)  # sort highest -> lowest

top, second, *rest = scores   # sequence unpacking!
print(f"Top: {top}, Second: {second}, Others: {rest}")

# Tuple (immutable record)
<<<<<<< HEAD
rgb_crimson = (236, 55, 80)
r, g, b = rgb_crimson
print(f"Garuda Crimson RGB -> r={r}, g={g}, b={b}")`,
    output: `Top: 95, Second: 92, Others: [88, 78, 65]
Garuda Crimson RGB -> r=236, g=55, b=80`,
    lineByLine: [
      "top, second, *rest = scores puts the first two items in top & second and packs all remaining items into rest.",
      "rgb_crimson uses parentheses () so its values cannot be accidentally overwritten.",
=======
kanpur_coords = (26.4499, 80.3319)
lat, lng = kanpur_coords
print(f"MIPS Kanpur area -> lat={lat}, lng={lng}")`,
    output: `Top: 95, Second: 92, Others: [88, 78, 65]
MIPS Kanpur area -> lat=26.4499, lng=80.3319`,
    lineByLine: [
      "top, second, *rest = scores puts the first two items in top & second and packs all remaining items into rest.",
      "kanpur_coords uses parentheses () so its coordinates cannot be accidentally overwritten.",
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    ],
    mistake: "Writing sorted_list = scores.sort() sets sorted_list to None because .sort() modifies the list in place! Use sorted(scores) when you want a new returned list.",
    practice: {
      prompt: "Given nums = [4, 9, 1, 7], append 12 and print the minimum, maximum, and sum using built-in min(), max(), sum().",
      solution: `nums = [4, 9, 1, 7]
nums.append(12)
print(min(nums), max(nums), sum(nums))  # 1 12 33`,
    },
  },
  {
    id: "py-dicts-sets",
    num: "09",
    category: "Level 3: Intermediate & DSA",
    readTime: "6 min",
    title: "Dictionaries & Sets (Instant O(1) Hash Lookup)",
    summary: "Store key-value pairs like mini JSON databases with dict, and eliminate duplicates or intersect groups instantly with set.",
    analogy: "Searching a list is like checking every room in a hostel one by one (O(n)). A dictionary is the warden's register indexed by Roll Number — jump straight to the exact student in 1 step (O(1))!",
    points: [
      "dict stores {key: value} pairs. Keys must be immutable (str, int, tuple); values can be anything.",
      "d.get(key, default) safely returns default instead of crashing with KeyError when a key doesn't exist.",
      "set stores unique items only ({1, 2, 2, 3} becomes {1, 2, 3}) and supports & (intersection), | (union), and - (difference).",
    ],
    codeTitle: "09_dicts_and_sets.py",
    code: String.raw`student = {
    "name": "Tanmay",
    "branch": "CSE",
    "skills": ["Python", "Git"],
}
student["year"] = 2  # add or update key

# Count word frequency safely with .get()
words = ["code", "ship", "code", "learn", "code", "ship"]
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1

# Remove duplicates & find common attendees with sets
day1 = {"Aarav", "Riya", "Kabir"}
day2 = {"Riya", "Kabir", "Meera"}

print("Freq:", freq)
print("Attended both days:", sorted(day1 & day2))`,
    output: `Freq: {'code': 3, 'ship': 2, 'learn': 1}
Attended both days: ['Kabir', 'Riya']`,
    lineByLine: [
      "freq.get(w, 0) returns the existing count for w, or 0 the first time w is seen.",
      "day1 & day2 computes set intersection in O(min(len(day1), len(day2))) time.",
    ],
    mistake: "Writing empty_set = {} creates an empty DICTIONARY, not an empty set! Always write empty_set = set() for an empty set.",
    practice: {
      prompt: "Remove all duplicates from arr = [3, 1, 3, 5, 1, 2] and return a sorted list of unique numbers.",
      solution: `arr = [3, 1, 3, 5, 1, 2]
unique_sorted = sorted(set(arr))
print(unique_sorted)  # [1, 2, 3, 5]`,
    },
  },
  {
    id: "py-functions",
    num: "10",
    category: "Level 3: Intermediate & DSA",
    readTime: "6 min",
    title: "Functions, *args, **kwargs & Recursion",
    summary: "Package logic into clean reusable functions, return multiple values, handle flexible arguments, and understand recursive calls.",
    analogy: "A function is a juicer machine: you feed fruits in through parameters (inputs), it runs its internal blades, and hands back juice via return (output) — instead of rebuilding the machine every morning!",
    points: [
      "print() only shows text on screen; return hands the actual value back to the caller so you can store or reuse it.",
      "Default parameters (def greet(name='Builder'):) make arguments optional. *args collects extra positional args into a tuple; **kwargs collects keyword args into a dict.",
      "Recursion is when a function solves a smaller version of the same problem and stops at a clear base case.",
    ],
    codeTitle: "10_functions_recursion.py",
    code: String.raw`def analyze_scores(*scores: int) -> tuple[int, float]:
    """Return (highest_score, average_score) for any number of inputs."""
    highest = max(scores)
    avg = sum(scores) / len(scores)
    return highest, avg

def factorial(n: int) -> int:
    if n <= 1:          # Base case — stops recursion!
        return 1
    return n * factorial(n - 1)

best, mean = analyze_scores(80, 92, 86, 94)
print(f"Best: {best}, Average: {mean:.1f}")
print("5! =", factorial(5))`,
    output: `Best: 94, Average: 88.0
5! = 120`,
    lineByLine: [
      "*scores packs all passed numbers (80, 92, 86, 94) into a tuple.",
      "factorial(5) computes 5 * 4 * 3 * 2 * 1 and stops cleanly at n <= 1.",
    ],
    mistake: "Using a mutable default like def add_item(x, items=[]): shares the SAME list across every future call! Always default to items=None and set items = [] inside.",
    practice: {
      prompt: "Write a function is_prime(n) that returns True if n >= 2 has no divisors up to int(n ** 0.5).",
      solution: `def is_prime(n: int) -> bool:
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True

print(is_prime(29), is_prime(15))  # True False`,
    },
  },
  {
    id: "py-comprehensions-decorators",
    num: "11",
    category: "Level 4: Advanced Python",
    readTime: "6 min",
    title: "Comprehensions, Generators (yield) & Decorators",
    summary: "Write idiomatic Pythonic transformations, stream millions of rows with zero RAM bloat using yield, and wrap functions with @decorators.",
    analogy: "A list comprehension cooks all 1,000 rotis upfront and stacks them on a table (uses RAM). A generator (yield) makes 1 hot roti on demand each time someone asks for next()!",
    points: [
      "List comprehension: [expr for x in iterable if cond] — concise, readable, and faster than manual .append() loops.",
      "A function using yield becomes a lazy generator — ideal for huge log files or data streams.",
      "A decorator (@timer, @login_required) wraps an existing function to add extra behavior before/after without editing its core code.",
    ],
    codeTitle: "11_generators_decorators.py",
    code: String.raw`# 1. List & Dict comprehensions
squares = {n: n * n for n in range(1, 6) if n % 2 == 1}

# 2. Memory-friendly generator using yield
def countdown_stream(start: int):
    while start > 0:
        yield f"step-{start}"
        start -= 1

# 3. Clean @decorator wrapper
def log_call(fn):
    def wrapper(*args, **kwargs):
        print(f"[LOG] Calling {fn.__name__}{args}")
        return fn(*args, **kwargs)
    return wrapper

@log_call
def deploy(service: str) -> str:
    return f"{service} is live!"

print("Odd squares:", squares)
print("Stream:", list(countdown_stream(3)))
print(deploy("garuda-api"))`,
    output: `Odd squares: {1: 1, 3: 9, 5: 25}
Stream: ['step-3', 'step-2', 'step-1']
[LOG] Calling deploy('garuda-api',)
garuda-api is live!`,
    lineByLine: [
      "@log_call above def deploy is syntactic sugar for deploy = log_call(deploy).",
      "yield pauses countdown_stream and resumes from the exact same spot on the next iteration.",
    ],
    mistake: "Forgetting return fn(*args, **kwargs) inside a decorator wrapper — without return, your decorated function silently returns None!",
    practice: {
      prompt: "Write a 1-line list comprehension to extract lengths of words longer than 3 letters from ['hi', 'code', 'garuda', 'c'].",
      solution: `words = ["hi", "code", "garuda", "c"]
lengths = [len(w) for w in words if len(w) > 3]
print(lengths)  # [4, 6]`,
    },
  },
  {
    id: "py-oop",
    num: "12",
    category: "Level 4: Advanced Python",
    readTime: "7 min",
    title: "Object-Oriented Programming (Classes, Inheritance & @dataclass)",
    summary: "Model real-world entities with classes, understand self, inherit shared logic with super(), and eliminate boilerplate with @dataclass.",
    analogy: "A class is an architectural blueprint for a scooter; an object (instance) is an actual scooter built from that blueprint, with its own color and fuel level (self).",
    points: [
      "__init__(self, ...) runs automatically when you create a new object. self refers to the specific object being created/used.",
      "Inheritance (class Mentor(Member):) lets a child class reuse and extend parent methods via super().__init__(...).",
      "Dunder ('double underscore') methods like __str__ and __len__ let your custom objects work naturally with print() and len().",
    ],
    codeTitle: "12_oop_classes.py",
    code: String.raw`class ClubMember:
    club_name = "Garuda Club"  # class attribute shared by all

    def __init__(self, name: str, prs: int = 0):
        self.name = name       # instance attribute unique per object
        self.prs = prs

    def merge_pr(self) -> None:
        self.prs += 1

    def __str__(self) -> str:
        return f"{self.name} ({self.prs} PRs @ {self.club_name})"

class Mentor(ClubMember):
    def __init__(self, name: str, domain: str, prs: int = 5):
        super().__init__(name, prs)
        self.domain = domain

m = Mentor("Aditya", "Hackathons")
m.merge_pr()
print(m, "| Domain:", m.domain)`,
    output: `Aditya (6 PRs @ Garuda Club) | Domain: Hackathons`,
    lineByLine: [
      "m.merge_pr() automatically passes m as self into merge_pr(self).",
      "super().__init__(name, prs) delegates common setup to the parent ClubMember class.",
    ],
    mistake: "Defining prs = [] as a CLASS attribute instead of inside __init__ causes every member object to share the exact same list!",
    practice: {
      prompt: "Create a BankAccount class with owner and balance=0, plus a deposit(amount) method that updates and returns balance.",
      solution: `class BankAccount:
    def __init__(self, owner: str, balance: float = 0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount: float) -> float:
        self.balance += amount
        return self.balance

acc = BankAccount("Kavya", 500)
print(acc.deposit(250))  # 750`,
    },
  },
  {
    id: "py-files-exceptions",
    num: "13",
    category: "Level 4: Advanced Python",
    readTime: "6 min",
    title: "File Handling, JSON APIs & Exception Handling",
    summary: "Read and write files safely with context managers, parse JSON payloads, and handle runtime errors without crashing.",
    analogy: "with open(...) is like an automatic self-closing door — even if an error happens halfway through reading the file, Python guarantees the file handle is closed cleanly.",
    points: [
      "Modes in open(path, mode, encoding='utf-8'): 'r' = read, 'w' = overwrite, 'a' = append to end.",
      "json.loads(str) parses a JSON string into a Python dict/list; json.dumps(obj, indent=2) converts Python data back to JSON.",
      "Wrap risky I/O or user conversions in try / except SpecificError as err: / else / finally.",
    ],
    codeTitle: "13_files_json_errors.py",
    code: String.raw`import json
from pathlib import Path

raw_json = '{"project": "GarudaNotes", "stars": 48, "topics": ["python", "c"]}'

try:
    repo = json.loads(raw_json)
    avg_per_topic = repo["stars"] / len(repo["topics"])
except (json.JSONDecodeError, KeyError, ZeroDivisionError) as err:
    print("Could not process repo data:", err)
else:
    print(f"{repo['project']} -> {avg_per_topic:.1f} stars/topic")

# Safe cross-platform file write/read pattern:
# path = Path("notes.txt")
# path.write_text("Ship daily!\n", encoding="utf-8")`,
    output: `GarudaNotes -> 24.0 stars/topic`,
    lineByLine: [
      "Code inside else: runs ONLY if try: succeeded without raising any exception.",
      "pathlib.Path gives clean .read_text() and .write_text() helpers on Linux, macOS, and Windows.",
    ],
    mistake: "Writing bare except: catches EVERYTHING — including KeyboardInterrupt and typos in variable names — making bugs super hard to find. Always catch specific exceptions!",
    practice: {
      prompt: "Write a safe_divide(a, b) function that returns a / b, or returns None if b is 0 using try/except ZeroDivisionError.",
      solution: `def safe_divide(a: float, b: float):
    try:
        return a / b
    except ZeroDivisionError:
        return None

print(safe_divide(10, 2), safe_divide(10, 0))  # 5.0 None`,
    },
  },
  {
    id: "py-modules-venv-async",
    num: "14",
    category: "Level 4: Advanced Python",
    readTime: "5 min",
    title: "Modules, Virtual Environments (venv), pip & Async Intro",
    summary: "Structure multi-file real-world Python apps, isolate project dependencies with venv, and understand async/await concurrency.",
    analogy: "A virtual environment (.venv) is a private toolbox for each project so Project A can use Django 4 while Project B uses Django 5 without clashing!",
    points: [
      "Standard workflow: python3 -m venv .venv -> source .venv/bin/activate -> pip install fastapi -> pip freeze > requirements.txt.",
      "Import standard library superpowers before reinventing wheels: collections.Counter, itertools, functools.lru_cache, datetime, math.",
      "async def + await lets Python handle thousands of network/API requests concurrently while waiting on I/O.",
    ],
    codeTitle: "14_stdlib_and_async.py",
    code: String.raw`import asyncio
from collections import Counter
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

async def fetch_badge(user: str) -> str:
    await asyncio.sleep(0.01)  # non-blocking I/O wait
    return f"{user}: verified"

async def main():
    results = await asyncio.gather(fetch_badge("Tanmay"), fetch_badge("Aditya"))
    print("Async batch:", results)

print("Top letters:", Counter("garudaclub").most_common(3))
print("fib(30) cached:", fib(30))
asyncio.run(main())`,
    output: `Top letters: [('a', 2), ('u', 2), ('g', 1)]
fib(30) cached: 832040
Async batch: ['Tanmay: verified', 'Aditya: verified']`,
    lineByLine: [
      "@lru_cache memoizes recursive fib(30) from millions of calls down to 31 instant calls (O(n))!",
      "asyncio.gather(...) runs multiple async tasks concurrently and collects their results in order.",
    ],
    mistake: "Naming your own file random.py or json.py! When you run import json, Python imports YOUR file instead of the standard library module (called module shadowing).",
    practice: {
      prompt: "Use collections.Counter to find the single most frequent number in [4, 2, 4, 9, 4, 2].",
      solution: `from collections import Counter
nums = [4, 2, 4, 9, 4, 2]
top_num, count = Counter(nums).most_common(1)[0]
print(top_num, "appeared", count, "times")  # 4 appeared 3 times`,
    },
  },
];

export const PYTHON_CHEATSHEET = [
  { col1: "list", col2: "[10, 20, 30]", col3: "O(n)", col4: "O(1) end", col5: "Yes", col6: "Dynamic arrays, stacks, sorting" },
  { col1: "tuple", col2: "('lat', 'lng')", col3: "O(n)", col4: "Immutable", col5: "No", col6: "Fixed records, dict keys, multi-return" },
  { col1: "dict", col2: "{'id': 101}", col3: "O(1) avg", col4: "O(1) avg", col5: "Yes", col6: "Key -> value lookup, JSON, caching" },
  { col1: "set", col2: "{1, 2, 3}", col3: "O(1) avg", col4: "O(1) avg", col5: "Yes", col6: "Removing duplicates, fast membership" },
  { col1: "deque", col2: "deque([1, 2])", col3: "O(n)", col4: "O(1) both ends", col5: "Yes", col6: "BFS queues & sliding windows" },
];

export const PYTHON_QUIZ = [
  {
    q: "What happens if a user types 10 into x = input() and you print(x + x)?",
    options: ["20", "1010", "TypeError", "100"],
    answer: 1,
    explain: "input() always returns a string ('10'), and + on two strings concatenates them into '1010'! Use int(input()) for math.",
  },
  {
    q: "What do 17 // 5 and 17 % 5 evaluate to in Python 3?",
    options: ["3.4 and 2", "3 and 2", "3 and 3.4", "4 and 3"],
    answer: 1,
    explain: "// is floor division (3 whole groups of 5) and % is the modulo remainder (2 left over).",
  },
  {
    q: "Which expression cleanly reverses a string s = 'GARUDA'?",
    options: ["s.reverse()", "s[-1:0]", "s[::-1]", "reverse(s)"],
    answer: 2,
    explain: "Strings are immutable so they have no .reverse() method; s[::-1] slices from end to start with step -1.",
  },
  {
    q: "What is the average time complexity of checking key in my_dict?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
    answer: 0,
    explain: "Python dicts and sets use hash tables under the hood, giving O(1) average lookup.",
  },
  {
    q: "Why is def add_tag(tag, tags=[]): a classic Python bug?",
    options: [
      "Lists cannot be passed to functions",
      "The default list [] is created once and shared across future calls",
      "SyntaxError in Python 3.12",
      "It deep-copies the list every time",
    ],
    answer: 1,
    explain: "Default arguments are evaluated once when def runs — mutating that list affects subsequent calls that omit tags!",
  },
];
