/**
 * @param {number[][][]} adj
 * @return {number}
 */

class Solution {
    findMinCycle(adj) {
        const n = adj.length;
        let ans = Infinity;
        const edges = [];
        for (let u = 0; u < n; u++) {
            for (const p of adj[u]) {
                const v = p[0], w = p[1];
                if (u < v) edges.push([u, v, w]);
            }
        }
        for (const [u, v, w] of edges) {
            const dist = new Array(n).fill(Infinity);
            dist[u] = 0;
            const pq = new MinPriorityQueue({priority: x => x[0]});
            pq.enqueue([0, u]);
            while (!pq.isEmpty()) {
                const [d, curr] = pq.dequeue().element;
                if (d > dist[curr]) continue;
                for (const p of adj[curr]) {
                    const next = p[0], wt = p[1];
                    if ((curr === u && next === v) || (curr === v && next === u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.enqueue([dist[next], next]);
                    }
                }
            }
            if (dist[v] !== Infinity) ans = Math.min(ans, dist[v] + w);
        }
        return ans;
    }
}