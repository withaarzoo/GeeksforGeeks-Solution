/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    countEdges(adj) {
        let total = 0;
        for (let list of adj) {
            total += list.length;
        }
        return total / 2;
    }
}
