# Problem B – CargoCraft Fleet (Java)

This folder contains my Java implementation for **Problem B**, which calculates the maximum number of crafts that can be made using propulsion units of sizes 4 and 6.

### Logic

Given `n` units:

- Try all possible counts of 4-unit crafts  
- Compute the remaining units for 6-unit crafts  
- Track the maximum total crafts  
- Uses `long` to handle large input sizes safely  
- Loop only up to 5 iterations (efficient)

This solution is optimized and matches all expected outputs.

---

## How to Run

1. In terminal:
2. Compile:
3. Run:
4. Input format:
- First line → number of test cases (`t`)
- Each line → `n` (available propulsion units)