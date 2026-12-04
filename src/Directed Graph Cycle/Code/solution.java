class Solution {
    public boolean isCyclic(ArrayList<ArrayList<Integer>> adj) {
        int V = adj.size();
        boolean[] visited = new boolean[V];
        boolean[] recStack = new boolean[V];
        
        for(int i = 0; i < V; i++) {
            if(!visited[i]) {
                if(dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    private boolean dfs(int node, ArrayList<ArrayList<Integer>> adj, boolean[] visited, boolean[] recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(int neighbour : adj.get(node)) {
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
}