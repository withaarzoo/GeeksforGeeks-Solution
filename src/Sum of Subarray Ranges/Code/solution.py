class Solution:
    def subarrayRanges(self, arr: list[int]) -> int:
        n = len(arr)
        left = [0] * n
        right = [0] * n
        st = []
        
        for i in range(n):
            while st and arr[st[-1]] < arr[i]:
                st.pop()
            left[i] = st[-1] if st else -1
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and arr[st[-1]] <= arr[i]:
                st.pop()
            right[i] = st[-1] if st else n
            st.append(i)
        maxSum = 0
        for i in range(n):
            maxSum += arr[i] * (i - left[i]) * (right[i] - i)
        
        st.clear()
        for i in range(n):
            while st and arr[st[-1]] > arr[i]:
                st.pop()
            left[i] = st[-1] if st else -1
            st.append(i)
        st.clear()
        for i in range(n - 1, -1, -1):
            while st and arr[st[-1]] >= arr[i]:
                st.pop()
            right[i] = st[-1] if st else n
            st.append(i)
        minSum = 0
        for i in range(n):
            minSum += arr[i] * (i - left[i]) * (right[i] - i)
        
        return maxSum - minSum