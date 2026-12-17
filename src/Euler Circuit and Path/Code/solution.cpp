class Solution {
  public:
    int isEulerCircuit(vector<vector<int>>& adj) {
        int n = adj.size();
        vector<int> deg(n);
        int odd = 0, start = -1;
        for (int i = 0; i < n; i++) {
            deg[i] = adj[i].size();
            if (deg[i] & 1) odd++;
            if (deg[i] > 0) start = i;
        }
        if (odd > 2) return 0;
        if (start == -1) return 2;
        vector<bool> vis(n, false);
        stack<int> st;
        st.push(start);
        vis[start] = true;
        while (!st.empty()) {
            int u = st.top(); st.pop();
            for (int v : adj[u]) {
                if (!vis[v]) {
                    vis[v] = true;
                    st.push(v);
                }
            }
        }
        for (int i = 0; i < n; i++) {
            if (deg[i] > 0 && !vis[i]) return 0;
        }
        return odd == 0 ? 2 : 1;
    }
};