export const C_LEVELS = [
  "All",
  "Level 1: Absolute Basics",
  "Level 2: Control Flow & Functions",
  "Level 3: Arrays, Strings & Pointers",
  "Level 4: Advanced C & Memory",
];

export const C_MODULES = [
  {
    id: "c-intro",
    num: "01",
    category: "Level 1: Absolute Basics",
    readTime: "5 min",
    title: "What is C, How Compilation Works & Your First Program",
    summary: "Understand why C powers operating systems, Linux, and Python itself — and decode every single symbol in your first C program.",
    analogy: "Unlike Python (which translates line by line while running), C uses a compiler (like gcc) that translates your entire C source file into pure CPU machine code BEFORE running — like translating a whole book upfront so you can read it at lightning speed!",
    points: [
      "#include <stdio.h> brings in the Standard Input/Output header so you can use printf() and scanf().",
      "Every C program starts executing inside int main(void) { ... } and ends statements with a semicolon (;).",
      "Compile & run in terminal: gcc hello.c -Wall -o hello && ./hello. Returning 0 from main tells the OS 'finished with zero errors'.",
    ],
    codeTitle: "01_hello.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    // printf prints formatted text; \n moves to a new line
    printf("Namaste from Garuda Club!\n");
    printf("Compiled C runs close to bare metal.\n");
    return 0;
}`,
    output: `Namaste from Garuda Club!
Compiled C runs close to bare metal.`,
    lineByLine: [
      "#include <stdio.h> tells the preprocessor to include standard I/O declarations before compilation.",
      "int main(void) is the entry door of your program;int means it returns an integer exit status to the OS.",
      "\\n inside quotes is an escape sequence for a newline (unlike Python's print, printf does NOT add a newline automatically!).",
    ],
    mistake: "Forgetting the semicolon (;) at the end of a statement or writing print() instead of printf() — always compile with gcc -Wall so the compiler points straight to the exact line!",
    practice: {
<<<<<<< HEAD
      prompt: "Write a complete C main() program that prints your name on line 1 and 'Garuda Club' on line 2.",
      solution: String.raw`#include <stdio.h>

int main(void) {
    printf("Tanmay Tiwari\n");
    printf("Garuda Club\n");
=======
      prompt: "Write a complete C main() program that prints your name on line 1 and 'MIPS Kanpur' on line 2.",
      solution: `#include <stdio.h>

int main(void) {
    printf("Tanmay Tiwari\\n");
    printf("MIPS Kanpur\\n");
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    return 0;
}`,
    },
  },
  {
    id: "c-variables-types",
    num: "02",
    category: "Level 1: Absolute Basics",
    readTime: "5 min",
    title: "Variables, Data Types, sizeof & Format Specifiers",
    summary: "In C, every variable has a fixed type and byte size in RAM. Learn int, float, double, char, and the % placeholders used by printf.",
    analogy: "In C, declaring a variable is like booking a specific locker size in RAM: char books 1 byte, int books 4 bytes, and double books 8 bytes. Format specifiers (%d, %f, %c) tell printf how to read what's inside that locker.",
    points: [
      "Core types: int (4B, %d), float (4B, ~6-7 digits, %f), double (8B, ~15 digits, %lf / %.2f), char (1B single character in 'single quotes', %c).",
      "Use const (e.g. const double PI = 3.14159;) for read-only values the compiler protects from accidental modification.",
      "sizeof(type) returns the exact size in bytes (printed with %zu).",
    ],
    codeTitle: "02_types_and_specifiers.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    int year = 1;
    double cgpa = 8.85;
    char section = 'A';   // single quotes for 1 char!

    printf("Year: %d | Section: %c | CGPA: %.2f\n", year, section, cgpa);
    printf("Sizes -> char:%zuB, int:%zuB, double:%zuB\n",
           sizeof(char), sizeof(int), sizeof(double));
    return 0;
}`,
    output: `Year: 1 | Section: A | CGPA: 8.85
Sizes -> char:1B, int:4B, double:8B`,
    lineByLine: [
      "%d slots in year, %c slots in section, and %.2f prints cgpa rounded to 2 decimal places.",
      "Single quotes 'A' represent a single char (1 byte); double quotes \"A\" represent a 2-byte character array ('A' + '\\0').",
    ],
    mistake: "Reading an uninitialized local variable (int sum; printf(\"%d\", sum);)! C does NOT zero local variables automatically — they hold random leftover 'garbage values' in RAM. Always initialize: int sum = 0;",
    practice: {
      prompt: "Declare int roll = 42; and float marks = 91.5f; and print both in one printf line.",
      solution: `int roll = 42;
float marks = 91.5f;
printf("Roll: %d, Marks: %.1f\\n", roll, marks);`,
    },
  },
  {
    id: "c-scanf-operators",
    num: "03",
    category: "Level 1: Absolute Basics",
    readTime: "6 min",
    title: "User Input with scanf() & C Operators (Including Bitwise!)",
    summary: "Understand why scanf needs &, avoid the integer-division trap (5 / 2 == 2), and learn increment (++i vs i++) and bitwise operators.",
    analogy: "Why does scanf(\"%d\", &age) need the & symbol? Because printf only needs a copy of age's value, whereas scanf is a delivery courier that needs your variable's exact RAM house address (&age) so it can put the typed number inside!",
    points: [
      "Integer division trap: in C, int / int ALWAYS drops the decimal part! 5 / 2 is 2, whereas 5.0 / 2 or (double)5 / 2 is 2.5.",
      "++x increments BEFORE using x; x++ uses current x FIRST and increments right after.",
      "Bitwise operators (&, |, ^, ~, <<, >>) manipulate raw binary bits — 1 << k computes 2^k in a single CPU cycle!",
    ],
    codeTitle: "03_scanf_and_operators.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    int a = 7, b = 2;
    // In interactive code: scanf("%d %d", &a, &b);

    printf("Int division 7 / 2     = %d\n", a / b);
    printf("Float division 7.0 / 2 = %.2f\n", (double)a / b);
    printf("Remainder 7 %% 2        = %d\n", a % b);
    printf("Bit shift 1 << 5 (2^5) = %d\n", 1 << 5);
    return 0;
}`,
    output: `Int division 7 / 2     = 3
Float division 7.0 / 2 = 3.50
Remainder 7 % 2        = 1
Bit shift 1 << 5 (2^5) = 32`,
    lineByLine: [
      "(double)a casts integer a to a double temporarily so C performs floating-point division (3.50).",
      "To print a literal % sign inside printf, write %%.",
    ],
    mistake: "Forgetting & inside scanf(\"%d\", age);! Passing age's value instead of &age's address causes an instant Segmentation Fault crash.",
    practice: {
      prompt: "Check whether an integer n = 13 is odd using the bitwise AND trick (n & 1).",
      solution: `int n = 13;
if (n & 1) {
    printf("%d is odd\\n", n);
}`,
    },
  },
  {
    id: "c-conditionals",
    num: "04",
    category: "Level 2: Control Flow & Functions",
    readTime: "4 min",
    title: "Decision Making (if-else, Ternary ?: & switch-case)",
    summary: "Control execution branches cleanly, know how C represents true/false, and avoid switch-case fall-through bugs.",
    analogy: "switch(choice) works like an elevator button panel: pressing floor 2 jumps straight to case 2:, and break; steps out of the elevator so you don't keep riding into floor 3!",
    points: [
      "In C, 0 means false and ANY non-zero number (1, -5, 42) means true! Include <stdbool.h> to use readable bool, true, and false.",
      "NEVER confuse = (assignment) with == (equality check): if (x = 5) assigns 5 to x and ALWAYS runs!",
      "switch only works on integer/char/enum constants — remember break; at the end of each case.",
    ],
    codeTitle: "04_decisions.c",
    code: String.raw`#include <stdio.h>
#include <stdbool.h>

int main(void) {
    int marks = 84;
    bool passed = (marks >= 40);
    const char *tag = passed ? "PASS" : "RETRY";

    char op = '+';
    int x = 12, y = 8, ans = 0;

    switch (op) {
        case '+': ans = x + y; break;
        case '-': ans = x - y; break;
        case '*': ans = x * y; break;
        default:  printf("Unknown operator\n");
    }
    printf("Status: %s | %d %c %d = %d\n", tag, x, op, y, ans);
    return 0;
}`,
    output: `Status: PASS | 12 + 8 = 20`,
    lineByLine: [
      "passed ? \"PASS\" : \"RETRY\" is the compact ternary conditional operator.",
      "break; exits the switch immediately after computing x + y.",
    ],
    mistake: "Writing if (10 <= x <= 20) in C! Unlike Python, C evaluates (10 <= x) to 0 or 1, and BOTH 0 <= 20 and 1 <= 20 are true! Always write if (x >= 10 && x <= 20) in C.",
    practice: {
      prompt: "Write an if / else if / else ladder in C to find the largest among three ints a, b, c.",
      solution: `int a = 14, b = 29, c = 21;
if (a >= b && a >= c) printf("Max: %d\\n", a);
else if (b >= a && b >= c) printf("Max: %d\\n", b);
else printf("Max: %d\\n", c);`,
    },
  },
  {
    id: "c-loops",
    num: "05",
    category: "Level 2: Control Flow & Functions",
    readTime: "5 min",
    title: "Loops in C (for, while, do-while & Nested Patterns)",
    summary: "Master entry-controlled vs exit-controlled loops, digit extraction problems, and 2D nested loop patterns.",
    analogy: "while checks your ticket BEFORE letting you enter the cinema hall (0 runs if condition is false); do-while lets you sit for 1 trailer FIRST and checks your ticket at the end (always runs at least once!).",
    points: [
      "for (init; condition; update) keeps all three loop controls in one clean header — ideal when iteration count is known.",
      "Classic C digit loop: while (n > 0) { int digit = n % 10; ... n /= 10; } peels off digits from right to left!",
      "Nested loops (row outer loop + col inner loop) power matrices and star/number triangle patterns.",
    ],
    codeTitle: "05_loops_and_digits.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    // Reverse an integer using % 10 and / 10
    int n = 1234, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    printf("Reversed number: %d\n", rev);

    // Right-triangle star pattern (3 rows)
    for (int r = 1; r <= 3; r++) {
        for (int c = 1; c <= r; c++) {
            printf("* ");
        }
        printf("\n");
    }
    return 0;
}`,
    output: `Reversed number: 4321
* 
* * 
* * * `,
    lineByLine: [
      "n % 10 grabs the last digit (4, then 3, then 2, then 1); n /= 10 chops off that last digit.",
      "Outer loop controls rows (1..3); inner loop prints r stars on row r.",
    ],
    mistake: "Accidentally putting a semicolon right after the for header: for (int i = 0; i < 5; i++); { ... } — that semicolon makes an empty loop body, so the { block } runs only once!",
    practice: {
      prompt: "Write a for loop to compute the sum of all even numbers from 2 to 10.",
      solution: `int sum = 0;
for (int i = 2; i <= 10; i += 2) {
    sum += i;
}
printf("Sum = %d\\n", sum); // 30`,
    },
  },
  {
    id: "c-functions-recursion",
    num: "06",
    category: "Level 2: Control Flow & Functions",
    readTime: "6 min",
    title: "Functions, Call by Value vs Reference & Recursion",
    summary: "Break big C programs into modular functions, understand why C copies arguments by value, and trace recursive call stacks.",
    analogy: "Call by Value is handing your friend a PHOTOCOPY of your notes — if they scribble on the photocopy, your original notebook doesn't change! To let a function modify your original variable, pass its address (pointer).",
    points: [
      "Declare a function prototype above main() (or define the function above main()) so the compiler knows its parameter and return types.",
      "Each function call pushes a fresh stack frame onto the Call Stack with its own local variables; returning pops that frame.",
      "Every recursive function MUST have a base case that returns without recursing, otherwise you hit a Stack Overflow!",
    ],
    codeTitle: "06_functions.c",
    code: String.raw`#include <stdio.h>

long long factorial(int n);          // function prototype
int gcd(int a, int b);               // Euclid's fast GCD

int main(void) {
    printf("6! = %lld\n", factorial(6));
    printf("GCD(48, 18) = %d\n", gcd(48, 18));
    return 0;
}

long long factorial(int n) {
    if (n <= 1) return 1;            // base case
    return (long long)n * factorial(n - 1);
}

int gcd(int a, int b) {
    return (b == 0) ? a : gcd(b, a % b);
}`,
    output: `6! = 720
GCD(48, 18) = 6`,
    lineByLine: [
      "long long (8 bytes, printed with %lld) prevents integer overflow since 13! already exceeds 32-bit int!",
      "Euclid's gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) -> returns 6 in O(log(min(a,b))).",
    ],
    mistake: "Returning the address of a local variable (int x = 10; return &x;)! Local variables are destroyed the instant the function returns, leaving a dangling pointer.",
    practice: {
      prompt: "Write a C function int square(int x) and call it to print square(9).",
      solution: `int square(int x) {
    return x * x;
}
// Inside main: printf("%d\\n", square(9)); // 81`,
    },
  },
  {
    id: "c-arrays",
    num: "07",
    category: "Level 3: Arrays, Strings & Pointers",
    readTime: "5 min",
    title: "1D & 2D Arrays (Contiguous Blocks in RAM)",
    summary: "Store fixed-type sequences side-by-side in memory for instant O(1) index access, and work with 2D matrices.",
    analogy: "An array int a[4] is 4 adjacent hostel rooms (e.g. addresses 1000, 1004, 1008, 1012). Because every room is exactly 4 bytes wide, the CPU jumps straight to room i using base + i * 4 in O(1) time!",
    points: [
      "Valid indices for int arr[n] run strictly from 0 to n - 1. C does NOT check array bounds at runtime!",
      "Compute array length in the scope where it was declared via int n = sizeof(arr) / sizeof(arr[0]);.",
      "Partial initialization int arr[5] = {10, 20}; automatically sets all remaining elements (arr[2..4]) to 0!",
    ],
    codeTitle: "07_arrays_2d.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    int scores[] = {74, 91, 86, 95, 80};
    int n = sizeof(scores) / sizeof(scores[0]);

    int max_val = scores[0];
    for (int i = 1; i < n; i++) {
        if (scores[i] > max_val) max_val = scores[i];
    }

    // 2x2 Matrix trace (sum of main diagonal)
    int mat[2][2] = {{4, 7}, {2, 9}};
    int trace = mat[0][0] + mat[1][1];

    printf("Highest score: %d | Matrix trace: %d\n", max_val, trace);
    return 0;
}`,
    output: `Highest score: 95 | Matrix trace: 13`,
    lineByLine: [
      "sizeof(scores) is 5 * 4 = 20 bytes; dividing by sizeof(scores[0]) (4 bytes) gives 5 elements.",
      "2D arrays in C are stored in row-major order (row 0 followed immediately by row 1 in RAM).",
    ],
    mistake: "Accessing scores[5] on a 5-element array (valid indices 0..4)! Out-of-bounds reads/writes cause silent memory corruption or crashes.",
    practice: {
      prompt: "Reverse an integer array int a[4] = {1, 2, 3, 4}; in place using two indices l = 0, r = 3.",
      solution: `int a[4] = {1, 2, 3, 4};
for (int l = 0, r = 3; l < r; l++, r--) {
    int tmp = a[l];
    a[l] = a[r];
    a[r] = tmp;
}`,
    },
  },
  {
    id: "c-strings",
    num: "08",
    category: "Level 3: Arrays, Strings & Pointers",
    readTime: "6 min",
    title: "Strings in C, Null Terminator ('\\0') & <string.h>",
    summary: "Master how C represents text as character arrays terminated by '\\0', read full lines safely with fgets(), and use <string.h>.",
    analogy: "A C string is a goods train with no length counter on the engine — printf keeps reading characters until it hits the red brake van '\\0' (null byte, ASCII 0) at the end!",
    points: [
      "char club[] = \"GARUDA\"; allocates 7 bytes (NOT 6!): 'G','A','R','U','D','A','\\0'. Always leave +1 byte for '\\0'!",
      "NEVER use gets() (removed from C11 due to buffer overflows!). Use fgets(buf, sizeof(buf), stdin) to read lines with spaces safely.",
      "Key <string.h> functions: strlen(s) (length excluding '\\0'), strcmp(a, b) == 0 (equality check!), strcpy / snprintf.",
    ],
    codeTitle: "08_c_strings.c",
    code: String.raw`#include <stdio.h>
#include <string.h>

int main(void) {
    char word[] = "Garuda";
    char greeting[32];

    // Safe formatted string construction with snprintf:
    snprintf(greeting, sizeof(greeting), "Hello, %s Club!", word);

    printf("%s\n", greeting);
    printf("Length: %zu | Array bytes (with \\0): %zu\n",
           strlen(word), sizeof(word));
    printf("Equals 'Garuda'? %s\n",
           strcmp(word, "Garuda") == 0 ? "Yes" : "No");
    return 0;
}`,
    output: String.raw`Hello, Garuda Club!
Length: 6 | Array bytes (with \0): 7
Equals 'Garuda'? Yes`,
    lineByLine: [
      "strlen(\"Garuda\") returns 6, while sizeof(word) is 7 because of the hidden trailing '\\0' byte.",
      "snprintf prevents buffer overflow by writing at most sizeof(greeting) bytes (including '\\0').",
    ],
    mistake: "Comparing strings with if (s1 == s2) in C! == compares their memory addresses, NOT their characters! Always use if (strcmp(s1, s2) == 0).",
    practice: {
<<<<<<< HEAD
      prompt: "Count how many vowels ('a','e','i','o','u') appear in char s[] = \"garuda\"; using a loop up to s[i] != '\\0'.",
      solution: String.raw`char s[] = "garuda";
int vowels = 0;
for (int i = 0; s[i] != '\0'; i++) {
    char c = s[i];
    if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') vowels++;
}
printf("Vowels: %d\n", vowels); // 3`,
=======
      prompt: "Count how many vowels ('a','e','i','o','u') appear in char s[] = \"kanpur\"; using a loop up to s[i] != '\\0'.",
      solution: `char s[] = "kanpur";
int vowels = 0;
for (int i = 0; s[i] != '\\0'; i++) {
    char c = s[i];
    if (c=='a'||c=='e'||c=='i'||c=='o'||c=='u') vowels++;
}
printf("Vowels: %d\\n", vowels); // 2`,
>>>>>>> 03c943b0038f60627d37da263d899fff4d0a9bb1
    },
  },
  {
    id: "c-pointers",
    num: "09",
    category: "Level 3: Arrays, Strings & Pointers",
    readTime: "7 min",
    title: "Pointers Made Effortless (& and * Demystified)",
    summary: "Conquer the most feared topic in C in 7 minutes! Understand memory addresses, dereferencing, NULL safety, and true swap(&a, &b).",
    analogy: "Suppose cash = 500 sits in Room #204. Then &cash is the room number (204). A pointer int *p = &cash; is a sticky note with '204' written on it. Writing *p = 900 means: 'Walk to Room #204 and change the cash inside to 900'!",
    points: [
      "Two golden operators: &x means 'Address of x'. *p (inside an expression) means 'Value stored AT the address inside p' (dereferencing).",
      "In a declaration (int *p;), the * simply announces 'p is a pointer to an int'.",
      "Always initialize unused pointers to NULL (int *p = NULL;) and check if (p != NULL) before dereferencing!",
    ],
    codeTitle: "09_pointers_swap.c",
    code: String.raw`#include <stdio.h>

// Pass addresses so swap modifies the caller's real variables!
void swap(int *x, int *y) {
    int temp = *x;
    *x = *y;
    *y = temp;
}

int main(void) {
    int a = 10, b = 99;
    int *ptr = &a;   // ptr holds address of 'a'

    *ptr = 25;       // changes 'a' from 10 -> 25!
    swap(&a, &b);    // swaps 'a' and 'b' in place

    printf("After *ptr=25 and swap: a = %d, b = %d\n", a, b);
    printf("Address of a: %p | Value via *ptr: %d\n", (void *)ptr, *ptr);
    return 0;
}`,
    output: `After *ptr=25 and swap: a = 99, b = 25
Address of a: 0x7ffc8a41b2c0 | Value via *ptr: 99`,
    lineByLine: [
      "int *ptr = &a; stores a's memory address inside ptr.",
      "*ptr = 25; follows that address and overwrites a directly.",
      "swap(&a, &b) passes addresses of a and b so *x and *y swap the originals!",
    ],
    mistake: "Dereferencing an uninitialized 'wild pointer' (int *p; *p = 5;) or NULL pointer — p points to a random/forbidden address and crashes immediately!",
    practice: {
      prompt: "Write a void triple(int *n) function that multiplies the caller's integer by 3 in place.",
      solution: `void triple(int *n) {
    *n = (*n) * 3;
}
// Inside main: int x = 7; triple(&x); // x becomes 21`,
    },
  },
  {
    id: "c-pointer-arithmetic",
    num: "10",
    category: "Level 3: Arrays, Strings & Pointers",
    readTime: "6 min",
    title: "Pointer Arithmetic, Array Decay & Function Pointers",
    summary: "See how arrays and pointers connect under the hood, why p + 1 scales by sizeof(*p), and sort anything fast with qsort().",
    analogy: "Adding 1 to an int * pointer doesn't move 1 byte — it steps forward by 1 WHOLE int room (4 bytes) so it lands cleanly on the next integer!",
    points: [
      "In almost every expression, an array name arr decays to a pointer to its first element (&arr[0]). Thus arr[i] is literally *(arr + i)!",
      "When you pass an array to a function void print_arr(const int *arr, int n), sizeof(arr) inside the function is just pointer size (8B) — so ALWAYS pass length n separately!",
      "Function pointers let you pass comparison functions into standard library algorithms like qsort() from <stdlib.h>.",
    ],
    codeTitle: "10_ptr_arith_qsort.c",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

int cmp_asc(const void *a, const void *b) {
    int x = *(const int *)a;
    int y = *(const int *)b;
    return (x > y) - (x < y);  // overflow-safe comparator!
}

int main(void) {
    int arr[] = {42, 7, 19, 3, 28};
    int n = sizeof(arr) / sizeof(arr[0]);

    // Walk with pointer arithmetic before sorting:
    int *p = arr;
    printf("2nd item via *(p + 1): %d\n", *(p + 1));

    qsort(arr, n, sizeof(int), cmp_asc);
    printf("Sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}`,
    output: `2nd item via *(p + 1): 7
Sorted: 3 7 19 28 42 `,
    lineByLine: [
      "*(p + 1) advances 1 int (4 bytes) past arr[0] and reads arr[1] (7).",
      "(x > y) - (x < y) returns -1, 0, or +1 cleanly without risking integer subtraction overflow.",
    ],
    mistake: "Computing sizeof(arr) / sizeof(arr[0]) INSIDE a helper function parameter int arr[] — inside a parameter list, int arr[] is actually int *arr (8 bytes)!",
    practice: {
      prompt: "Sum all elements of int a[4] = {5, 10, 15, 20}; using a pointer int *p instead of indexing.",
      solution: `int a[4] = {5, 10, 15, 20}, sum = 0;
for (int *p = a; p < a + 4; p++) {
    sum += *p;
}
printf("Sum = %d\\n", sum); // 50`,
    },
  },
  {
    id: "c-structs-unions",
    num: "11",
    category: "Level 4: Advanced C & Memory",
    readTime: "6 min",
    title: "Structures (struct), Arrow (->), Unions & Linked Lists",
    summary: "Bundle different data types into custom records, access fields through pointers with ->, and wire self-referential DSA nodes.",
    analogy: "An array holds many items of the SAME type (50 marks). A struct is a complete Student ID card holding DIFFERENT types together (name + roll + cgpa) in one neat packet!",
    points: [
      "Use dot (s.cgpa) when you have a struct variable, and arrow (ptr->cgpa, shorthand for (*ptr).cgpa) when you have a pointer to a struct!",
      "Pass big structs to functions by const pointer (const Builder *b) to avoid copying dozens of bytes.",
      "In a struct, every member gets its own memory; in a union, all members share the SAME memory slot (size = largest member).",
    ],
    codeTitle: "11_structs_linked_node.c",
    code: String.raw`#include <stdio.h>

typedef struct Node {
    int data;
    struct Node *next;   // self-referential pointer for Linked Lists!
} Node;

void print_list(const Node *head) {
    for (const Node *cur = head; cur != NULL; cur = cur->next) {
        printf("%d -> ", cur->data);
    }
    printf("NULL\n");
}

int main(void) {
    Node n3 = {30, NULL};
    Node n2 = {20, &n3};
    Node n1 = {10, &n2};

    print_list(&n1);
    return 0;
}`,
    output: `10 -> 20 -> 30 -> NULL`,
    lineByLine: [
      "typedef struct Node { ... } Node; lets us write Node instead of repeating struct Node everywhere.",
      "cur->next follows the pointer inside the current node to hop to the next node!",
    ],
    mistake: "Using dot . on a struct pointer (cur.data instead of cur->data) — remember: variable uses dot (.), pointer uses arrow (->)!",
    practice: {
      prompt: "Define typedef struct { double x, y; } Point; and initialize Point p = {3.0, 4.0};.",
      solution: `typedef struct {
    double x;
    double y;
} Point;

Point p = {3.0, 4.0};`,
    },
  },
  {
    id: "c-dynamic-memory",
    num: "12",
    category: "Level 4: Advanced C & Memory",
    readTime: "7 min",
    title: "Dynamic Memory Allocation (Stack vs Heap: malloc, calloc, realloc, free)",
    summary: "Allocate exact memory sizes at runtime on the Heap, grow buffers dynamically, and prevent memory leaks & use-after-free bugs.",
    analogy: "Stack memory is automatic hotel check-out when a function ends. Heap memory (malloc) is renting a storage unit manually — it stays yours across functions until YOU return the key with free()!",
    points: [
      "malloc(n * sizeof(int)) allocates uninitialized bytes on Heap; calloc(n, sizeof(int)) allocates AND zero-initializes every byte.",
      "realloc(ptr, new_bytes) resizes an existing Heap block (assign to a temporary pointer first in case realloc returns NULL!).",
      "Golden rule: every malloc/calloc MUST have a matching free(ptr); followed by ptr = NULL;.",
    ],
    codeTitle: "12_heap_malloc_free.c",
    code: String.raw`#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 4;
    int *arr = calloc(n, sizeof(*arr));   // 4 zeroed ints on Heap
    if (arr == NULL) {
        return 1;                         // always check allocation!
    }

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;

    // Grow array from 4 -> 6 elements safely:
    int *grown = realloc(arr, 6 * sizeof(*arr));
    if (grown != NULL) {
        arr = grown;
        arr[4] = 50;
        arr[5] = 60;
    }

    printf("Heap items: %d .. %d\n", arr[0], arr[5]);
    free(arr);    // release Heap memory back to OS
    arr = NULL;   // prevent dangling-pointer reuse!
    return 0;
}`,
    output: `Heap items: 10 .. 60`,
    lineByLine: [
      "sizeof(*arr) automatically matches the element size even if you later change int *arr to double *arr!",
      "Setting arr = NULL after free(arr) guarantees you won't accidentally write to freed memory.",
    ],
    mistake: "Calling free(arr) twice ('double free') or reading arr[0] AFTER free(arr) ('use-after-free') — both are severe security & crash bugs!",
    practice: {
      prompt: "Allocate an array of n = 5 doubles using malloc, check for NULL, and free it cleanly.",
      solution: `double *buf = malloc(5 * sizeof(*buf));
if (buf != NULL) {
    buf[0] = 3.14;
    free(buf);
    buf = NULL;
}`,
    },
  },
  {
    id: "c-file-io",
    num: "13",
    category: "Level 4: Advanced C & Memory",
    readTime: "5 min",
    title: "File Handling in C (FILE *, Text & Binary Streams)",
    summary: "Save and load persistent records on disk using fopen, fprintf, fgets, fread, fwrite, and fclose.",
    analogy: "FILE *fp = fopen(...) opens a pipeline between your RAM variables and a file on your SSD; fclose(fp) flushes any buffered bytes and seals the pipe.",
    points: [
      "Modes: \"r\" (read existing), \"w\" (create/overwrite), \"a\" (append at end), \"rb\" / \"wb\" (raw binary structs/arrays).",
      "Always check if (fp == NULL) right after fopen() — e.g., when a file doesn't exist or permissions fail!",
      "Use while (fgets(line, sizeof(line), fp) != NULL) to read a text file line by line cleanly.",
    ],
    codeTitle: "13_file_io.c",
    code: String.raw`#include <stdio.h>

int main(void) {
    FILE *out = fopen("/tmp/garuda_log.txt", "w");
    if (out == NULL) {
        perror("fopen write failed");
        return 1;
    }
    fprintf(out, "Sprint #01: 18 PRs merged\n");
    fclose(out);

    FILE *in = fopen("/tmp/garuda_log.txt", "r");
    if (in != NULL) {
        char line[128];
        if (fgets(line, sizeof(line), in) != NULL) {
            printf("Read from disk -> %s", line);
        }
        fclose(in);
    }
    return 0;
}`,
    output: `Read from disk -> Sprint #01: 18 PRs merged`,
    lineByLine: [
      "perror(...) prints the exact OS reason if opening the file failed.",
      "fclose(out) flushes the write buffer to disk before we reopen the file for reading.",
    ],
    mistake: "Using while (!feof(fp)) as the loop condition — feof() only turns true AFTER a read fails, causing your last line to be processed twice! Loop on while (fgets(...) != NULL) instead.",
    practice: {
      prompt: "Which fopen mode appends new log lines to the end of an existing file without erasing old data?",
      solution: `FILE *fp = fopen("app.log", "a"); // "a" = append mode`,
    },
  },
  {
    id: "c-preprocessor-multifile",
    num: "14",
    category: "Level 4: Advanced C & Memory",
    readTime: "6 min",
    title: "Preprocessor Macros, Header Guards (.h) & CLI Arguments",
    summary: "Write safe #define macros, split real C projects into .h / .c files with header guards, and parse argc / argv command-line flags.",
    analogy: "A .h header file is a restaurant menu listing what functions exist; the .c file is the kitchen where those functions are actually cooked!",
    points: [
      "Wrap every macro parameter AND the whole macro in parentheses: #define SQR(x) ((x) * (x)) so SQR(2 + 3) expands to ((2 + 3) * (2 + 3)) = 25, not 2 + 3 * 2 + 3 = 11!",
      "Protect every .h file with #ifndef MY_HEADER_H / #define MY_HEADER_H / ... / #endif so it isn't included twice.",
      "int main(int argc, char *argv[]) receives command-line arguments: argv[0] is program name, argc is total count.",
    ],
    codeTitle: "14_macros_and_cli.c",
    code: String.raw`#include <stdio.h>

// Safe parenthesized macro:
#define SQR(x) ((x) * (x))
#define MAX(a, b) (((a) > (b)) ? (a) : (b))

int main(int argc, char *argv[]) {
    printf("SQR(2 + 3) = %d | MAX(14, 9) = %d\n", SQR(2 + 3), MAX(14, 9));
    printf("Program: %s | Extra CLI args: %d\n", argv[0], argc - 1);
    return 0;
}
/* Multi-file compile command:
   gcc -Wall -Wextra -std=c17 main.c math_utils.c -o garuda_app */`,
    output: `SQR(2 + 3) = 25 | MAX(14, 9) = 14
Program: ./garuda_app | Extra CLI args: 0`,
    lineByLine: [
      "Without parentheses around (x), SQR(2 + 3) would expand via text substitution to 2 + 3 * 2 + 3 = 11!",
      "-Wall -Wextra -std=c17 enables strict modern C17 checks and catches subtle bugs at compile time.",
    ],
    mistake: "Putting function DEFINITIONS (bodies) inside a .h header included by two .c files — the linker fails with 'multiple definition' error. Put declarations in .h and definitions in .c!",
    practice: {
      prompt: "Write header guards for a file named vector.h declaring void vec_init(void);.",
      solution: `#ifndef VECTOR_H
#define VECTOR_H

void vec_init(void);

#endif`,
    },
  },
];

export const C_CHEATSHEET = [
  { col1: "char", col2: "1 byte", col3: "%c (or %s for char[])", col4: "Stack / Any", col5: "Yes", col6: "Single ASCII byte ('A') or strings" },
  { col1: "int", col2: "4 bytes", col3: "%d", col4: "-2.14B .. +2.14B", col5: "Yes", col6: "Counters, array indices, status codes" },
  { col1: "long long", col2: "8 bytes", col3: "%lld", col4: "±9.22 × 10^18", col5: "Yes", col6: "Large sums, factorials, timestamps" },
  { col1: "double", col2: "8 bytes", col3: "%lf (scanf) / %.2f", col4: "~15-17 digits", col5: "Yes", col6: "Default choice for accurate decimals" },
  { col1: "size_t / ptr", col2: "8 bytes (64-bit)", col3: "%zu / %p", col4: "0 .. 2^64 - 1", col5: "Yes", col6: "sizeof(), strlen(), memory addresses" },
];

export const C_QUIZ = [
  {
    q: "Why do we write &age inside scanf(\"%d\", &age);?",
    options: [
      "& converts string to integer",
      "scanf needs the RAM memory address of age so it can store the input there",
      "& prints age to the screen",
      "& is optional in C17",
    ],
    answer: 1,
    explain: "C passes arguments by value — passing &age gives scanf the exact memory address where age lives so it can write the scanned integer into it.",
  },
  {
    q: "What does 7 / 2 evaluate to in C when both 7 and 2 are ints?",
    options: ["3.5", "3", "4", "Compile error"],
    answer: 1,
    explain: "In C, dividing two integers performs integer division and truncates the fractional part toward zero (3). Cast one side to (double) for 3.5!",
  },
  {
    q: "How many bytes does char s[] = \"GARUDA\"; occupy in memory?",
    options: ["5 bytes", "6 bytes", "7 bytes", "8 bytes"],
    answer: 2,
    explain: "6 letters ('G','A','R','U','D','A') PLUS 1 hidden null-terminator byte ('\\0') at the end = 7 bytes!",
  },
  {
    q: "How do you check if two C strings a and b have the exact same text?",
    options: ["a == b", "strcmp(a, b) == 0", "a.equals(b)", "strlen(a) == strlen(b)"],
    answer: 1,
    explain: "a == b only compares memory addresses! strcmp(a, b) compares characters and returns 0 when both strings match.",
  },
  {
    q: "Which pair correctly allocates and releases 10 zero-initialized integers on the Heap?",
    options: [
      "malloc(10) and delete p",
      "calloc(10, sizeof(int)) and free(p)",
      "new int[10] and free(p)",
      "realloc(NULL, 10) and close(p)",
    ],
    answer: 1,
    explain: "calloc(count, elem_size) allocates AND zeroes every byte on the Heap, and free(p) releases that Heap block back to the system.",
  },
];
