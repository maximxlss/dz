

for k in range(1, 1000):
    for n in range(1, 1000):
        if k > n:
            x = 2**k - 2 * 2**n
            assert int(x) == x
            assert x >= 0, x

