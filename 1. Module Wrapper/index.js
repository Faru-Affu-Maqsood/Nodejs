// ============================================
// MODULE WRAPPER DEMONSTRATION
// ============================================

console.log('\n=== 1. Inspecting Module.wrapper ===');
const Module = require('module');
console.log('Module.wrapper (the wrapper Node uses):');
console.log(Module.wrapper);

console.log('\n=== 2. Top-level scope inside this module ===');
// Inside a module, the wrapper provides 5 special values:
console.log('1. exports:', typeof exports);
console.log('2. require:', typeof require);
console.log('3. module:', typeof module);
console.log('4. __filename:', __filename);
console.log('5. __dirname:', __dirname);

console.log('\n=== 3. Relationship: this, exports, and module.exports ===');
console.log('this === module.exports:', this === module.exports);
console.log('exports === module.exports:', exports === module.exports);
// Note: If you do `exports = something` later, it breaks the link!

console.log('\n=== 4. Module-scoped variables (not global) ===');
const secret = 'This is module-scoped';
var moduleVar = 'Also module-scoped';
console.log('secret:', secret);
console.log('global.secret:', global.secret); // undefined!
console.log('moduleVar:', moduleVar);
console.log('global.moduleVar:', global.moduleVar); // undefined!

console.log('\n=== 5. What global IS still available ===');
console.log('global:', typeof global);
console.log('process:', typeof process);
console.log('console:', typeof console);

console.log('\n=== 6. Module object details ===');
console.log('module.id:', module.id);
console.log('module.filename:', module.filename);
console.log('module.loaded:', module.loaded);
console.log('module.parent:', module.parent);
console.log('module.children:', module.children);

console.log('\n=== 7. Test: importing greet.js ===');
const greet = require('./greet.js');
console.log('greet module exports:', greet);
