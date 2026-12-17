/**
 * @param {number[][]} adj
 * @param {number} x
 * @return {number}
 */

class Solution {
    nodeLevel(adj, x) {
        let n = adj.length;
        if (x >= n) return -1;
        let dist = new Array(n).fill(-1);
        let q = [];
        dist[0] = 0;
        q.push(0);
        while (q.length > 0) {
            let u = q.shift();
            if (u === x) return dist[u];
            for (let v of adj[u]) {
                if (dist[v] === -1) {
                    dist[v] = dist[u] + 1;
                    q.push(v);
                }
            }
        }
        return -1;
    }
}