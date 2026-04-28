// --- Course Data ---
export const coursesData = [
  {
    id: 'c-programming',
    name: "C Programming Language",
    image: "/assets/C_Programming_Language.svg.png",
    description: "Master the fundamentals of procedural programming.",
    category: "Systems",
    level: "Beginner",
    duration: "8 weeks",
    lessons: 42,
    rating: 4.8,
    students: 3241,
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: 'css-tailwind',
    name: "CSS3 & Tailwind",
    image: "/assets/CSS3_logo_and_wordmark.svg.png",
    description: "Design beautiful, modern, and responsive UIs quickly.",
    category: "Frontend",
    level: "Beginner",
    duration: "5 weeks",
    lessons: 28,
    rating: 4.7,
    students: 5102,
    color: "from-purple-600 to-pink-500",
  },
  {
    id: 'html5',
    name: "HTML5",
    image: "/assets/html.png",
    description: "Build the foundational structure of any web application.",
    category: "Frontend",
    level: "Beginner",
    duration: "3 weeks",
    lessons: 18,
    rating: 4.6,
    students: 7832,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 'cpp',
    name: "C++",
    image: "/assets/ISO_C++_Logo.svg.png",
    description: "Learn high-performance programming and system development.",
    category: "Systems",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 55,
    rating: 4.7,
    students: 2891,
    color: "from-blue-700 to-indigo-600",
  },
  {
    id: 'java',
    name: "Java",
    image: "/assets/java.png",
    description: "Develop enterprise-level applications and robust backend systems.",
    category: "Backend",
    level: "Intermediate",
    duration: "12 weeks",
    lessons: 60,
    rating: 4.8,
    students: 4521,
    color: "from-red-600 to-orange-500",
  },
  {
    id: 'jquery',
    name: "jQuery",
    image: "/assets/jquery.png",
    description: "Simplify DOM manipulation and asynchronous JavaScript.",
    category: "Frontend",
    level: "Beginner",
    duration: "4 weeks",
    lessons: 22,
    rating: 4.4,
    students: 3104,
    color: "from-blue-500 to-cyan-400",
  },
  {
    id: 'javascript',
    name: "JavaScript (ES6+)",
    image: "/assets/js.png",
    description: "The essential language for all modern web development.",
    category: "Frontend",
    level: "Beginner",
    duration: "10 weeks",
    lessons: 50,
    rating: 4.9,
    students: 9234,
    color: "from-yellow-500 to-amber-400",
  },
  {
    id: 'nodejs',
    name: "Node.js",
    image: "/assets/Node.js_logo.svg.png",
    description: "Build scalable server-side applications with JavaScript.",
    category: "Backend",
    level: "Intermediate",
    duration: "8 weeks",
    lessons: 40,
    rating: 4.8,
    students: 5678,
    color: "from-green-600 to-emerald-500",
  },
  {
    id: 'python',
    name: "Python",
    image: "/assets/py.png",
    description: "Explore data science, machine learning, and automation scripts.",
    category: "Backend",
    level: "Beginner",
    duration: "9 weeks",
    lessons: 46,
    rating: 4.9,
    students: 11203,
    color: "from-blue-500 to-yellow-500",
  },
  {
    id: 'react',
    name: "React",
    image: "/assets/react.png",
    description: "Build fast, interactive user interfaces with reusable components.",
    category: "Frontend",
    level: "Intermediate",
    duration: "10 weeks",
    lessons: 52,
    rating: 4.9,
    students: 8901,
    color: "from-cyan-500 to-blue-500",
  },
];

export const categories = ['All', 'Frontend', 'Backend', 'Systems'];
export const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

// --- Static Course Outlines ---
export const staticCourseDetails = {
  "C Programming Language": `# C Programming Language: From Basics to System Mastery

## Course Goal
This comprehensive course equips you with fundamental skills of procedural programming and deep knowledge of memory management.

## Module 1: Fundamentals and Basic Control Flow (Basic)
- **Introduction to C:** History, key features, compilation process.
- **Data Types & Variables:** Basic types and type modifiers.
- **Operators:** Arithmetic, relational, logical, and bitwise operators.
- **Control Flow:** Conditional statements and loops.

## Module 2: Functions and Modular Programming (Intermediate)
- **Functions:** Defining, declaring, and calling functions.
- **Scope and Storage Classes:** Local, global, and static variables.
- **Arrays:** One-dimensional arrays and strings as character arrays.

## Module 3: Pointers and Memory Management (Advanced Core)
- **Pointers:** Memory addresses, pointer declaration, and dereferencing.
- **Pointer Arithmetic:** Operations on pointers and array indexing.
- **Dynamic Memory Allocation:** Using \`malloc()\`, \`calloc()\`, \`realloc()\`, and \`free()\`.

## Module 4: Structures, Unions, and File I/O (Application)
- **Structures (\`struct\`):** Defining custom, composite data types.
- **Unions:** Storing different data types in the same memory location.
- **File Handling:** Standard library functions for file I/O.

## Module 5: Advanced C Topics (Mastery)
- **Preprocessing:** Macros and conditional compilation.
- **Linked Lists:** Singly-linked lists using pointers and structs.
- **Debugging:** Common debugging practices and tools.`,

  "JavaScript (ES6+)": `# JavaScript (ES6+): Modern Web Development

## Course Goal
Learn modern JavaScript from the ground up, focusing on ES6+ features, asynchronous programming, and best practices.

## Module 1: Core Syntax and DOM Manipulation (Basic)
- **Variables & Data Types:** \`let\`, \`const\`, primitives vs. objects.
- **Functions:** Declarations, expressions, scope rules.
- **The DOM:** Selecting elements, changing content, and handling basic events.

## Module 2: ES6+ Features and Asynchronous JS (Intermediate)
- **Modern Features:** Arrow functions, destructuring, spread/rest operators.
- **Classes and Prototypes:** OOP concepts in JavaScript.
- **Asynchronous Programming:** Callbacks, Promises, and \`async/await\`.

## Module 3: Functional Programming and Array Methods
- **Array Iteration:** Mastering \`.map()\`, \`.filter()\`, \`.reduce()\`.
- **Scope and Closures:** Deep dive into closures.
- **Modules:** Using \`import\` and \`export\`.

## Module 4: Error Handling and Tooling (Advanced)
- **Error Handling:** Using \`try...catch\` blocks.
- **Debugging:** Browser developer tools.
- **API Interaction:** Fetch API and JSON.

## Module 5: Introduction to Frameworks (Mastery Bridge)
- **Modern Concepts:** State management and component-based architecture.
- **Project:** Building a single-page application.`,

  "React": `# React: Building Component-Based UIs

## Course Goal
Become proficient in building scalable and performant UIs using React, functional components, and modern hooks.

## Module 1: React Fundamentals (Basic)
- **JSX:** HTML-like syntax in JavaScript.
- **Components:** Functional components, rendering, component tree.
- **Props:** Passing data down the hierarchy.
- **Basic State:** Using \`useState\` for local component state.

## Module 2: The Core Hooks (Intermediate)
- **\`useEffect\`:** Managing side effects.
- **Lifecycle Methods:** Understanding when effects run.
- **Conditional Rendering and Lists:** Rendering with keys.

## Module 3: Advanced State and Context
- **\`useReducer\`:** Complex state management patterns.
- **Context API:** Global state without prop drilling.
- **Routing:** Multi-page applications.

## Module 4: Performance and Optimization
- **Performance Hooks:** \`useMemo\` and \`useCallback\`.
- **Custom Hooks:** Creating reusable logic.
- **Data Flow:** Unidirectional data flow and immutability.

## Module 5: Integration and Tooling
- **Styling:** Integrating Tailwind CSS.
- **Testing Concepts:** Introduction to unit testing.
- **Project:** Building a fully functional task tracker.`,

  "Python": `# Python: Programming, Data Science & Automation

## Course Goal
Complete journey through Python's syntax, data structures, and practical applications.

## Module 1: Python Basics
- **Setup:** Python and virtual environments.
- **Syntax and Variables:** Basic data types.
- **Control Flow:** if/elif/else, loops.

## Module 2: Functions and Advanced Data Structures
- **Functions:** Parameters, return values, and scope.
- **Data Structures:** Dictionaries and Sets.
- **File I/O and Error Handling.**

## Module 3: Object-Oriented Programming (OOP)
- **Classes and Objects:** Constructors and methods.
- **OOP Principles:** Inheritance, encapsulation, polymorphism.
- **Modules and Packages.**

## Module 4: External Libraries and Automation
- **Web Scraping:** Beautiful Soup.
- **Data Analysis:** NumPy and Pandas.
- **Automation:** Scripts for file manipulation.

## Module 5: Practical Applications
- **Project:** CLI utility or data pipeline.
- **Best Practices:** PEP 8 and documentation.`,

  "CSS3 & Tailwind": `# CSS3 & Tailwind: Modern UI Design

## Module 1: Fundamentals
- CSS Selectors, Box Model, and Cascade.
- Basic Typography and Color.

## Module 2: Layout
- **Flexbox Mastery:** Single-axis layouts.
- **CSS Grid:** Sophisticated 2D layouts.
- Responsive Design principles.

## Module 3: Tailwind CSS
- Utility-first concept and core classes.
- Responsive prefixes and custom configurations.

## Module 4: Advanced Styling
- Transitions, Animations, and Transformations.
- Pseudo-classes and Pseudo-elements.

## Module 5: Projects
- Building a complex responsive landing page.`,

  "HTML5": `# HTML5: The Foundation of the Web

## Module 1: Structure
- HTML Document Structure and DOCTYPE.
- Semantic Tags (\`header\`, \`main\`, \`section\`, \`footer\`).

## Module 2: Forms
- Input Types, Attributes, and Validation.
- Submitting data to a server.

## Module 3: Media & Connectivity
- Embedding Images, Audio, and Video.
- Hyperlinks and navigation.

## Module 4: Accessibility
- ARIA roles and semantic structure.
- Keyboard navigation principles.

## Module 5: Project
- Structuring a complete, multi-page website.`,

  "C++": `# C++: Performance and Object-Oriented Systems

## Module 1: Basics and Syntax
- C++ vs. C, Compilation model, I/O streams.

## Module 2: OOP Core
- Classes, Objects, Constructors, and Destructors.

## Module 3: Advanced OOP
- Inheritance, Polymorphism, and Virtual functions.

## Module 4: Resource Management
- RAII and operator overloading.

## Module 5: Standard Template Library (STL)
- Algorithms, Iterators, and Containers.`,

  "Java": `# Java: Enterprise and Backend Development

## Module 1: Core Java
- JVM, JDK, JRE concepts and data types.

## Module 2: Object-Oriented Programming
- Classes, Inheritance, Interfaces, and Abstraction.

## Module 3: Collections and Exceptions
- Java Collections Framework (List, Set, Map).

## Module 4: I/O and Threads
- File streams and Multithreading.

## Module 5: Advanced Topics
- Lambda Expressions and JDBC.`,

  "jQuery": `# jQuery: Simplifying DOM Manipulation

## Module 1: Fundamentals
- Including jQuery, selectors, DOM Ready.

## Module 2: Manipulation
- Changing HTML content and DOM traversal.

## Module 3: Events & AJAX
- Event handling and AJAX calls.

## Module 4: Animations
- Built-in animation effects.

## Module 5: Migration Path
- Modern vanilla JavaScript equivalents.`,

  "Node.js": `# Node.js: Server-Side JavaScript

## Module 1: Introduction
- Node.js architecture and event loop, npm.

## Module 2: Asynchronous Core
- require vs import, File System module.

## Module 3: Web Servers (Express)
- Setting up Express, routing, and middleware.

## Module 4: Data & Databases
- REST API design and database integration.

## Module 5: Deployment
- Authentication concepts and production setup.`,
};

// --- Quiz Data ---
export const quizData = {
  "javascript": [
    { q: "What does `typeof null` return in JavaScript?", options: ["null", "undefined", "object", "boolean"], answer: 2 },
    { q: "Which method adds an element to the end of an array?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
    { q: "What is the output of `2 + '2'` in JavaScript?", options: ["4", "22", "NaN", "Error"], answer: 1 },
    { q: "Which keyword creates a block-scoped variable?", options: ["var", "let", "function", "global"], answer: 1 },
    { q: "What does the `===` operator check?", options: ["Value only", "Type only", "Value and type", "Reference"], answer: 2 },
  ],
  "react": [
    { q: "What hook is used to manage local component state?", options: ["useEffect", "useState", "useContext", "useRef"], answer: 1 },
    { q: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JS Export", "JavaScript Express"], answer: 0 },
    { q: "When does useEffect run by default?", options: ["Only on mount", "Only on unmount", "After every render", "Never automatically"], answer: 2 },
    { q: "What is the purpose of the `key` prop in lists?", options: ["Styling", "Performance & reconciliation", "Routing", "State management"], answer: 1 },
    { q: "What is the correct way to update state based on previous state?", options: ["setState(state + 1)", "setState(prev => prev + 1)", "state = state + 1", "state++"], answer: 1 },
  ],
  "python": [
    { q: "Which keyword is used to define a function in Python?", options: ["function", "def", "fn", "method"], answer: 1 },
    { q: "What is the output of `len('hello')`?", options: ["4", "5", "6", "Error"], answer: 1 },
    { q: "How do you create a list in Python?", options: ["(1, 2, 3)", "[1, 2, 3]", "{1, 2, 3}", "<1, 2, 3>"], answer: 1 },
    { q: "Which operator is used for floor division?", options: ["/", "//", "%", "**"], answer: 1 },
    { q: "What does `range(5)` produce?", options: ["[1,2,3,4,5]", "[0,1,2,3,4]", "[0,1,2,3,4,5]", "[1,2,3,4]"], answer: 1 },
  ],
};

// --- Leaderboard Data (sample) ---
export const sampleLeaderboard = [
  { rank: 1, name: "Alex Chen", points: 4820, badges: 12, avatar: "AC" },
  { rank: 2, name: "Sarah Kim", points: 4350, badges: 10, avatar: "SK" },
  { rank: 3, name: "Raj Patel", points: 3980, badges: 9, avatar: "RP" },
  { rank: 4, name: "Maria Gomez", points: 3640, badges: 8, avatar: "MG" },
  { rank: 5, name: "James Liu", points: 3210, badges: 7, avatar: "JL" },
  { rank: 6, name: "Priya Singh", points: 2890, badges: 6, avatar: "PS" },
  { rank: 7, name: "Tom Wright", points: 2560, badges: 5, avatar: "TW" },
  { rank: 8, name: "Nina Okafor", points: 2100, badges: 4, avatar: "NO" },
];
