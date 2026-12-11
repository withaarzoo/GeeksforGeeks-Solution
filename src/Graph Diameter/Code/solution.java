class Solution {
    public int diameter(ArrayList<ArrayList<Integer>> adj) {
        int n = adj.size();
        int[] res = bfs(adj, 0, n);
        res = bfs(adj, res[0], n);
        return res[1];
    }
    private int[] bfs(ArrayList<ArrayList<Integer>> adj, int start, int n) {
        int[] dist = new int[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        q.add(start);
        dist[start] = 0;
        int far = start;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (dist[v] == -1) {
                    dist[v] = dist[u] + 1;
                    q.add(v);
                    if (dist[v] > dist[far]) far = v;
                }
            }
        }
        return new int[]{far, dist[far]};
    }
}