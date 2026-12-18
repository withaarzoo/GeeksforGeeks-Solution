class Solution {
    public ArrayList<Integer> shortestPath(ArrayList<ArrayList<ArrayList<Integer>>> adj,
                                           int src, int dest) {
        int V = adj.size();
        long INF = (long) 1e18;
        long[] dist = new long[V + 1];
        Arrays.fill(dist, INF);
        PriorityQueue<long[]> pq = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        dist[src] = 0;
        pq.offer(new long[]{0, src});
        while (!pq.isEmpty()) {
            long[] top = pq.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;
            for (ArrayList<Integer> e : adj.get(u - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[v] > dist[u] + w) {
                    dist[v] = dist[u] + w;
                    pq.offer(new long[]{dist[v], v});
                }
            }
        }
        if (dist[dest] == INF) {
            ArrayList<Integer> res = new ArrayList<>();
            res.add(-1);
            return res;
        }
        ArrayList<ArrayList<Integer>> rev = new ArrayList<>();
        for (int i = 0; i <= V; i++) rev.add(new ArrayList<>());
        for (int u = 1; u <= V; u++) {
            for (ArrayList<Integer> e : adj.get(u - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[u] + w == dist[v]) rev.get(v).add(u);
            }
        }
        boolean[] can = new boolean[V + 1];
        Queue<Integer> q = new LinkedList<>();
        can[dest] = true;
        q.offer(dest);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : rev.get(u)) {
                if (!can[v]) {
                    can[v] = true;
                    q.offer(v);
                }
            }
        }
        ArrayList<Integer> path = new ArrayList<>();
        int cur = src;
        path.add(src);
        while (cur != dest) {
            int nxt = -1;
            for (ArrayList<Integer> e : adj.get(cur - 1)) {
                int v = e.get(0), w = e.get(1);
                if (dist[cur] + w == dist[v] && can[v]) {
                    if (nxt == -1 || v < nxt) nxt = v;
                }
            }
            if (nxt == -1) {
                ArrayList<Integer> res = new ArrayList<>();
                res.add(-1);
                return res;
            }
            path.add(nxt);
            cur = nxt;
        }
        return path;
    }
}