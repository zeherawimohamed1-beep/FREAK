# Security Specifications (TDD Spec)

## 1. Data Invariants
- **Products**:
  - Only authenticated suppliers/admins can create or update products.
  - Category must be one of `veg`, `dairy`, `honey`, `oil`, `dates`.
  - Max lengths must be respected (`nameAr` <= 200, `nameEn` <= 200, `descriptionAr` <= 1000).
- **Orders**:
  - Any user can create an order, but status must start as `pending`.
  - Only admins or suppliers/auditors can update the status of an order (`preparing`, `on_way`, `delivered`).
  - Order customer name and address must be safe string lengths.
- **Notifications**:
  - Anyone can read notifications.
  - Notifications are created by the system/admin or when orders/stocks update.

## 2. The "Dirty Dozen" Malicious Payloads (Expected to be BLOCKED)
1. **Unauthenticated Product Creation**: Creating a product without signing in.
2. **Supplier Spoofing**: Signed-in user `user-123` trying to create a product claiming to belong to `supplier-999`.
3. **Invalid Category Type**: Setting a product's category to `junk_category` or a 1MB string.
4. **Extreme Name Field size**: A product name with over 100,000 characters to consume storage.
5. **Unauthorized Stock Update**: Customer trying to update a product's stock directly in the database.
6. **Order State Shortcutting**: Creating an order that already has status set to `delivered` instead of starting as `pending`.
7. **Order Status Theft**: A customer trying to update their own order status from `preparing` directly to `delivered` without authorization.
8. **Malicious ID injection**: Injecting characters like `..%2F..` into the order/product document ID.
9. **Notification Modification**: A user attempting to update a global alert notification to write spam.
10. **Shadow Field Injection**: Adding an unrequested `isAdmin: true` field into a user profile/document.
11. **Negative Price/Negative Stock**: Creating a product with a negative price (`-15.0`) or negative stock.
12. **Null payment method / No Total check**: Creating an order without any items or with zero/negative total.

## 3. Conceptual Test Runner
```typescript
// firestore.rules.test.ts
import { assertFails, assertSucceeds } from '@firebase/rules-unit-testing';

describe('Local Organic Market Rules Tests', () => {
  it('blocks unauthenticated product creations (Payload 1)', async () => {
    const db = getUnauthenticatedFirestore();
    await assertFails(db.collection('products').add({ nameAr: 'طماطم', price: 3 }));
  });

  it('blocks supplier spoofing (Payload 2)', async () => {
    const db = getAuthenticatedFirestore({ uid: 'malicious-user' });
    await assertFails(db.collection('products').add({ 
      nameAr: 'طماطم', 
      supplierId: 'vendor-1', 
      price: 3 
    }));
  });
});
```
