import DB from './index.js';

// Scenario 1: Normal operations
console.log('--- Scenario 1: Normal operations ---');
DB.set('name', 'Alice');
DB.set('age', 30);
DB.show();
DB.del('age');
DB.show();

// Scenario 2: Simulate crash before writing to data.json
console.log('\n--- Scenario 2: Simulated crash ---');
DB.set('city', 'Lahore');
// Instead of writing to data.json, imagine crash occurs here.
// We'll just clear data and recover from WAL:
console.log('Simulating crash... clearing in-memory data');
const fs = await import('fs');
DB.show();  // Shows in-memory data before crash
// Clear in-memory data to simulate restart
DB.recover(); // Replay WAL to restore data after crash

// Scenario 3: Recovery after multiple operations
console.log('\n--- Scenario 3: Recovery after multiple operations ---');
DB.set('country', 'Pakistan');
DB.del('name');
DB.show();
// Clear in-memory data again
console.log('Simulating crash again...');
DB.recover();
DB.show();
