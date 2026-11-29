class Solution {
    public int minEdges(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        if (u == v) return 0;
        int[] dist = new int[n];
        boolean[] vis = new boolean[n];
        Arrays.fill(dist, -1);
        Queue<Integer> q = new LinkedList<>();
        q.add(u);
        vis[u] = true;
        dist[u] = 0;
        while (!q.isEmpty()) {
            int node = q.poll();
            for (int nei : adj.get(node)) {
                if (!vis[nei]) {
                    vis[nei] = true;
                    dist[nei] = dist[node] + 1;
                    if (nei == v) return dist[nei];
                    q.add(nei);
                }
            }
        }
        return -1;
    }
}