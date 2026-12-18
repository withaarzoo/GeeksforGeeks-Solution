class Solution {
    shortestPath(adj, src, dest) {
        const V = adj.length;
        const INF = 1e18;
        const dist = new Array(V + 1).fill(INF);
        const pq = new MinPriorityQueue({ priority: x => x[0] });
        dist[src] = 0;
        pq.enqueue([0, src]);
        while (!pq.isEmpty()) {
            const [d, u] = pq.dequeue().element;
            if (d > dist[u]) continue;
            for (const e of adj[u - 1]) {
                const v = e[0], w = e[1];
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.enqueue([dist[v], v]);
                }
            }
        }
        if (dist[dest] === INF) return [-1];
        const rev = Array.from({ length: V + 1 }, () => []);
        for (let u = 1; u <= V; u++) {
            for (const e of adj[u - 1]) {
                const v = e[0], w = e[1];
                if (dist[u] + w === dist[v]) rev[v].push(u);
            }
        }
        const can = new Array(V + 1).fill(false);
        const q = [];
        can[dest] = true;
        q.push(dest);
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            for (const v of rev[u]) {
                if (!can[v]) {
                    can[v] = true;
                    q.push(v);
                }
            }
        }
        const path = [];
        let cur = src;
        path.push(src);
        while (cur !== dest) {
            let nxt = -1;
            for (const e of adj[cur - 1]) {
                const v = e[0], w = e[1];
                if (dist[cur] + w === dist[v] && can[v]) {
                    if (nxt === -1 || v < nxt) nxt = v;
                }
            }
            if (nxt === -1) return [-1];
            path.push(nxt);
            cur = nxt;
        }
        return path;
    }
}