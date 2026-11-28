/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {boolean}
 */

class Solution {
    checkPath(adj, u, v) {
        const n = adj.length;
        const vis = new Array(n).fill(false);
        const q = [];
        q.push(u);
        vis[u] = true;
        while (q.length > 0) {
            const curr = q.shift();
            if (curr === v) return true;
            for (const nei of adj[curr]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    q.push(nei);
                }
            }
        }
        return false;
    }
}