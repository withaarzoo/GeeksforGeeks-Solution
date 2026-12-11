/**
 * @param {number[][]} adj
 * @returns {number}
 */

class Solution {
    diameter(adj) {
        const n = adj.length;
        const bfs = (start) => {
            const dist = new Array(n).fill(-1);
            const q = [start];
            dist[start] = 0;
            let far = start;
            let head = 0;
            while (head < q.length) {
                const u = q[head++];
                for (const v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        q.push(v);
                        if (dist[v] > dist[far]) far = v;
                    }
                }
            }
            return [far, dist[far]];
        };
        const p1 = bfs(0);
        const p2 = bfs(p1[0]);
        return p2[1];
    }
}