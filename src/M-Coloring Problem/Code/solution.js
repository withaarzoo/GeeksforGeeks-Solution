class Solution {
    isSafe(node, adj, color, c) {
        for (let neigh of adj[node]) {
            if (color[neigh] === c) return false;
        }
        return true;
    }

    solve(node, adj, m, color) {
        if (node === adj.length) return true;
        for (let c = 1; c <= m; c++) {
            if (this.isSafe(node, adj, color, c)) {
                color[node] = c;
                if (this.solve(node + 1, adj, m, color)) return true;
                color[node] = 0;
            }
        }
        return false;
    }

    graphColoring(adj, m) {
        let V = adj.length;
        let color = new Array(V).fill(0);
        return this.solve(0, adj, m, color);
    }
}