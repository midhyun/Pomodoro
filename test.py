# 피보나치 수열을 코드로 구현하고싶어.
def fibonacci(n):
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    else:
        return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))

def hanoi(n, from_peg, to_peg, aux_peg):
    if n == 1:
        print(f"Move disk 1 from {from_peg} to {to_peg}")
        return
    hanoi(n-1, from_peg, aux_peg, to_peg)
    print(f"Move disk {n} from {from_peg} to {to_peg}")
    hanoi(n-1, aux_peg, to_peg, from_peg)

# 하노이의 탑 실행
num_disks = 3
print(f"\nSolving Tower of Hanoi for {num_disks} disks:")
hanoi(num_disks, 'A', 'C', 'B')
