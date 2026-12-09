class Solution {
    public int findMinCycle(ArrayList<ArrayList<ArrayList<Integer>>> adj) {
        int n = adj.size();
        int ans = Integer.MAX_VALUE;
        ArrayList<int[]> edges = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            for (ArrayList<Integer> p : adj.get(u)) {
                int v = p.get(0), w = p.get(1);
                if (u < v) edges.add(new int[]{u, v, w});
            }
        }
        for (int[] e : edges) {
            int u = e[0], v = e[1], w = e[2];
            int[] dist = new int[n];
            Arrays.fill(dist, Integer.MAX_VALUE);
            dist[u] = 0;
            PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
            pq.offer(new int[]{0, u});
            while (!pq.isEmpty()) {
                int[] cur = pq.poll();
                int d = cur[0], curr = cur[1];
                if (d > dist[curr]) continue;
                for (ArrayList<Integer> p : adj.get(curr)) {
                    int next = p.get(0), wt = p.get(1);
                    if ((curr == u && next == v) || (curr == v && next == u)) continue;
                    if (dist[next] > dist[curr] + wt) {
                        dist[next] = dist[curr] + wt;
                        pq.offer(new int[]{dist[next], next});
                    }
                }
            }
            if (dist[v] != Integer.MAX_VALUE) ans = Math.min(ans, dist[v] + w);
        }
        return ans;
    }
}