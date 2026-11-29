/**
 * @param {number[][]} adj
 * @param {number} u
 * @param {number} v
 * @returns {number}
 */

class Solution {
    minEdges(adj, u, v) {
        const n = adj.length;
        if (u === v) return 0;
        const dist = new Array(n).fill(-1);
        const vis = new Array(n).fill(false);
        const q = [];
        q.push(u);
        vis[u] = true;
        dist[u] = 0;
        while (q.length > 0) {
            const node = q.shift();
            for (const nei of adj[node]) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei === v) return dist[nei];
                    q.push(nei);
                }
            }
        }
        return -1;
    }
}