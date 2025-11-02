# Time Range Merger

A Node.js module that merges discontinuous time ranges within a given threshold.

## Overview

This module provides functionality to merge overlapping or nearby time ranges. Ranges are represented as `[start, end]` where start is inclusive and end is exclusive. The module merges ranges that either:
- Overlap or touch
- Are separated by gaps smaller than a specified threshold

## Installation

No external dependencies required. Simply copy `my-module.js` to your project.

## Usage

```javascript
const module = require('./my-module.js');

const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];

const threshold = 200;

const merged = module.mergeTimeRanges(ranges, threshold);
console.log(merged);
// Output: [[1000, 2000], [2500, 4100], [8000, 9500]]
```

## API

### mergeTimeRanges(ranges, threshold)

Merges discontinuous time ranges within a given threshold.

**Parameters:**
- `ranges` (Array<[number, number]>): Array of [start, end) ranges (unsorted, may overlap)
- `threshold` (number): Max gap (in ms) allowed between ranges to still be merged

**Returns:**
- Array<[number, number]>: Sorted, non-overlapping merged ranges

## Examples

### Example 1: Merging overlapping and nearby ranges

```javascript
const ranges = [
  [1000, 2000],
  [2500, 4000],
  [3900, 4100],
  [8000, 9000],
  [9050, 9500]
];
const threshold = 200;

// Output: [[1000, 2000], [2500, 4100], [8000, 9500]]
```

### Example 2: Gaps too large to merge

```javascript
const ranges = [[0, 10], [15, 20], [25, 30]];
const threshold = 4;

// Output: [[0, 10], [15, 20], [25, 30]]
```

### Example 3: Small gaps, all merged

```javascript
const ranges = [[0, 10], [12, 15], [17, 25], [27, 35]];
const threshold = 3;

// Output: [[0, 35]]
```

## Algorithm

The implementation:
1. Sorts all ranges by their start time
2. Iterates through sorted ranges
3. Merges ranges that overlap, touch, or have gaps ≤ threshold
4. Returns the merged result

**Time Complexity:** O(n log n) due to sorting
**Space Complexity:** O(n) for the output array

## License

ISC

