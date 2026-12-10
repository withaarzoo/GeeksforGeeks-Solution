/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    shortCycle(adj) {
        let n = adj.length;
        let ans = Infinity;
        for (let start = 0; start < n; start++) {
            let dist = new Array(n).fill(-1);
            let parent = new Array(n).fill(-1);
            let q = [];
            dist[start] = 0;
            q.push(start);
            while (q.length > 0) {
                let u = q.shift();
                for (let v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        q.push(v);
                    } else if (parent[u] !== v) {
                        ans = Math.min(ans, dist[u] + dist[v] + 1);
                    }
                }
            }
        }
        return ans === Infinity ? -1 : ans;
    }
}