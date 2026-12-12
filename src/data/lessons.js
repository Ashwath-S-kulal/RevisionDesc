// ---------------------------------------------------------------------------
// Revision Desk — lesson data
// All topics are plain objects; the UI renders whatever shape you see below.
// Replace this file's content (or paste JSON via the Import button) with your
// own notes any time. Ids are stable, so revision statuses survive updates.
// ---------------------------------------------------------------------------

export const STATUS_ORDER = ['Unseen', 'Reviewing', 'Confident']

const sqlTrack = {
  id: 'sql',
  label: 'SQL',
  icon: 'sql',
  source: {
    label: 'Notes source · YouTube',
    url: 'https://www.youtube.com/watch?v=hlGoQC332VM',
  },
  modules: [
    {
      id: 'sql-databases',
      title: 'Databases',
      topics: [
        {
          id: 'sql-create-db',
          title: 'Create, use & drop a database',
          summary: 'Make the container, step inside, or throw it away.',
          concept:
            'A database is a container for your tables. You create it once, step into it with USE, and every command after that runs inside it. SHOW DATABASES lists what exists. IF NOT EXISTS keeps the command from erroring when it already exists; DROP removes it for good.',
          blocks: [
            {
              label: 'Create & use',
              code: `CREATE DATABASE college;
CREATE DATABASE IF NOT EXISTS college;

USE college;`,
            },
            {
              label: 'Inspect',
              code: `SHOW DATABASES;
SHOW TABLES;`,
            },
            {
              label: 'Delete',
              code: `DROP DATABASE college;
DROP DATABASE IF EXISTS college;
DROP TABLE students;`,
            },
          ],
          watchOut:
            'DROP runs immediately — no confirmation, no undo. Double-check the name before you press Enter.',
          takeaways: [
            'CREATE makes the container, USE steps into it.',
            'IF NOT EXISTS / IF EXISTS make a command safe to re-run.',
            'DROP is permanent — there is no recycle bin.',
          ],
        },
      ],
    },
    {
      id: 'sql-tables',
      title: 'Tables & types',
      topics: [
        {
          id: 'sql-create-table',
          title: 'Create a table & pick data types',
          summary: 'Define columns, types and rules in one CREATE TABLE.',
          concept:
            'A table is rows and columns. Each column gets a name, a data type, and optional constraints. CHAR is fixed-length text, VARCHAR is text up to a limit, INT holds whole numbers, DATE stores calendar dates. Pick the smallest type that fits — it saves space.',
          blocks: [
            {
              label: 'Create table',
              code: `CREATE TABLE student (
  rollno INT PRIMARY KEY,
  name   VARCHAR(50),
  marks  INT,
  city   VARCHAR(30),
  dob    DATE
);`,
            },
            {
              label: 'Common data types',
              code: `CHAR(10)      fixed text, always padded to 10
VARCHAR(50)   text up to 50
INT           whole number (±2.1 billion)
TINYINT       -128 to 127
BIGINT        very large whole number
BIT(2)        x-bit value, x from 1 to 64
FLOAT         decimal, up to ~23 digits
DOUBLE        decimal, 24 to 53 digits
BOOLEAN       0 or 1
DATE          'YYYY-MM-DD'   TIME 'HH:MM:SS'
YEAR          1901–2155
BLOB          binary data (images, files)`,
            },
            {
              label: 'Constraints',
              code: `age INT NOT NULL              -- a value is required
email VARCHAR(50) UNIQUE      -- no duplicates
salary INT DEFAULT 25000      -- used when you skip it
age INT CHECK (age >= 18)     -- rule must pass
PRIMARY KEY (id, name)        -- composite key
FOREIGN KEY (dept_id) REFERENCES dept(id)`,
            },
            {
              label: 'Unsigned',
              code: `age INT UNSIGNED   -- only 0 and positive numbers`,
            },
          ],
          watchOut:
            "CHAR(50) always takes 50 characters of space; VARCHAR(50) only takes what you store. And NULL means 'no value' — an empty string is not the same thing.",
          takeaways: [
            'Every column = name + type + optional constraint.',
            'VARCHAR for names and text, INT for counts, DATE for dates.',
            'Constraints are rules the database enforces for you.',
          ],
        },
        {
          id: 'sql-command-families',
          title: 'The five command families',
          summary: 'DDL, DQL, DML, DCL, TCL — what each letter does.',
          concept:
            'SQL commands sort into five families. DDL shapes structure, DQL reads data, DML changes data, DCL manages access, and TCL controls transactions. Knowing the family tells you how "dangerous" a command is before you run it.',
          blocks: [
            {
              label: 'Map',
              code: `DDL  structure   CREATE, ALTER, DROP, TRUNCATE
DQL  read        SELECT
DML  data        INSERT, UPDATE, DELETE
DCL  access      GRANT, REVOKE
TCL  transact    COMMIT, ROLLBACK, SAVEPOINT`,
            },
          ],
          takeaways: [
            'DDL changes the table, DML changes the rows.',
            'SELECT alone is DQL — everything else writes or configures.',
          ],
        },
      ],
    },
    {
      id: 'sql-dml',
      title: 'Insert & modify rows',
      topics: [
        {
          id: 'sql-insert-update-delete',
          title: 'INSERT, UPDATE & DELETE',
          summary: 'Add rows, change rows, remove rows.',
          concept:
            'INSERT adds new rows — one row or many in a single statement. UPDATE changes values in rows that match a WHERE condition. DELETE removes rows that match. TRUNCATE empties the whole table in one shot, faster than DELETE with no WHERE.',
          blocks: [
            {
              label: 'Insert',
              code: `-- one row
INSERT INTO student
VALUES (1, 'Asha', 92, 'Pune', '2005-04-11');

-- many rows, chosen columns
INSERT INTO student (rollno, name, city)
VALUES (2, 'Ravi', 'Delhi'), (3, 'Meera', 'Pune');`,
            },
            {
              label: 'Update',
              code: `UPDATE student
SET grade = 'O'
WHERE grade = 'A';`,
            },
            {
              label: 'Delete',
              code: `DELETE FROM student WHERE marks < 33;

TRUNCATE TABLE student;`,
            },
          ],
          watchOut:
            'UPDATE or DELETE without WHERE hits every row in the table. Write the WHERE first, then fill in the rest.',
          takeaways: [
            'Multi-row INSERT takes value groups separated by commas.',
            'UPDATE changes, DELETE removes, TRUNCATE wipes.',
            'No WHERE = the whole table is affected.',
          ],
        },
        {
          id: 'sql-alter',
          title: "ALTER — change a table's shape",
          summary: 'Rename, add, drop or retype columns after the fact.',
          concept:
            "ALTER TABLE edits structure without losing data. Use it to rename the table, add or drop a column, or change a column's type. CHANGE renames a column; MODIFY keeps the name and changes only the type.",
          blocks: [
            {
              label: 'Alter',
              code: `ALTER TABLE student RENAME TO learners;

ALTER TABLE student ADD COLUMN email VARCHAR(50);
ALTER TABLE student DROP COLUMN email;
ALTER TABLE student CHANGE name full_name VARCHAR(80);
ALTER TABLE student MODIFY name VARCHAR(80);`,
            },
          ],
          watchOut:
            'DROP COLUMN deletes the data in that column right away. CHANGE needs the new name AND the new type; MODIFY only changes the type.',
          takeaways: [
            'RENAME renames the table, CHANGE renames a column.',
            'ADD / DROP / MODIFY adjust columns in place.',
          ],
        },
      ],
    },
    {
      id: 'sql-reading',
      title: 'Reading data',
      topics: [
        {
          id: 'sql-select-where',
          title: 'SELECT & WHERE',
          summary: 'Pick columns, filter rows.',
          concept:
            'SELECT chooses columns, FROM chooses the table, WHERE keeps only rows that match a condition. * means every column. DISTINCT removes duplicate values from the result. LIMIT caps how many rows come back, and ORDER BY sorts them before LIMIT is applied.',
          blocks: [
            {
              label: 'Select',
              code: `SELECT * FROM student;
SELECT name, city FROM student;
SELECT DISTINCT city FROM student;`,
            },
            {
              label: 'Where',
              code: `SELECT * FROM student WHERE city = 'Pune';

SELECT name FROM student
WHERE marks >= 80 AND city = 'Pune';

SELECT * FROM student WHERE city IN ('Pune', 'Delhi');
SELECT * FROM student WHERE marks BETWEEN 60 AND 90;
SELECT * FROM student WHERE name LIKE 'A%';`,
            },
            {
              label: 'Sort & cap',
              code: `SELECT * FROM student ORDER BY marks DESC;
SELECT * FROM student ORDER BY marks ASC LIMIT 5;`,
            },
            {
              label: 'Operator cheat sheet',
              code: `Arithmetic:  +  -  *  /  %
Comparison:  =  !=  >  >=  <  <=
Logical:     AND  OR  NOT  IN  BETWEEN
             LIKE  ANY  ALL
Bitwise:     &  |`,
            },
          ],
          watchOut:
            "ORDER BY runs before LIMIT — sort first, then take the top N. LIKE 'A%' matches anything starting with A; % is any run of characters.",
          takeaways: [
            'SELECT → FROM → WHERE → ORDER BY → LIMIT.',
            'DISTINCT collapses duplicate values.',
            'BETWEEN includes both endpoints.',
          ],
        },
        {
          id: 'sql-group-by',
          title: 'Aggregates, GROUP BY & HAVING',
          summary: 'Roll rows up into counts, sums and averages.',
          concept:
            'Aggregate functions squash many rows into one number: COUNT counts, MAX and MIN find extremes, SUM adds, AVG averages. GROUP BY produces one result row per group. HAVING filters those groups after aggregation, the way WHERE filters rows before it.',
          blocks: [
            {
              label: 'Aggregate functions',
              code: `SELECT COUNT(name) FROM student;
SELECT MAX(marks), MIN(marks) FROM student;
SELECT SUM(marks), AVG(marks) FROM student;`,
            },
            {
              label: 'Group by',
              code: `SELECT city, COUNT(rollno)
FROM student
GROUP BY city;`,
            },
            {
              label: 'Having',
              code: `SELECT city, MAX(marks)
FROM student
GROUP BY city
HAVING MAX(marks) > 90;`,
            },
          ],
          watchOut:
            "WHERE filters rows before grouping; HAVING filters groups after. You can't use MAX() or COUNT() inside WHERE — that's what HAVING is for.",
          takeaways: [
            'Every non-aggregated column in SELECT must be in GROUP BY.',
            'WHERE = before grouping, HAVING = after.',
            'COUNT(*) counts rows; COUNT(col) skips NULLs.',
          ],
        },
      ],
    },
    {
      id: 'sql-joins',
      title: 'Joins',
      topics: [
        {
          id: 'sql-joins',
          title: 'JOINs',
          summary: 'Combine rows from two tables on a matching column.',
          concept:
            'A JOIN stitches two tables together row by row, matching on a shared column. INNER JOIN keeps only rows that match in both tables. LEFT JOIN keeps every row of the left table, filling gaps with NULL; RIGHT JOIN does the same for the right table. A full outer join in MySQL is a LEFT join UNION-ed with a RIGHT join. Exclusive joins add WHERE … IS NULL to keep only the unmatched rows.',
          blocks: [
            {
              label: 'Inner join',
              code: `SELECT *
FROM tableA
INNER JOIN tableB
  ON tableA.col = tableB.col;`,
            },
            {
              label: 'Left & right join',
              code: `SELECT *
FROM tableA
LEFT JOIN tableB
  ON tableA.col = tableB.col;

SELECT *
FROM tableA
RIGHT JOIN tableB
  ON tableA.col = tableB.col;`,
            },
            {
              label: 'Full join (MySQL trick)',
              code: `SELECT * FROM tableA LEFT JOIN tableB ON tableA.col = tableB.col
UNION
SELECT * FROM tableA RIGHT JOIN tableB ON tableA.col = tableB.col;`,
            },
            {
              label: 'Exclusive joins',
              code: `-- rows of A with no match in B
SELECT *
FROM tableA
LEFT JOIN tableB ON tableA.col = tableB.col
WHERE tableB.col IS NULL;

-- rows of B with no match in A
SELECT *
FROM tableA
RIGHT JOIN tableB ON tableA.col = tableB.col
WHERE tableA.col IS NULL;`,
            },
            {
              label: 'Self join',
              code: `SELECT a.name, b.name AS manager
FROM employee a
JOIN employee b ON a.manager_id = b.id;`,
            },
          ],
          watchOut:
            'Always qualify the ON columns with a table name or alias — two tables often both have an id column, and an unqualified match joins on the wrong thing.',
          takeaways: [
            'INNER = matches only; LEFT = all left rows + matches.',
            'IS NULL after a LEFT JOIN finds unmatched rows.',
            'A self join joins a table to itself through an alias.',
          ],
        },
        {
          id: 'sql-keys-cascade',
          title: 'Keys & cascading',
          summary: 'Primary keys identify rows; foreign keys link tables.',
          concept:
            'A primary key uniquely identifies each row — no duplicates, no NULLs. A foreign key in one table points to a primary key in another; that link is what makes a JOIN possible. ON DELETE CASCADE and ON UPDATE CASCADE tell MySQL to update the child rows automatically when the parent row changes or disappears.',
          blocks: [
            {
              label: 'Foreign key',
              code: `CREATE TABLE dept (
  id INT PRIMARY KEY,
  name VARCHAR(50)
);

CREATE TABLE teacher (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  dept_id INT,
  FOREIGN KEY (dept_id) REFERENCES dept(id)
);`,
            },
            {
              label: 'Cascade',
              code: `FOREIGN KEY (dept_id) REFERENCES dept(id)
  ON DELETE CASCADE
  ON UPDATE CASCADE`,
            },
          ],
          watchOut:
            'Without CASCADE, deleting a parent row that children still reference fails with an error. With CASCADE, deleting the department silently deletes all of its teachers.',
          takeaways: [
            'PRIMARY KEY = unique + not null.',
            'FOREIGN KEY = the link that JOINs ride on.',
            'CASCADE: a parent change flows to its children.',
          ],
        },
      ],
    },
    {
      id: 'sql-advanced',
      title: 'Set ops, subqueries & views',
      topics: [
        {
          id: 'sql-union-subquery-view',
          title: 'UNION, subqueries & views',
          summary: 'Stack result sets, nest queries, save a query by name.',
          concept:
            'UNION stacks two result sets and removes duplicates; UNION ALL keeps everything, duplicates included — and is faster. A subquery is a SELECT inside another query, usually feeding a WHERE condition. A view is a saved query with a name: query it like a table, and it always shows fresh data.',
          blocks: [
            {
              label: 'Union',
              code: `-- without duplicates
SELECT * FROM tableA
UNION
SELECT * FROM tableB;

-- with duplicates (faster)
SELECT * FROM tableA
UNION ALL
SELECT * FROM tableB;`,
            },
            {
              label: 'Subquery',
              code: `SELECT name, marks
FROM student
WHERE marks > (SELECT AVG(marks) FROM student);`,
            },
            {
              label: 'View',
              code: `CREATE VIEW toppers AS
SELECT rollno, name FROM student WHERE marks > 90;

SELECT * FROM toppers;`,
            },
          ],
          watchOut:
            'Both SELECTs in a UNION must return the same number and order of columns. Deduping costs a sort — on big data use UNION ALL unless you really need it.',
          takeaways: [
            'UNION dedups, UNION ALL keeps everything.',
            'The inner SELECT runs first; the outer query filters on it.',
            'A view stores the query, not the data.',
          ],
        },
      ],
    },
  ],
}

const gitTrack = {
  id: 'git',
  label: 'Git',
  icon: 'git',
  modules: [
    {
      id: 'git-snapshots',
      title: 'Snapshots',
      topics: [
        {
          id: 'git-init-commit',
          title: 'init, add & commit',
          summary: 'Turn a folder into a repo and save a snapshot.',
          concept:
            'git init turns the current folder into a Git repository. You edit files, git add stages exactly what you want to include, and git commit saves a snapshot with a message. git status shows what is changed, staged or untracked at any point.',
          blocks: [
            {
              label: 'Start',
              code: `git init
git status`,
            },
            {
              label: 'Stage & commit',
              code: `git add index.js      # stage one file
git add .             # stage everything
git commit -m "Add login form"`,
            },
            {
              label: 'Unstage',
              code: `git restore --staged .   # unstage, keep your edits`,
            },
            {
              label: 'Shell helpers (not git)',
              code: `touch notes.txt   # create an empty file
rm notes.txt      # delete a file`,
            },
          ],
          watchOut:
            'add stages, commit saves — a commit only contains what you staged. "git restore --staged ." unstages files but keeps every edit.',
          takeaways: [
            'Working dir → (add) → staging → (commit) → history.',
            'Write commit messages that say what changed and why.',
            'git status is always a safe thing to run.',
          ],
        },
        {
          id: 'git-log-diff',
          title: 'log & diff — read the history',
          summary: 'See what happened and what changed.',
          concept:
            'git log lists commits newest-first, each with its short ID. --graph draws the branch lines so you can see merges. git diff compares two commits line by line, or shows your unstaged changes when called without arguments.',
          blocks: [
            {
              label: 'Log',
              code: `git log
git log --graph`,
            },
            {
              label: 'Diff',
              code: `git diff                       # unstaged changes
git diff <commit1> <commit2>   # between two commits`,
            },
          ],
          takeaways: [
            'Every commit has a short ID — revert and diff use it.',
            '--graph makes branch history visible.',
          ],
        },
      ],
    },
    {
      id: 'git-branches',
      title: 'Branch & merge',
      topics: [
        {
          id: 'git-branch-merge',
          title: 'branch, checkout & merge',
          summary: 'Branch out, switch, and bring work back together.',
          concept:
            'A branch is a movable label on a line of commits. git branch creates one, git checkout switches to it, and commits made there stay separate until you merge. git merge brings another branch into your current branch. Rebase also applies commits but rewrites history into a straight line — keep it for your own branches.',
          blocks: [
            {
              label: 'Branch',
              code: `git branch feature-x      # create
git branch                # list all
git checkout feature-x    # switch to it`,
            },
            {
              label: 'Merge',
              code: `git checkout main
git merge feature-x`,
            },
            {
              label: 'Rebase',
              code: `git checkout feature-x
git rebase main`,
            },
            {
              label: 'Delete a branch',
              code: `git branch -d feature-x   # safe: refuses unmerged work
git branch -D feature-x   # force: deletes anyway`,
            },
          ],
          watchOut:
            '-d refuses to delete a branch with unmerged work; -D deletes it anyway. To merge, first checkout the branch you want to keep, then merge the other one in.',
          takeaways: [
            'branch creates the label, checkout moves you.',
            'Merge combines into your current branch.',
            'Rebase rewrites history — never rebase shared branches.',
          ],
        },
      ],
    },
    {
      id: 'git-remotes',
      title: 'Remotes',
      topics: [
        {
          id: 'git-remotes',
          title: 'push, pull, fetch & clone',
          summary: 'Link a cloud repo and move commits both ways.',
          concept:
            'A remote is a copy of your repo on GitHub or similar. git remote add origin links your local repo to it once. push sends your commits up, fetch downloads remote changes without touching your files, and pull fetches and merges in one step. clone copies a whole remote repo to your machine.',
          blocks: [
            {
              label: 'Link & push',
              code: `git remote add origin "<repository link>"

git push origin main
git push origin feature-x`,
            },
            {
              label: 'Get updates',
              code: `git fetch origin main    # download only
git pull origin main     # download + merge`,
            },
            {
              label: 'Clone',
              code: `git clone <link of repo to copy>`,
            },
          ],
          watchOut:
            'fetch is the safe look-before-you-leap command; pull changes your working files immediately. Push branches by name — origin main and origin feature-x are different targets.',
          takeaways: [
            'remote add links once; push and pull every day.',
            'fetch = download, pull = download + merge.',
            'Git pushes commits, not files — commit first.',
          ],
        },
      ],
    },
    {
      id: 'git-undo',
      title: 'Undo & rescue',
      topics: [
        {
          id: 'git-undo-reset',
          title: 'undo & reset',
          summary: 'Unstage, stash, or safely undo a commit.',
          concept:
            'Made a mistake? git restore --staged unstages files. git stash sweeps uncommitted work away for a moment and git stash pop brings it back. git revert <id> creates a new commit that undoes an old one — safe for shared history, because nothing is erased.',
          blocks: [
            {
              label: 'Stash',
              code: `git stash -u      # sweep it all, incl. untracked files
git stash pop     # bring the latest stash back`,
            },
            {
              label: 'Revert a commit',
              code: `git revert <commit-id>`,
            },
            {
              label: 'Unstage',
              code: `git restore --staged .`,
            },
          ],
          watchOut:
            'revert adds an undo commit on top — it does not delete history, and that is the point. stash pop restores only the most recent stash.',
          takeaways: [
            'Unstage is not delete: restore --staged keeps your edits.',
            'stash is a pocket for uncommitted work.',
            'revert = an undo you can safely share.',
          ],
        },
      ],
    },
  ],
}

const pythonTrack = {
  id: 'python',
  label: 'Python',
  icon: 'python',
  modules: [
    {
      id: 'python-data-structures',
      title: 'Data structures & built-ins',
      topics: [
        {
          id: 'python-data-structures-cheatsheet',
          title: 'Python Data Structures & Built-in Functions Cheatsheet',
          layout: 'cheatsheet',
          blocks: [
            {
              label: 'Cheatsheet',
              lang: 'text',
              code: `PYTHON DATA STRUCTURES & BUILT-IN FUNCTIONS CHEATSHEET
=====================================================


1. LIST (list)
--------------
Ordered, mutable, allows duplicates.

arr = [10, 20, 30, 20]

Common methods:
  arr.append(x)       Add x to the end
  arr.extend(items)   Add all items
  arr.insert(i, x)    Insert x at index i
  arr.remove(x)       Remove first occurrence
  arr.pop()           Remove and return last item
  arr.pop(i)          Remove and return item at index i
  arr.clear()         Remove all items
  arr.index(x)        Index of first occurrence
  arr.count(x)        Count occurrences
  arr.sort()          Sort in place
  arr.reverse()       Reverse in place
  arr.copy()          Shallow copy

Useful operations:
  arr[0]              First item
  arr[-1]             Last item
  arr[1:3]            Slice from index 1 up to (not including) 3
  arr[::-1]           Reversed copy
  x in arr            Membership test
  len(arr)            Number of items
  min(arr), max(arr), sum(arr)
  sorted(arr)         New sorted list; original unchanged

List comprehensions:
  squares = [x*x for x in range(5)]
  evens = [x for x in arr if x % 2 == 0]


2. STRING (str)
---------------
Ordered, immutable, allows repeated characters.

s = "hello world"

Common methods:
  s.lower()           Lowercase
  s.upper()           Uppercase
  s.capitalize()      Capitalize first character
  s.title()           Title case
  s.strip()            Remove whitespace at both ends
  s.lstrip()           Remove leading whitespace
  s.rstrip()           Remove trailing whitespace
  s.replace(old, new) Replace occurrences
  s.split()           Split on whitespace (returns a list)
  "-".join(items)     Join strings with "-"
  s.find(sub)         First index, or -1 if not found
  s.count(sub)        Count occurrences
  s.startswith(x)     Check prefix
  s.endswith(x)       Check suffix
  s.isdigit()         Check if all characters are digits
  s.isalpha()         Check if all characters are letters
  s.isalnum()         Check if all characters are letters/digits

Useful operations:
  s[0]                First character
  s[-1]               Last character
  s[1:4]              Slice
  s[::-1]             Reverse string
  sub in s            Substring membership
  len(s)              Length
  list(s)             Convert to list of characters
  f"Name: {name}"     Formatted string


3. SET (set)
------------
Unordered collection of unique, hashable elements; mutable.

a = {1, 2, 3}
b = {3, 4, 5}

Common methods:
  a.add(x)            Add one item
  a.update(items)     Add multiple items
  a.remove(x)          Remove x; raises KeyError if absent
  a.discard(x)         Remove x if present; no error if absent
  a.pop()             Remove and return an arbitrary item
  a.clear()           Remove all items
  a.copy()            Shallow copy

Set operations:
  a | b               Union
  a & b               Intersection
  a - b               Difference (in a, not b)
  a ^ b               Symmetric difference (in exactly one)
  a.issubset(b)       Is a subset of b?
  a.issuperset(b)     Is a superset of b?
  a.isdisjoint(b)     Do they have no common elements?

DSA patterns:
  unique = list(set(arr))   Remove duplicates (does not preserve order)
  seen = set()
  for x in arr:
      if x in seen:
          print("Duplicate")
      seen.add(x)


4. TUPLE (tuple)
----------------
Ordered, immutable, allows duplicates.

t = (10, 20, 30, 20)

Methods:
  t.count(x)          Count occurrences
  t.index(x)          Index of first occurrence

Operations:
  t[0], t[-1], t[1:3]
  len(t), min(t), max(t), sum(t)
  single = (10,)      One-item tuple needs a trailing comma
  x, y, z = (1, 2, 3) Unpacking
  x, y = y, x         Swap values


5. DICTIONARY (dict) — HASH MAP
-------------------------------
Stores key-value pairs. Keys must be hashable. Preserves insertion order.

d = {"name": "Alex", "age": 25}

Common methods:
  d.get(key)          Get value; returns None if missing
  d.get(key, default) Get value or default
  d.keys()            View of keys
  d.values()          View of values
  d.items()           View of (key, value) pairs
  d.update(other)     Add/update entries
  d.pop(key)          Remove key and return its value
  d.popitem()         Remove and return last inserted pair
  d.setdefault(k, v)  Get k; if absent, insert k with value v
  d.clear()           Remove all entries
  d.copy()            Shallow copy

Operations:
  d["name"]           Access value (KeyError if missing)
  d["city"] = "NY"    Insert or update
  "name" in d         Check whether key exists
  del d["age"]        Delete key
  len(d)              Number of key-value pairs

Looping:
  for key in d:
      print(key)
  for value in d.values():
      print(value)
  for key, value in d.items():
      print(key, value)

Frequency counter:
  freq = {}
  for x in arr:
      freq[x] = freq.get(x, 0) + 1

Dictionary comprehension:
  squares = {x: x*x for x in range(5)}


6. BUILT-IN FUNCTIONS
---------------------
  len(x)              Number of items
  sum(x)              Sum of numeric items
  min(x), max(x)      Smallest/largest item
  sorted(x)           Return a new sorted list
  reversed(x)         Reverse iterator
  enumerate(x)        Iterator of (index, value)
  zip(a, b)           Pair items from iterables
  range(n)            Integers from 0 to n-1
  any(x)              True if at least one item is truthy
  all(x)              True if all items are truthy
  map(fn, x)          Apply function to each item
  filter(fn, x)       Keep items where fn(item) is truthy
  abs(x)              Absolute value
  round(x)            Round number
  type(x)             Get type
  isinstance(x, T)    Check type
  ord(c)              Character to Unicode code point
  chr(n)              Unicode code point to character

Examples:
  list(enumerate(["a", "b"]))       -> [(0, "a"), (1, "b")]
  list(zip([1, 2], ["a", "b"]))     -> [(1, "a"), (2, "b")]
  any([False, True])                -> True
  all([True, True])                 -> True
  list(map(lambda x: x*2, [1, 2]))  -> [2, 4]
  list(filter(lambda x: x > 2, [1, 3])) -> [3]


7. STACK AND QUEUE
------------------
Stack = LIFO (last in, first out), using a list:
  stack = []
  stack.append(10)    Push
  stack.append(20)
  stack.pop()         Pop -> 20
  stack[-1]           Peek

Queue = FIFO (first in, first out), use collections.deque:
  from collections import deque
  q = deque()
  q.append(10)        Enqueue at right
  q.append(20)
  q.popleft()         Dequeue from left -> 10
  q[0]                Front item


8. COLLECTIONS MODULE
---------------------
  from collections import Counter, defaultdict, deque

Counter:
  counts = Counter([1, 2, 2, 3, 3, 3])
  counts[2]                  -> 2
  counts.most_common(1)      -> [(3, 3)]

defaultdict:
  freq = defaultdict(int)
  freq[10] += 1              Starts missing values at 0

  groups = defaultdict(list)
  groups["even"].append(2)   Starts missing values as []

deque:
  from collections import deque
  q = deque([1, 2])
  q.append(3)
  q.appendleft(0)
  q.pop()
  q.popleft()


9. TIME COMPLEXITY (AVERAGE CASE)
---------------------------------
Operation                 List       Set        Dict
Access by index            O(1)       N/A        N/A
Search / membership        O(n)       O(1)*      O(1)*
Append / add               O(1)*      O(1)*      O(1)*
Insert at beginning        O(n)       N/A        N/A
Delete by value/key        O(n)       O(1)*      O(1)*
Sort                       O(n log n) N/A       N/A

* Set/dict operations are average O(1); worst case can be O(n).
  List append is amortized O(1). List membership is O(n).


10. QUICK DSA ONE-LINERS
------------------------
  arr[::-1]                         Reverse a list/string
  sorted(arr, reverse=True)         Sort descending
  list(set(arr))                    Remove duplicates; order not guaranteed
  Counter(arr)                      Count frequencies
  Counter(arr).most_common(1)       Most frequent item
  Counter("banana")                 Character frequencies
  d1 | d2                           Merge dictionaries (Python 3.9+)
  list("hello")                     String to character list
  "".join(["a", "b", "c"])          List of strings to one string
  [x for row in matrix for x in row] Flatten one level
  for i, x in enumerate(arr):       Index and value
      ...
  for a, b in zip(arr1, arr2):     Iterate in pairs
      ...
  s == s[::-1]                      Palindrome check
  freq[x] = freq.get(x, 0) + 1     Frequency update


11. WHICH DATA STRUCTURE SHOULD I USE?
--------------------------------------
Need                                      Use
Ordered collection; duplicates allowed    List
Text manipulation                         String
Unique elements / fast membership         Set
Immutable ordered collection              Tuple
Key-value lookup                          Dictionary
LIFO                                       Stack
FIFO                                       Queue / deque
Frequency counting                        Counter
Grouping values by key                    defaultdict(list)


DSA STUDY ORDER
---------------
1. Lists and strings
2. Dictionaries and sets
3. Stacks and queues
4. Tuples
5. Counter and defaultdict
6. Sorting, searching, and built-in functions

END`,
            },
          ],
        },
      ],
    },
  ],
}

export const defaultLessons = {
  version: 1,
  tracks: [sqlTrack, gitTrack, pythonTrack],
}

// Flat helpers used across the UI -------------------------------------------

export function trackTopics(track) {
  return track.modules.flatMap((m) => m.topics.map((t) => ({ module: m, topic: t })))
}

export function topicHaystack(topic) {
  return [
    topic.title,
    topic.summary,
    topic.concept,
    ...(topic.blocks || []).flatMap((b) => [b.label, b.code]),
    topic.watchOut || '',
    ...(topic.takeaways || []),
  ]
    .join(' ')
    .toLowerCase()
}
