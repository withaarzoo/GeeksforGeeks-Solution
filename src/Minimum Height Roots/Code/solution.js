/**
 * @param {number[][]} adj
 * @returns {number[]}
 */

class Solution {
    minHeightRoot(adj) {
        const n = adj.length;
        if (n === 1) return [0];
        const deg = new Array(n);
        for (let i = 0; i < n; i++) deg[i] = adj[i].length;
        const q = [];
        for (let i = 0; i < n; i++) if (deg[i] === 1) q.push(i);
        let remaining = n;
        while (remaining > 2) {
            const sz = q.length;
            remaining -= sz;
            for (let i = 0; i < sz; i++) {
                const u = q.shift();
                for (const v of adj[u]) {
                    if (--deg[v] === 1) q.push(v);
                }
            }
        }
        return q;
    }
}