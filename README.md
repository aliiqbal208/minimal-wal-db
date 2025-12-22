# minimal-wal-db

A minimalist key-value database with Write-Ahead Logging (WAL) in Node.js. Learn how databases survive crashes!

## 🎯 Why This Exists

Ever wondered how databases don't lose your data when they crash? **Write-Ahead Logging (WAL)** is the answer. This project implements the same technique used by PostgreSQL, SQLite, and Redis.

**The Concept:**
1. 📝 Log every operation **before** executing it
2. 💥 If crash occurs, replay the log to recover
3. ✅ No data loss, guaranteed durability

## 🚀 Quick Start

```bash
npm test
```

## 📖 How It Works

```javascript
// 1. Write to WAL first
writeWAL('set', 'name', 'Alice');

// 2. Then apply to data
data['name'] = 'Alice';

// 3. On crash, replay WAL
recover(); // Restores everything!
```

**Operations:**
- `set(key, value)` - Store data
- `del(key)` - Delete data
- `show()` - Display data
- `recover()` - Replay WAL after crash

## 💡 Example

```javascript
import DB from './index.js';

DB.set('name', 'Alice');
DB.set('age', 30);
DB.show();  // { name: 'Alice', age: 30 }

// Crash happens...
DB.recover();  // All data restored!
```

## 🎓 What You'll Learn

- Database durability (the "D" in ACID)
- Why operations are logged before execution
- Crash recovery mechanisms
- Foundation of PostgreSQL WAL, SQLite journals, Redis AOF

## 🚧 Limitations

Educational project - intentionally simplified:
- No transactions or concurrency
- Synchronous I/O
- No log compaction
- Minimal error handling

## 📚 Further Reading

- [PostgreSQL WAL](https://www.postgresql.org/docs/current/wal-intro.html)
- [SQLite WAL](https://www.sqlite.org/wal.html)
- [Database Internals Book](https://www.databass.dev/)

---

**Built to learn, not for production.** 🎯
