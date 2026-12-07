# Clean Code & Senior Thinking

> **Core Principle:** `Clean code = Readable + Changeable + Observable on failure + Hand-off ready`. Choose the simplest explicit solution that tolerates future change over clever abstractions or premature patterns that nobody else can safely modify.

---

## 1. 4-Layer Readability (Cognitive Load <= 4–7 Items)

Human working memory holds roughly **4–7 items** at once. Readable code lets a reader scan a function without straining to track nested conditions, hidden mutations, or cross-file hops.

### Layer 1: Visual Scan
Keep `1 line = 1 idea`, `1 screen = 1 main flow`, no horizontal scrolling, and `nesting < 3`. Extract compound inline conditions into named predicates:

```typescript
// Hard to scan: reader must mentally parse four conditions inline
if (user && user.role === 'admin' && user.isActive && !user.isBanned) { doSomething(); }

// Easy to scan: name states intent at a glance
const canManage = user && user.role === 'admin' && user.isActive && !user.isBanned;
if (canManage) {
  doSomething();
}
```

### Layer 2: Meaning (Level-3 Naming)
Name constants and symbols for **why** they exist, not just what value they hold, and keep domain vocabulary consistent (`order` everywhere rather than mixing `order`, `purchase`, and `transaction`):

- Level 1 (What it is): `const d = 86400;`
- Level 2 (What it measures): `const secondsInDay = 86400;`
- Level 3 (**Why** it exists): `const SESSION_TTL_SECONDS = 86400;`

### Layer 3: Linear Top-to-Bottom Flow
Read code like a story from top to bottom without forcing readers to jump across files:

```typescript
async function checkout(cartId: string) {
  const cart = await getCart(cartId);
  validateCart(cart);
  const payment = await chargePayment(cart);
  await createOrder(cart, payment);
  await sendEmail(cart);
}
```

### Layer 4: Principle of Least Surprise (Honest Code)
A function must do exactly what its name promises—nothing hidden:

```typescript
// Dishonest: looks like a pure check but triggers a hidden DB write
async function isValidUser(user: User) {
  await db.updateLastLogin(user.id);
  return true;
}
```

- `get*`, `is*`, `has*`, and `check*` never mutate state or perform hidden writes.
- `create*` returns the created entity (or its typed result).

### Readability Self-Checks
- **30-second newcomer test:** Can another engineer explain what this function does in one sentence after reading it for 30 seconds?
- **2 AM incident test:** If production breaks 6 months from now at 2 AM, would you feel confident editing this file?

---

## 2. SLAP — Single Level of Abstraction Principle

**Keep every function, component, and file at one abstraction level.** Never mix high-level orchestration with low-level loops, parsing, or raw I/O in the same block.

### Three Abstraction Levels
1. **Level 1 — Story (`What`):** `checkout`, `createOrder`, `sendEmail`
2. **Level 2 — Domain Logic (`How` — business):** `calculateTotal`, `applyDiscount`, `isEligibleForFreeShip`
3. **Level 3 — Mechanical / I/O (`How` — machinery):** `for` loops, `JSON.parse`, `db.query`, `fetch`, `localStorage.getItem`

### TypeScript & React Examples

```typescript
// Violates SLAP: high-level orchestration mixed with low-level loop & tax math
async function checkout(cartId: string) {
  const cart = await getCart(cartId);
  if (!cart.items.length) throw new Error('Empty cart');

  let total = 0;
  for (let i = 0; i < cart.items.length; i++) {
    let price = cart.items[i].price;
    if (cart.items[i].discountCode === 'SALE10') price *= 0.9;
    if (cart.items[i].category === 'FOOD') price *= 1.08;
    total += price * cart.items[i].quantity;
  }
  await createOrder(cart, total);
}

// Follows SLAP: checkout stays purely at Level 1
async function checkout(cartId: string) {
  const cart = await getCart(cartId);
  validateCart(cart);
  const total = calculateTotal(cart);
  await createOrder(cart, total);
}
```

```tsx
// Violates SLAP: component handles fetch, filtering, sorting, and JSX rendering
function OrderList() {
  const [orders, setOrders] = useState<Order[]>([]);
  useEffect(() => {
    fetch('/api/orders')
      .then((res) => res.json())
      .then((data: Order[]) => {
        const active = data.filter((o) => o.status !== 'CANCELLED');
        setOrders(active.sort((a, b) => b.createdAt - a.createdAt));
      });
  }, []);
  return <div>{orders.map(/* ... */)}</div>;
}

// Follows SLAP: view component delegates data fetching/shaping and renders
function OrderList() {
  const orders = useActiveOrders();
  return <OrderTable orders={orders} />;
}
```

### SLAP Violation Signals, SRP Distinction & Workflow
- **3 violation signals:** (1) long function needing section comments like `// compute discount` (each comment wants to be a named helper), (2) compound inline boolean expressions the reader must decode, (3) mixing domain verbs (`checkout`, `approve`) with mechanical verbs (`parse`, `loop`, `query`).
- **SLAP vs SRP:** SRP says *1 unit does 1 job*; SLAP says *1 unit speaks at 1 abstraction level*. Code can satisfy SRP yet still violate SLAP by mixing Level 1 and Level 3 details.
- **Top-down authoring:** Write the top-level outline using only Level-1 calls first, implement each Level-2 helper, and push Level-3 I/O/mechanics down one layer further when needed.

---

## 3. Low Coupling & Layer Boundaries

Coupling measures **what breaks elsewhere when you change one piece**. High coupling turns a 1-file change into a 10-file ripple.

### 3 Common Coupling Traps
1. **Knowing too much:** A leaf UI component knows endpoints, auth headers, and `localStorage` instead of taking data via props.
   ```tsx
   // Tightly coupled: leaf avatar owns fetch + auth token
   function UserAvatar() {
     useEffect(() => {
       fetch('/api/users/me', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
     }, []);
     return <img />;
   }

   // Decoupled: only knows the data it renders
   function UserAvatar({ avatarUrl }: { avatarUrl: string }) {
     return <img src={avatarUrl} />;
   }
   ```
2. **Doing two jobs at once:** A form component validates, calls the API, shows a toast, and redirects—making it impossible to reuse. Keep form components focused on form state and delegate submission via `onSubmit`.
3. **Sharing raw shapes across layers:** Binding UI directly to raw DB rows (`{ user_id, total_amount, internal_note }`) breaks UI on schema renames and risks leaking internal fields. Keep explicit boundaries: `DB -> Domain -> API -> UI`.

### 3 Coupling Self-Tests
1. If you swap a library, transport, or DB schema, how many files must change?
2. Can you unit-test the logic without booting the app or mocking DB, network, and `localStorage`?
3. Can you reuse the component or helper in another screen without editing its internals?

---

## 4. Pragmatic Dependency Injection (DI)

**Pass volatile dependencies in rather than instantiating or reading globals inside the unit.** Depend on a narrow contract (type/function/props) so both caller and implementation depend on the contract.

- **Props Injection (React's native DI):** Pass data and callbacks (`users`, `onSubmit`, `api`) as props so leaf components stay reusable and trivial to test.
- **Parameter / Constructor Injection (TS services):** Pass `api`, `clock`, or `storage` into services/functions rather than calling `new FetchApi()` or `Date.now()` internally.
- **Context Injection:** Use React Context only to avoid genuinely deep prop-drilling—not as a dumping ground for server data.

### When NOT to Use DI
- **DO inject** volatile or test-hostile dependencies: HTTP/API clients, DBs, network, `localStorage`, `Date.now()`, randomness.
- **DO NOT inject** stable pure logic (`calculateTotal`, `formatDate`, `isValidEmail`)—call pure functions directly.
- **Skip DI containers** on small and medium apps; plain props and function/constructor parameters are simpler and explicit.

---

## 5. 4-Tier Senior Review Checklist (15 Questions) & PR Template

### Tier 1: Readability (For the Reader)
1. Is it effortless to scan (`nesting < 3`, low working-memory load)?
2. Do names express both **what** and **why**?
3. Does each function/module have one clear intent at one abstraction level?
4. When the next change arrives, is the blast radius contained?
5. Is it easy to unit-test without mocking the entire app?
6. Are there ticking time bombs (null/empty cases, race conditions, swallowed errors, magic literals)?
7. Is the code honest (no hidden side effects behind read/check names)?
   - *Final check:* **"Would I want to maintain this code?"**

### Tier 2: Design (For the Maintainer)
8. **Coupling:** Does editing one file force edits across five unrelated files?
9. **Cohesion:** Does business logic live in one cohesive place rather than controllers/JSX or three scattered files?
10. **Changeability:** Does adding a new requirement extend the code cleanly, without over-engineering or rigid rewrites?

### Tier 3: Operations (For Production)
11. **Observability:** When it fails, do logs/metrics/traces carry enough context to diagnose it?
12. **Graceful failure:** Does it fail fast and safely rather than silently corrupting data, looping infinite retries, or leaking stack traces/tokens?
13. **Real-scale performance:** Does it still hold up at 1M records (no hidden N+1 queries or O(n²) scans)?

### Tier 4: Team & Time (For the Next Engineer)
14. **Onboarding:** Can a new teammate set up and understand this area without oral folklore?
15. **Zero hidden debt:** Does it avoid unexplained `// TODO`s, copy-paste drift, and cryptic naming?

### Optional PR Description Checklist
```markdown
## Senior Checklist
- [ ] Effortless to scan (nesting < 3, single abstraction level)
- [ ] Names explain intent & domain why
- [ ] Single responsibility & bounded blast radius
- [ ] Testable without heavy mocking
- [ ] Edge cases, nullability & async races handled
- [ ] Honest behavior (no hidden side effects)

Maintainability check: Would I want to maintain this in 6 months? -> [Yes / No, because...]
```
