# Notification Priority System

## Priority Logic

Placement > Result > Event

Weights:
- Placement = 3
- Result = 2
- Event = 1

Latest notifications are prioritised.

## Approach

1. Store notifications
2. Assign weights
3. Sort notifications
4. Return top notifications

## Time Complexity

O(n log n)
