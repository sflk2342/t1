/**
 * Test file containing deliberate Lint Errors, Runtime/Logic Bugs, and Syntax Errors
 * Designed for testing static analysis tools (ESLint, JSHint, TypeScript/Babel parsers, CI linters)
 */

// 1. LINT ERRORS (Detectable by ESLint / standard static linters)
var legacyGlobalVar = "Should use const or let (no-var)";
const unusedVariable = 42; // no-unused-vars

function lintViolations(a, b, a) { // no-dupe-args (also a syntax error in strict mode)
  if (a == "10") { // eqeqeq: Expected '===' and instead saw '=='
    console.log("Loose equality used") // semi: Missing semicolon
  }

  let unreachableCheck = true;
  if (unreachableCheck) {
    return a + b;
    console.log("This line is unreachable"); // no-unreachable
  }

  // no-undef: Referencing an undeclared variable
  undeclaredHelperFunction(a);

  // no-constant-condition
  if (true) {
    // no-empty: Empty block statement
  }
}

// 2. RUNTIME / TYPE ERRORS (Detectable by static type checkers or execution)
function runtimeIssues() {
  const userProfile = null;
  // TypeError: Cannot read properties of null
  console.log(userProfile.name);

  const constantValue = 100;
  // TypeError / Lint (no-const-assign): Assignment to constant variable
  constantValue = 200;

  // ReferenceError: Cannot access before initialization (Temporal Dead Zone)
  console.log(tdzVar);
  let tdzVar = "initialized too late";
}

// 3. SYNTAX ERRORS (Detectable immediately by any JS parser / AST builder)
function brokenSyntax(param1, param2 { // SyntaxError: Missing ')' after argument list
  const brokenObject = {
    keyOne: "value1"
    keyTwo: "value2", // SyntaxError: Unexpected identifier (missing comma)
  };

  const unclosedString = "This string is never closed;

  if (param1 > 5 { // SyntaxError: Unexpected token '{'
    return brokenObject;
  // Missing closing brace '}' for function brokenSyntax
