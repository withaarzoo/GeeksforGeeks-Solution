class Solution {
  public:
    bool isCyclic(vector<vector<int>>& adj) {
        int V = adj.size();
        vector<bool> visited(V, false);
        vector<bool> recStack(V, false);
        
        for(int i = 0; i < V; i++) {
            if(!visited[i]) {
                if(dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
  private:
    bool dfs(int node, vector<vector<int>>& adj, vector<bool>& visited, vector<bool>& recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(int neighbour : adj[node]) {
            if(!visited[neighbour]) {
                if(dfs(neighbour, adj, visited, recStack)) {
                    return true;
                }
            }
            else if(recStack[neighbour]) {
                return true;
            }
        }
        
        recStack[node] = false;
        return false;
    }
};