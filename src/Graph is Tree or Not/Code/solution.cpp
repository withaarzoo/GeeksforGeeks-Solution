class Solution {
  public:
    bool isTree(int V, vector<vector<int>> &edges) {
        vector<int> parent(V), rank(V, 0);
        for (int i = 0; i < V; i++) parent[i] = i;
        
        auto find = [&](int x) {
            while (parent[x] != x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        
        for (auto &e : edges) {
            int u = e[0], v = e[1];
            if (u == v) return false;
            int pu = find(u), pv = find(v);
            if (pu == pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        int root = find(0);
        for (int i = 1; i < V; i++) {
            if (find(i) != root) return false;
        }
        return true;
    }
};