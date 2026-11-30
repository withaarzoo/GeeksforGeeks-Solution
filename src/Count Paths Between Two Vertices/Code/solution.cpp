class Solution {
  public:
    int countPaths(vector<vector<int>> &adj, int u, int v) {
        int n = adj.size();
        vector<int> indegree(n, 0);
        for (int i = 0; i < n; i++) {
            for (int nei : adj[i]) {
                indegree[nei]++;
            }
        }
        queue<int> q;
        for (int i = 0; i < n; i++) {
            if (indegree[i] == 0) q.push(i);
        }
        vector<int> topo;
        while (!q.empty()) {
            int node = q.front();
            q.pop();
            topo.push_back(node);
            for (int nei : adj[node]) {
                indegree[nei]--;
                if (indegree[nei] == 0) q.push(nei);
            }
        }
        const int MOD = 1e9 + 7;
        vector<long long> dp(n, 0);
        dp[u] = 1;
        for (int node : topo) {
            for (int nei : adj[node]) {
                dp[nei] = (dp[nei] + dp[node]) % MOD;
            }
        }
        return dp[v];
    }
};