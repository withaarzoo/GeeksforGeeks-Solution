/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
    isCyclic(adj) {
        const V = adj.length;
        const visited = new Array(V).fill(false);
        const recStack = new Array(V).fill(false);
        
        for(let i = 0; i < V; i++) {
            if(!visited[i]) {
                if(this.dfs(i, adj, visited, recStack)) {
                    return true;
                }
            }
        }
        return false;
    }
    
    dfs(node, adj, visited, recStack) {
        visited[node] = true;
        recStack[node] = true;
        
        for(const neighbour of adj[node]) {
            if(!visited[neighbour]) {
                if(this.dfs(neighbour, adj, visited, recStack)) {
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