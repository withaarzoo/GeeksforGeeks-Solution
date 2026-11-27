class Solution:
    def countEdges(self, adj: list[list[int]]) -> int:
        total = 0
        for lst in adj:
            total += len(lst)
        return total // 2
