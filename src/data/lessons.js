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
DATE          'YYYY-MM-DD'   
TIME          'HH:MM:SS'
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
              code: `DDL (Data Definition Language)      – Structure: CREATE, ALTER, DROP, TRUNCATE
DQL (Data Query Language)           – Read: SELECT
DML (Data Manipulation Language)    – Data: INSERT, UPDATE, DELETE
DCL (Data Control Language)         – Access: GRANT, REVOKE
TCL (Transaction Control Language)  – Transaction: COMMIT, ROLLBACK, SAVEPOINT`,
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

const mongoTrack = {
  id: 'mongodb',
  label: 'MongoDB',
  icon: 'mongodb',
  modules: [
    {
      id: 'mongo-shell',
      title: 'Shell & databases',
      topics: [
        {
          id: 'mongo-shell-databases',
          title: 'mongosh, databases & collections',
          summary: 'Connect, switch databases, and inspect or remove collections.',
          concept:
            'mongosh is MongoDB’s interactive shell. use selects a database (and creates it when data is first written), while show commands inspect databases and collections. Collection operations are performed through the current db object.',
          blocks: [
            {
              label: 'Connect & inspect',
              code: `mongosh "mongodb://localhost:27017" // connect to the local MongoDB server
show dbs // display all databases
use school // switch to the school database
db // display the current database
show collections // display collections in the current database`,
            },
            {
              label: 'Create & remove collections',
              code: `db.createCollection("students") // create a students collection
db.students.drop() // remove the students collection
db.dropDatabase() // remove the current database`,
            },
          ],
          watchOut:
            'use school selects a database but does not necessarily create it yet. A database appears after it contains data or a collection.',
          takeaways: [
            'show dbs and show collections inspect the current server and database.',
            'The db variable refers to the currently selected database.',
            'dropDatabase() and drop() permanently remove data.',
          ],
        },
      ],
    },
    {
      id: 'mongo-documents',
      title: 'Documents & CRUD',
      topics: [
        {
          id: 'mongo-insert',
          title: 'Insert documents',
          summary: 'Add one document or a batch to a collection.',
          concept:
            'MongoDB stores BSON documents inside collections. insertOne adds a document and insertMany adds an array of documents. MongoDB generates an _id when one is not supplied.',
          blocks: [
            {
              label: 'Insert one',
              code: `db.students.insertOne({ // add one student document
  name: "Asha",
  age: 20,
  city: "Pune",
  marks: 92
})`,
            },
            {
              label: 'Insert many',
              code: `db.students.insertMany([ // add several student documents
  { name: "Ravi", age: 21, city: "Delhi", marks: 81 },
  { name: "Meera", age: 19, city: "Pune", marks: 95 }
])`,
            },
          ],
          watchOut:
            'Every document in a collection should have a unique _id. MongoDB creates one automatically if you omit it.',
          takeaways: [
            'Documents are JSON-like objects with field-value pairs.',
            'insertMany takes an array of documents.',
            '_id uniquely identifies each document.',
          ],
        },
        {
          id: 'mongo-find',
          title: 'Find, filter & project',
          summary: 'Query documents with conditions, operators, and selected fields.',
          concept:
            'find returns all matching documents and findOne returns a single match. Query filters use field-value pairs and comparison or logical operators. The optional projection selects which fields appear in the results.',
          blocks: [
            {
              label: 'Find documents',
              code: `db.students.find() // list all student documents
db.students.findOne({ name: "Asha" }) // find one student by name
db.students.find({ city: "Pune" }) // find students in Pune`,
            },
            {
              label: 'Comparison & logical operators',
              code: `db.students.find({ marks: { $gte: 80 } }) // find marks of 80 or higher
db.students.find({ age: { $gt: 18, $lte: 21 } }) // find ages greater than 18 and up to 21
db.students.find({ city: { $in: ["Pune", "Delhi"] } }) // match either city
db.students.find({ // find students matching either condition
  $or: [{ marks: { $gte: 90 } }, { city: "Delhi" }]
})`,
            },
            {
              label: 'Nested fields, arrays & projection',
              code: `db.students.find({ "address.city": "Pune" }) // match a nested field
db.students.find({ skills: "JavaScript" }) // find documents whose skills array contains JavaScript
db.students.find({ marks: { $exists: true } }) // find documents that have a marks field
db.students.find({ city: "Pune" }, { name: 1, marks: 1, _id: 0 }) // return only name and marks`,
            },
          ],
          watchOut:
            'In a projection, include fields with 1 or exclude with 0; do not mix the two except for _id. Use dot notation in quotes for nested fields.',
          takeaways: [
            '$gt, $gte, $lt, $lte, $ne, and $in are common comparison operators.',
            '$and, $or, and $not combine conditions.',
            'Projection controls returned fields; it does not change stored documents.',
          ],
        },
        {
          id: 'mongo-update-delete',
          title: 'Update, replace & delete',
          summary: 'Change selected fields, replace a document, or remove matches.',
          concept:
            'updateOne changes the first matching document and updateMany changes all matches. Update operators such as $set and $inc target fields without replacing the whole document. deleteOne and deleteMany remove matching documents.',
          blocks: [
            {
              label: 'Update fields',
              code: `db.students.updateOne( // update one matching student
  { name: "Asha" },
  { $set: { city: "Mumbai" }, $inc: { marks: 2 } }
)

db.students.updateMany( // update every student in Pune
  { city: "Pune" },
  { $set: { active: true } }
)`,
            },
            {
              label: 'Common update operators',
              code: `db.students.updateOne({ name: "Asha" }, { $unset: { temporary: "" } }) // remove a field
db.students.updateOne({ name: "Asha" }, { $push: { skills: "SQL" } }) // append a value to an array
db.students.updateOne({ name: "Asha" }, { $addToSet: { skills: "SQL" } }) // add only if not present
db.students.updateOne({ name: "Asha" }, { $pull: { skills: "Old skill" } }) // remove a matching array value`,
            },
            {
              label: 'Replace, upsert & delete',
              code: `db.students.replaceOne( // replace one matching document
  { name: "Ravi" },
  { name: "Ravi", age: 22, city: "Delhi" }
)

db.students.updateOne( // insert a document if no match exists
  { name: "New student" },
  { $set: { age: 18 } },
  { upsert: true }
)

db.students.deleteOne({ name: "Ravi" }) // delete one matching student
db.students.deleteMany({ active: false }) // delete all inactive students`,
            },
          ],
          watchOut:
            'An update without an update operator can replace the full document. Always check the filter before updateMany or deleteMany; an empty filter matches every document.',
          takeaways: [
            '$set changes fields, $inc adjusts numbers, and $unset removes fields.',
            '$addToSet avoids duplicate array values; $push allows them.',
            'replaceOne replaces the document contents (except its _id).',
          ],
        },
      ],
    },
    {
      id: 'mongo-results',
      title: 'Sort & shape results',
      topics: [
        {
          id: 'mongo-sort-limit',
          title: 'Sort, limit & count',
          summary: 'Order query results and return only the number of records you need.',
          concept:
            'Cursor methods shape find results. sort uses 1 for ascending and -1 for descending order. limit caps the number of returned documents, skip moves past the first results, and countDocuments counts matches.',
          blocks: [
            {
              label: 'Sort & limit',
              code: `db.students.find().sort({ marks: -1 }) // sort by marks, highest first
db.students.find().sort({ city: 1, marks: -1 }).limit(5) // show five sorted results
db.students.find().skip(10).limit(10) // skip ten and return the next ten`,
            },
            {
              label: 'Count & distinct',
              code: `db.students.countDocuments({ city: "Pune" }) // count students in Pune
db.students.countDocuments({}) // count all students
db.students.distinct("city") // list unique city values`,
            },
          ],
          watchOut:
            'For stable pagination, sort by a field that uniquely orders results, such as _id, before using skip and limit.',
          takeaways: [
            'sort({ field: 1 }) is ascending; -1 is descending.',
            'limit sets a maximum result count; skip omits initial results.',
            'countDocuments(filter) counts documents matching the filter.',
          ],
        },
      ],
    },
    {
      id: 'mongo-aggregation',
      title: 'Aggregation',
      topics: [
        {
          id: 'mongo-aggregation-pipeline',
          title: 'Aggregation pipeline',
          summary: 'Filter, group, reshape, and join data in ordered stages.',
          concept:
            'An aggregation pipeline passes documents through ordered stages. $match filters, $group summarizes, $project reshapes, and $sort orders results. Each stage receives the output of the stage before it.',
          blocks: [
            {
              label: 'Filter, group & sort',
              code: `db.students.aggregate([ // group active students by city
  { $match: { active: true } }, // keep active students
  {
    $group: {
      _id: "$city",
      studentCount: { $sum: 1 },
      averageMarks: { $avg: "$marks" }
    }
  }, // calculate totals and average marks per city
  { $sort: { averageMarks: -1 } } // sort highest average first
])`,
            },
            {
              label: 'Project & unwind arrays',
              code: `db.students.aggregate([ // return selected fields
  { $project: { name: 1, percentage: "$marks", _id: 0 } } // choose output fields
])

db.students.aggregate([ // count each skill across student documents
  { $unwind: "$skills" }, // create one pipeline item per skill
  { $group: { _id: "$skills", studentCount: { $sum: 1 } } } // count each skill
])`,
            },
            {
              label: 'Join collections with $lookup',
              code: `db.students.aggregate([ // combine students with their course documents
  {
    $lookup: {
      from: "courses",
      localField: "courseId",
      foreignField: "_id",
      as: "course" // store matching courses in this field
    } // match courseId with the course document's _id
  }
])`,
            },
          ],
          watchOut:
            'In $group, _id is the grouping key. Aggregation stages run in order, so filter early with $match when possible.',
          takeaways: [
            '$match filters and $group aggregates.',
            '$project reshapes output; $unwind creates one result per array item.',
            '$lookup combines documents from another collection.',
          ],
        },
      ],
    },
    {
      id: 'mongo-indexes',
      title: 'Indexes & performance',
      topics: [
        {
          id: 'mongo-indexes',
          title: 'Create, inspect & remove indexes',
          summary: 'Speed up common queries and enforce uniqueness.',
          concept:
            'Indexes help MongoDB find documents without scanning every document in a collection. They improve reads but take storage and add work to writes. Use explain to inspect how a query runs.',
          blocks: [
            {
              label: 'Create indexes',
              code: `db.students.createIndex({ email: 1 }, { unique: true }) // index email and require unique values
db.students.createIndex({ city: 1, marks: -1 }) // index city and marks for common queries`,
            },
            {
              label: 'Inspect & remove indexes',
              code: `db.students.getIndexes() // list indexes on students
db.students.dropIndex("city_1_marks_-1") // remove the named index
db.students.dropIndexes() // remove all non-_id indexes`,
            },
            {
              label: 'Explain a query',
              code: `db.students.find({ email: "asha@example.com" }) // inspect the query plan and execution stats
  .explain("executionStats")`,
            },
          ],
          watchOut:
            'A unique index cannot be created if existing documents already contain duplicate values for that field.',
          takeaways: [
            '1 creates an ascending index; -1 creates a descending index.',
            'Unique indexes reject duplicate indexed values.',
            'Indexes trade additional storage and write cost for faster reads.',
          ],
        },
      ],
    },
    {
      id: 'mongo-schema',
      title: 'Data modeling & validation',
      topics: [
        {
          id: 'mongo-validation',
          title: 'Schema validation',
          summary: 'Require fields and types while keeping documents flexible.',
          concept:
            'MongoDB collections are flexible by default, but collection validation can enforce required fields and BSON types. This keeps malformed documents from entering the collection without requiring a rigid relational schema.',
          blocks: [
            {
              label: 'Create a validated collection',
              code: `db.createCollection("products", { // create a collection with validation rules
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "price"],
      properties: {
        name: { bsonType: "string" },
        price: { bsonType: "number", minimum: 0 },
        inStock: { bsonType: "bool" }
      }
    }
  }
})`,
            },
            {
              label: 'Update an existing validator',
              code: `db.runCommand({ // add validation rules to an existing collection
  collMod: "products",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["name", "price"],
      properties: {
        name: { bsonType: "string" },
        price: { bsonType: "number" }
      }
    }
  }
})`,
            },
          ],
          takeaways: [
            'Use bsonType to validate MongoDB-specific BSON types.',
            'required lists fields that every document must contain.',
            'Validation complements good document modeling.',
          ],
        },
      ],
    },
    {
      id: 'mongo-transactions',
      title: 'Transactions & tools',
      topics: [
        {
          id: 'mongo-transactions',
          title: 'Transactions, import & backup',
          summary: 'Group writes atomically and move data with MongoDB tools.',
          concept:
            'Transactions group multiple operations so they commit or abort together. Multi-document transactions require a replica set or sharded cluster. mongoimport, mongoexport, mongodump, and mongorestore are command-line tools run outside mongosh.',
          blocks: [
            {
              label: 'Transaction in mongosh',
              code: `const session = db.getMongo().startSession() // start a database session
const sessionDb = session.getDatabase("school") // select the database for this transaction

session.withTransaction(() => { // commit these operations together or abort them
  sessionDb.accounts.updateOne( // subtract from Asha's balance
    { name: "Asha" },
    { $inc: { balance: -100 } }
  )
  sessionDb.accounts.updateOne( // add to Ravi's balance
    { name: "Ravi" },
    { $inc: { balance: 100 } }
  )
})

session.endSession() // close the session`,
            },
            {
              label: 'Import & export JSON',
              lang: 'text',
              code: `mongoimport --db school --collection students --file students.json --jsonArray # import a JSON array
mongoexport --db school --collection students --out students.json --jsonArray # export as a JSON array`,
            },
            {
              label: 'Backup & restore',
              lang: 'text',
              code: `mongodump --db school --out ./backup # back up the school database
mongorestore --db school ./backup/school # restore the school database backup`,
            },
          ],
          watchOut:
            'Transactions need a replica set or sharded deployment; they are not supported on a standalone server. Import and backup commands run in your terminal, not at the mongosh prompt.',
          takeaways: [
            'A transaction commits all its operations or aborts them together.',
            'Always end a manually started session after use.',
            'mongoimport/export and mongodump/restore are external CLI tools.',
          ],
        },
      ],
    },
  ],
}

export const defaultLessons = {
  version: 1,
  tracks: [sqlTrack, gitTrack, mongoTrack],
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
