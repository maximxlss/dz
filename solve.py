import math

def T(n, memo={}):
    if n <= 20:
        return 1
    if n in memo:
        return memo[n]
    memo[n] = T(n - 5, memo) + T(n - 8, memo) + (n // 2) ** 2
    return memo[n]

# compute values of T(n) for a range
vals = [T(n) for n in range(1, 1000)]

# compute approximate growth ratio T(n+1)/T(n)
ratios = [vals[i+1]/vals[i] for i in range(len(vals)-1)]


print(ratios)
