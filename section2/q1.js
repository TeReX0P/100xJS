for i in range(n):
    sum=sum+a[i]   
    p.append(sum)
m=int(input())
for i in range(m):
    l, r = map(int, input().split(" "))
    if l==1:
        ans.append(p[r-1])
    elif l>r:
        ans.append(0)
    else:
        ans.append(p[r-1]-p[l-2])

for x in ans:
    print(x)