---
title: Swiss Tables, Explained with One Lookup
date: 2026-12-25
summary: A visual, beginner-friendly walkthrough of Swiss Table layout, H1/H2 filtering, and full-key checks.
category: Engineering
tags: [data structures, hash tables, performance]
draft: false
---

A Swiss Table is a hash table that stores entries in an array and checks nearby slots in groups. During lookup, it uses the key’s hash in three steps:

- **H1 chooses where to start.** It selects the first group of nearby slots to inspect.
- **H2 filters possible matches.** It is a short fingerprint stored in each occupied slot’s control byte. A different H2 lets the table skip that slot without reading its full key.
- **The full key confirms a match.** Equal H2 values only make a slot a candidate; the table still compares the complete key.

This group filter can reduce full-key reads and comparisons, especially when keys are long or expensive to compare.

### How one hash becomes H1 and H2

First compute a hash for the key. Conceptually, H1 and H2 come from different parts of that hash result; they are not two values where one determines the other. For example, the Go blog explains a 64-bit hash split into the upper 57 bits (H1) and lower 7 bits (H2). H1 is then mapped to a starting group, while H2 is kept as a short fingerprint for the slot's control byte. The exact hash function, bit split, and group mapping can vary by implementation.

## Two ways to handle collisions

A hash function maps a key to a location. Different keys can land at the same location; that is a collision. Separate chaining and open addressing handle collisions differently.

![Separate chaining keeps bucket-linked nodes; Swiss Tables scan adjacent slots and their H2 control bytes.](/articles/swiss-table-layout.svg "Two collision-handling layouts")

In separate chaining, a bucket points to nodes. Colliding entries join that bucket's chain, and lookup follows pointers and checks keys one by one. Nodes may be scattered in memory.

In a Swiss Table, entries live in the table's slot array. The implementation scans a group of adjacent slots together. A group is somewhat like a bucket because it narrows lookup to a region of the table, but the two are not the same: a traditional bucket points to a chain of nodes, while a Swiss Table group contains several slots, each of which can hold one key. H1 selects the first group to inspect; probing may continue to other groups. A group is not reserved for keys that collide, and colliding entries are not guaranteed to sit next to one another.

## Follow one lookup: find `011`

Assume the example hash result for `011` is split so H1 maps to group 5 and H2 is 42. These values are illustrative; implementations choose their own hash and split.

![H1 selects group 5, H2 filters with 42, and full-key checks distinguish 110 from 011.](/articles/swiss-table-lookup.svg "A Swiss Table lookup, step by step")

1. **H1 chooses where to start.** It selects the starting slot group.
2. **H2 filters the group.** Each occupied slot's control byte stores a short H2 fingerprint. A tag different from 42 rules out that slot, so lookup can skip its full key.
3. **Full-key comparison confirms a match.** Two slots can share H2=42. Compare the first candidate, `110`: it differs from `011`. Compare the next candidate, `011`: it matches.
4. **Probe again if needed.** If no candidate matches, follow the probe sequence to another group. An empty slot can prove the key is absent; a deleted slot (a tombstone) cannot safely end the search.

### What is a control byte?

It is a small piece of metadata beside a slot. It records whether that slot is empty, deleted, or occupied. For an occupied slot, it also stores H2. In Abseil Swiss Tables, H2 uses 7 bits. H2 is a fingerprint from the key's hash, not the key itself; matching fingerprints still require full-key equality.

## Why check a short fingerprint first?

For a long key, reading and comparing the full key can cost more than checking a tiny tag. Swiss Tables scan compact control bytes together, often with SIMD (one CPU instruction applied to multiple values). Different H2 values reject slots cheaply; matching H2 values identify candidates for full-key comparison.

This does not add a full comparison for every key. It uses a cheap group filter to avoid many potentially more expensive key reads and comparisons. Values are not used to confirm a key: the value is what lookup returns, and distinct keys can have the same value.

## Chaining vs. Swiss Table

| | Separate chaining | Swiss Table |
| --- | --- | --- |
| Where entries live | Nodes linked from buckets | Slots in the table array |
| Collision lookup | Follow a node chain | Probe groups of adjacent slots |
| First check | Full key, node by node | Control-byte state and H2 fingerprint |
| Memory access | Nodes may be scattered | Slot metadata is compact and nearby |
| Deletion | Unlink a node | Keep a tombstone so probing can continue |
| Address stability | Depends on the node container | Flat containers may move entries during growth |

**In one sentence:** a chained table follows a bucket's linked nodes; a Swiss Table probes adjacent slots in groups, filters with H2, then confirms candidates with full-key equality.

Swiss Tables are not automatically faster for every workload. Results depend on the implementation, key size, load factor, hash quality, and whether your code needs stable element addresses.

## Further reading

- [Faster Go maps with Swiss Tables — The Go Blog](https://go.dev/blog/swisstable): explains open addressing, grouped slots, H1/H2 fingerprints, and how Go 1.24 applies the design to maps.
- [How Go 1.24’s Swiss Tables saved us hundreds of gigabytes — Datadog Engineering](https://www.datadoghq.com/blog/engineering/go-swiss-tables/): a production case study of map memory usage, profiling, and workload-specific savings. Its results depend on Datadog’s data and workload; they are not a universal benchmark.
