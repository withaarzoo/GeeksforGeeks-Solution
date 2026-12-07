/**
 * @param {number} V
 * @param {number[][]} edges
 * @param {number} src
 * @param {number} dst
 * @param {number} k
 * @returns {number}
 */
class Solution {
    findCheapestCost(V, edges, src, dst, k) {
        let dist = new Array(V).fill(Infinity);
        dist[src] = 0;
        for (let i = 0; i <= k; i++) {
            let temp = [...dist];
            for (let e of edges) {
                let u = e[0], v = e[1], w = e[2];
                if (dist[u] !== Infinity && dist[u] + w < temp[v]) {
                    temp[v] = dist[u] + w;
                }
            }
            dist = temp;
        }
        return dist[dst] === Infinity ? -1 : dist[dst];
    }
}