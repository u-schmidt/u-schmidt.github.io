---
title: Why I'm building my own database
description: It started with LiteDB and a simple wish. Then I found out how little I knew about pages, logs and indexes.
date: 2026-12-01
tags: [rust, databases]
draft: true
---

<p class="draft">Sample draft, written from the trunkdb README to show the reading mode. The real post would be in your own words.</p>

The first time I used a document database, it changed how I thought about data. Not everything has to be relational. Not everything needs a schema, a migration and three joins before you can store an object.

In .NET I had LiteDB for that: one file, no server, you hand it an object and get it back later. When I started writing more Rust, I missed exactly that. So I decided to build it myself.

## A small wish that got bigger

The goal at first was modest: open a file, get collections of documents, and let any type that serde can handle be a document. This is what it looks like today:

```rust
let db = Database::open("app.trunkdb")?;
let users = db.collection::<User>("users");
let id = users.insert(ada)?;
```

Behind those three lines sit a page layer, a write-ahead log so a crash never leaves a broken file, indexes on nested fields and array elements, and a query planner. I did not plan any of that at the start. Each piece arrived when the one before it was not enough.

## Writing it down as I go

The one habit that kept the project sane: every step is a numbered section in a spec, with the reasons for the decision and the measurements behind it. When I come back to a part months later, I don't have to guess why it is the way it is.

This series is about those steps, including the ones I got wrong the first time.
