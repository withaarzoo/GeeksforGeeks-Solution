/**
 * @param {number} V
 * @param {number[][]} edges
 * @returns {boolean}
 */

class Solution {
    isTree(V, edges) {
        let parent = new Array(V);
        let rank = new Array(V).fill(0);
        for (let i = 0; i < V; i++) parent[i] = i;
        
        const find = (x) => {
            while (parent[x] !== x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        
        for (let e of edges) {
            let u = e[0], v = e[1];
            if (u === v) return false;
            let pu = find(u), pv = find(v);
            if (pu === pv) return false;
            if (rank[pu] < rank[pv]) parent[pu] = pv;
            else if (rank[pu] > rank[pv]) parent[pv] = pu;
            else {
                parent[pv] = pu;
                rank[pu]++;
            }
        }
        
        let root = find(0);
        for (let i = 1; i < V; i++) {
            if (find(i) !== root) return false;
        }
        return true;
    }
}