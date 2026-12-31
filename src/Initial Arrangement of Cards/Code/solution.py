class Solution:
    def rotation(self, n: int) -> list[int]:
        bit = [0] * (n + 1)
        ans = [0] * n
        def update(i, v):
            while i <= n:
                bit[i] += v
                i += i & -i
        def kth(rank):
            pos = 0
            rem = rank + 1
            for b in range(20, -1, -1):
                np = pos + (1 << b)
                if np <= n and bit[np] < rem:
                    pos = np
                    rem -= bit[np]
            return pos + 1
        for i in range(1, n + 1):
            update(i, 1)
        s = n
        cur = 0
        for k in range(1, n + 1):
            r = (cur + k) % s
            p = kth(r)
            ans[p - 1] = k
            update(p, -1)
            s -= 1
            if s > 0:
                cur = r % s
        return ans