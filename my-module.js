/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */
function mergeTimeRanges(ranges, threshold) {
  if (!ranges || ranges.length <= 1) {
    return ranges || [];
  }

  const sortedRanges = [...ranges].sort((a, b) => a[0] - b[0]);
  const mergedRanges = [];
  let currentMerge = [...sortedRanges[0]];

  for (let i = 1; i < sortedRanges.length; i++) {
    const nextRange = sortedRanges[i];
    const [currentStart, currentEnd] = currentMerge;
    const [nextStart, nextEnd] = nextRange;
    
    const gap = nextStart - currentEnd;
    
    if (nextStart <= currentEnd || (gap > 0 && gap <= threshold)) {
      currentMerge[1] = Math.max(currentEnd, nextEnd);
    } else {
      mergedRanges.push(currentMerge);
      currentMerge = [...nextRange];
    }
  }

  mergedRanges.push(currentMerge);
  return mergedRanges;
}

module.exports = {
  mergeTimeRanges
};

