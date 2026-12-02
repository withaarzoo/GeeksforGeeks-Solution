/**
 * @param {number[][]} adj
 * @returns {boolean}
 */

class Solution {
    isBipartite(adj) {
        const n = adj.length;
        const color = new Array(n).fill(-1);
        for (let i = 0; i < n; i++) {
            if (color[i] === -1) {
                const q = [];
                q.push(i);
                color[i] = 0;
                while (q.length > 0) {
                    const u = q.shift();
                    for (const v of adj[u]) {
                        if (color[v] === -1) {
                            color[v] = 1 - color[u];
                            q.push(v);
                        } else if (color[v] === color[u]) {
                            return false;
                        }
                    }
                }
            }
        }
        return true;
    }
}