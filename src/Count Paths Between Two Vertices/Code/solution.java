class Solution {
    public int countPaths(ArrayList<ArrayList<Integer>> adj, int u, int v) {
        int n = adj.size();
        int[] indegree = new int[n];
        for (int i = 0; i < n; i++) {
            for (int nei : adj.get(i)) {
                indegree[nei]++;
            }
        }
        Queue<Integer> q = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.add(i);
        }
        ArrayList<Integer> topo = new ArrayList<>();
        while (!q.isEmpty()) {
            int node = q.poll();
            topo.add(node);
            for (int nei : adj.get(node)) {
                indegree[nei]--;
                if (indegree[nei] == 0) q.add(nei);
            }
        }
        int MOD = 1000000007;
        long[] dp = new long[n];
        dp[u] = 1;
        for (int node : topo) {
            for (int nei : adj.get(node)) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return (int) dp[v];
    }
}