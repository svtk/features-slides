---
theme: kotlin
#colorSchema: dark
title: Is Your Programming Language Now a Harness for AI Agents?
transition: fade
themeConfig:
  kodee: greeting
layout: title
kodee: false
titleSize: 96px
# event: Conference · City · Date
speaker: Svetlana Isakova
role: JetBrains · @sveta_isakova
---

<!-- @formatter:off -->

# Is Your Programming Language Now a Harness for AI Agents?

Kotlin from the perspective of agentic development

---
layout: important
mascot: thinking
kodee: false
---

# When an agent writes most of your code, does the language still matter?..

---
kodee: false
---

# Agent = Model + Harness

<div class="grid grid-cols-[1fr_1.4fr] gap-8 items-center mt-8">
  <HorseTerms />
  <img src="./images/horse-harness.svg" alt="A horse pulling a racing cart, a driver holding the reins" class="w-full" />
</div>

---
kodee: false
---

# Agent = Model + Harness

<div class="grid grid-cols-[400px_310px] gap-16 items-center justify-center mt-10">
  <AgentLoop />
  <HarnessParts />
</div>

<!--
A loop that lets the model act, plus everything that keeps it useful and safe.
Think: plans the next change
Act: edits a file, runs the tests
Observe: reads errors and test output

Instructions: system prompt, project notes, Claude.md
Tools: read/edit files, run shell commands and tests, use git
Content and memory: finding the relevant files in the repo, compacting long sessions
Guardrails: asking before risky commands or a push, running in a sandbox
-->


---
kodee: false
---

# The language becomes part of the agent harness

<div class="mt-20">
  <LangFlow />
</div>

---
kodee: false
---

# The language becomes part of the agent harness

<div class="flex flex-col gap-7 w-190 mx-auto mt-14">
  <LangPair v-click lang="Compiler" lang-icon="i-ph-gear-six" harness="Feedback loop" harness-icon="i-ph-arrows-clockwise" />
  <LangPair v-click lang="Type system" lang-icon="i-ph-brackets-curly" harness="Guardrails" harness-icon="i-ph-lock-simple" />
  <LangPair v-click lang="Language ecosystem" lang-icon="i-ph-package" harness="Toolset" harness-icon="i-ph-wrench" />
</div>

<!--
The compiler <-> the feedback loop
The type system <-> the guardrails
The language ecosystem <-> the toolset
-->

---

# Which features help an agent produce correct code?

<v-clicks>

- Static typing
- Strict nullability
- Exhaustive `when` checks
- Rich errors
- … and which matter less than they used to?

</v-clicks>

<v-click>

Every example comes from one app: a small online store.
Each section starts from a **plausible mistake in agent-written code** and shows what stops it.

</v-click>

<!--
Customers fill a cart, place an order, pay with a card, and the shop ships it.
-->

---

# Three kinds of guardrail

<v-clicks>

- **A compiler error**: the code doesn't build
- **A warning made a build failure**: `-Werror` in the "after" modules
- **Validation at the input boundary**: fail once, loudly

</v-clicks>

<v-click>

None of them makes the unsafe path impossible.
Each makes it **explicit, local and searchable**, so review or CI can grep for it.

</v-click>

<!--
The escape hatches: !!, val _ =, else ->, @OptIn. An agent can still type them, but you can find them.
-->

---

# The plan

| # | Feature | Status in Kotlin 2.5.0-Beta2 |
|---|---|---|
| 1 | Null safety and smart casts | stable |
| 2 | Unused return value checker | `full` mode behind a flag |
| 3 | Name-based destructuring | short form behind a flag |
| 4 | Sealed state machines | stable |
| 5 | Single-field value classes | stable |
| 6 | Multi-field value classes | experimental |
| 7 | Rich errors | proposal only |

---
layout: section
kodee: false
---

# 1. Null safety and smart casts

Null stops at the boundary

---

# The mistake: nullable "just in case"

```kotlin
data class Order(val email: String?, …)

sendReceipt(order.email ?: "")
```

<v-click>

The receipt goes nowhere, and nobody notices.

</v-click>

<!--
The checkout form arrives from the browser, and any field can be missing. If the nullable type travels inward, every layer has to deal with null, and the easy fix is a silent fallback.
-->

---

# The form is nullable, the domain is not

```kotlin
data class CheckoutForm(
    val name: String?,
    val email: String?,
    val cardNumber: String?,
    val lines: List<FormLine>?,
)

data class Customer(val name: String, val email: String)
```

---

# Fail loudly, once

```kotlin {1|2-4|6-8|all}
fun CheckoutForm.toCheckout(orderId: OrderId, customerId: CustomerId): Checkout {
    requireNotNull(name) { "name is missing" }
    requireNotNull(email) { "email is missing" }
    val customer = Customer(name, email) // [!smartcast name] [!smartcast email]

    val rawCard = cardNumber ?: throw IllegalArgumentException("card number is missing")
    val formLines = requireNotNull(lines) { "cart lines are missing" }
    require(formLines.isNotEmpty()) { "the cart is empty" }
    // …
}
```

```console
Order #42 for Ann <ann@example.com>: 2 x MUG-01, card **** 4242
Form rejected: email is missing
Form rejected: unknown SKU HAT-99
```

<!--
Everything after this function has no ?., no !! and no fallbacks. Required fields must not acquire silent defaults.
-->

---

# Skip the check, and it doesn't compile

```kotlin
fun CheckoutForm.toCustomer(): Customer =
    Customer(name, email) // [!error name Argument type mismatch: actual type is 'String?', but 'String' was expected.]
```

---

# Smart casts on `is` checks

```kotlin
fun paymentInfo(order: Order): String {
    if (order !is Order.Paid) return "Order ${order.id} isn't paid yet"
    return "Order ${order.id} is paid on card ${order.card}" // [!smartcast occurrence=2 order]
}
```

<v-click>

Since K2, the check can live in a local `val`:

```kotlin
val readyToShip = order is Order.Paid && order.total.amountMinor > 0
if (readyToShip) return order.ship("DHL-0042") // [!smartcast order]
```

</v-click>

<!--
This is the first example of the idea behind the next features: the type says what's allowed.
-->

---
layout: section
kodee: false
---

# 2. Unused return value checker

`-Xreturn-value-checker=full`

---

# The mistake: a dropped result

```kotlin
paid.ship("DHL-0042")
println(paid.status)

total.discountedBy(10)
```

```console
Order #42 is PAID, tracking null  ← the shipment is lost!
Charging 49.99 EUR with WELCOME10  ← the discount is lost!
```

<v-click>

No warning: the default `check` mode only covers `@MustUseReturnValues` code, such as the stdlib.

</v-click>

<!--
With immutable states, a transition returns the new state. If the caller drops the result, the order silently stays where it was.
-->

---

# With `full` mode and `-Werror`

```kotlin
paid.ship("DHL-0042") // [!warning ship Unused return value of 'ship'.]
```

```bash
ERROR: warnings found and -Werror specified
    ╭─ ERROR: Unused return value of 'ship'.
    │ → store-after/src/returnvalue/UnusedReturnValue.kt:23:10
```

<v-click>

```kotlin
val shipped = paid.ship("DHL-0042")  // the fix
val _ = paid.cancel("…")             // ignoring on purpose is explicit
```

</v-click>

<!--
@IgnorableReturnValue opts a function out, for example a fluent add() whose result is often ignored.
Without -Werror, this is only a warning, and an agent can ignore warnings.
-->

---
layout: section
kodee: false
---

# 3. Name-based destructuring

`-Xname-based-destructuring=complete`

---

# The mistake: positional destructuring

```kotlin
data class Customer(val name: String, val email: String)

val (email, name) = customer
println("Receipt for $name goes to $email")
```

```console
Receipt for ann@example.com goes to Ann  ← swapped!
```

<v-click>

`val (a, b)` calls `component1()`, `component2()`. The names are ignored.

</v-click>

---
magic-move
---

# By name: the order doesn't matter

```kotlin
data class Customer(val name: String, val email: String)

val (email, name) = customer
println("Receipt for $name goes to $email")
```

```console
Receipt for Ann goes to ann@example.com
```

---

# A wrong name is a compile error

```kotlin
data class Customer(val name: String, val email: String)

val (mail) = customer // [!error mail Unresolved reference 'mail' for name-based destructuring]
```

---

# Three forms

```kotlin
// short form, by name (behind the flag)
val (email, name) = customer

// full form, renaming (stable in 2.5)
(val recipient = email, val greeting = name) = customer

// positional, for Pair and Map.Entry
val [sku, unitsSold] = bestseller
```

<!--
The escape hatch is the positional val [a, b], which ignores the names again. But it's visibly different syntax.
-->

---
layout: section
kodee: false
---

# 4. Sealed state machines

and exhaustive `when`

---

# The mistake: one class, an enum, nullable fields

```kotlin
enum class OrderStatus { CART, PLACED, PAID, SHIPPED, DELIVERED, CANCELLED }

data class Order(
    val id: Long,
    val status: OrderStatus = OrderStatus.CART,
    val total: Money? = null,           // set from PLACED on
    val cardNumber: String? = null,     // set from PAID on
    val trackingNumber: String? = null, // set from SHIPPED on
) {
    fun ship(trackingNumber: String): Order =
        copy(status = OrderStatus.SHIPPED, trackingNumber = trackingNumber)
}
```

---

# `else` hides a forgotten state

```kotlin {7}
fun nextStep(order: Order): String = when (order.status) {
    CART -> "waiting for the customer to check out"
    PLACED -> "waiting for payment of ${order.total}"
    SHIPPED -> "in transit: ${order.trackingNumber}"
    DELIVERED -> "done"
    else -> "pack and ship"   // meant for PAID; CANCELLED was added later
}
```

```console
Order #43 CANCELLED: pack and ship  ← a cancelled order gets shipped!
Order #44 SHIPPED, paid with card null  ← shipped without payment!
```

---

# Every state has a name and only its own data

```kotlin
sealed interface Order {
    data class Cart(…, val lines: List<Line>) : Order {
        fun place(): Placed
    }
    data class Placed(…, val total: Money) : Order {
        fun pay(card: CardNumber): Paid
        fun cancel(reason: String): Cancelled
    }
    data class Paid(…, val card: CardNumber) : Order {
        fun ship(trackingNumber: String): Shipped
    }
    data class Shipped(…, val trackingNumber: String) : Order
    data class Delivered(…) : Order
    data class Cancelled(…, val reason: String, val refund: Money?) : Order
}
```

---

# Transitions are verbs on a specific state

```kotlin
cart.ship("DHL-0042") // [!error ship Unresolved reference 'ship' on receiver of type 'Order.Cart'.]
```

<v-click>

The state constructors are public and data classes have `copy()`:
code can still fabricate a `Shipped`. The guardrail is the state-specific API and the exhaustive `when`.

</v-click>

---

# No `else`

```kotlin {2|5-6|all}
fun nextStep(order: Order): String = when (order) {
    is Cart -> "waiting for the customer to check out"
    is Placed -> "waiting for payment of ${order.total}"
    is Paid if order.total >= manualReviewThreshold -> "manual fraud review"
    is Paid -> "pack and ship"
    is Shipped -> "in transit: ${order.trackingNumber}"
    is Delivered -> "done"
    is Cancelled -> "nothing to do (${order.reason})"
}
```

<v-click>

- Guards (`if` in a branch): stable since 2.2
- `is Cart` instead of `is Order.Cart`: `-Xcontext-sensitive-resolution`, syntax convenience only

</v-click>

---

# Adding a state breaks the build where it matters

```kotlin
sealed interface Order {
    // …
    data class Returned(…) : Order
}
```

```bash
error: 'when' expression must be exhaustive.
       Add the 'is Returned' branch or an 'else' branch.
```

---

# Data-flow exhaustiveness

```kotlin
fun amountCharged(order: Order): Money? {
    if (order is Cart) return null
    if (order is Placed) return null
    return when (order) {      // Cart and Placed are already ruled out
        is Paid -> order.total
        is Shipped -> order.total
        is Delivered -> order.total
        is Cancelled -> order.refund
    }
}
```

<!--
Stable since 2.3. Note on alternatives: the bug in "before" is the else, not the enum. Without else, a when over OrderStatus is exhaustive too. What sealed states add is data and transitions per state.
-->

---
layout: section
kodee: false
---

# 5. Single-field value classes

One type per domain noun

---

# The mistake: two `Long`s side by side

```kotlin
fun recordPurchase(orderId: Long, customerId: Long, sku: String, quantity: Int)

recordPurchase(customerId, orderId, "MUG-01", 2)
```

```console
Customer #7 bought 2 x MUG-01 in order #42
Customer #42 bought 2 x MUG-01 in order #7  ← swapped, and it compiled!
```

---

# One value class per noun

```kotlin
@JvmInline value class OrderId(val value: Long)
@JvmInline value class CustomerId(val value: Long)
@JvmInline value class Sku(val value: String)

fun recordPurchase(orderId: OrderId, customerId: CustomerId, sku: Sku, quantity: Int)
```

<v-click>

```kotlin
recordPurchase(customerId, orderId, Sku("MUG-01"), 2) // [!error customerId Argument type mismatch: actual type is 'CustomerId', but 'OrderId' was expected.]
```

</v-click>

---

# The mistake: a secret in a `String`

```kotlin
println("Charging $amount to card $cardNumber")
IllegalStateException("Card $cardNumber declined")
println(order)
```

```console
Charging 25.00 EUR to card 4242424242424242  ← full card number in the log!
In an exception message: Card 4242424242424242 declined  ← leaked!
In the order's toString: Order(…, cardNumber=4242424242424242, …)  ← leaked!
```

---

# Compliance in the type system

```kotlin {1|2|3-4|5|all}
@JvmInline
value class CardNumber private constructor(private val digits: String) {
    override fun toString(): String = "**** ${digits.takeLast(4)}"
    @RawCardAccess
    fun revealForPaymentGateway(): String = digits    // the one way out
    companion object { fun parse(raw: String): CardNumber = … }  // the only way in
}
```

```console
Charging 25.00 EUR to card **** 4242
In an exception message: Card **** 4242 declined
In the order's toString: Paid(id=#42, customerId=#7, total=25.00 EUR, card=**** 4242)
```

---

# Revealing the digits is an explicit decision

```kotlin
@RequiresOptIn(
    message = "Raw card digits may only be sent to the payment gateway",
    level = RequiresOptIn.Level.ERROR,
)
annotation class RawCardAccess

@OptIn(RawCardAccess::class)
fun charge(card: CardNumber, amount: Money): String =
    PaymentGateway.charge(card.revealForPaymentGateway(), amount)
```

<v-click>

Without `@OptIn`, a new raw-card call doesn't compile. With it, the call is still possible, but it's searchable.

</v-click>

---
layout: section
kodee: false
---

# 6. Multi-field value classes

`-Xfull-value-classes`

---

# The mistake: `Money` with identity and `copy()`

```kotlin
data class Money(val amountMinor: Long, val currency: Currency)

price === samePrice
val inUsd = price.copy(currency = USD)
```

```console
Same price? true, same object? false
In USD: 19.99 USD  ← relabelled, not converted!
```

---

# A value has no identity

```kotlin
value class Money(val amountMinor: Long, val currency: Currency) {
    init { require(amountMinor >= 0) { "Money can't be negative: $amountMinor" } }
    operator fun plus(other: Money): Money = …
    fun convertTo(target: Currency, rate: Double): Money = …
}

val (currency, amountMinor) = price    // by name: no componentN()
val inUsd = price.convertTo(USD, rate = 1.08)
```

```console
In USD: 21.59 USD
Money(-1, EUR): Money can't be negative: -1
```

---

# What doesn't compile

```kotlin
price === Money(1999, EUR) // [!error === Identity equality for arguments of types 'Money' and 'Money' is prohibited.]
```

```kotlin
price.copy(currency = USD) // [!error copy Unresolved reference 'copy' on receiver of type 'Money'.]
```

<v-click>

A narrower guardrail: `Money(price.amountMinor, USD)` still compiles, and nothing checks the rate.
No `copy()` is a current limitation: KEEP-0454 plans an "ergonomic update" later.

</v-click>

---
layout: section
kodee: false
---

# 7. Rich errors

A proposal, not a guardrail you can use today

---

# Today: a sealed result or an exception

```kotlin
sealed interface CheckoutResult {
    data class Success(val receipt: Receipt) : CheckoutResult
    data class OutOfStock(val sku: String) : CheckoutResult
    data class PaymentDeclined(val reason: String) : CheckoutResult
}

fun checkout(cart: Order, cardNumber: String): CheckoutResult

fun checkoutOrThrow(cart: Order, cardNumber: String): Receipt  // throws
```

```console
checkoutOrThrow #45: OutOfStockException: Out of stock: TEE-07  ← not in the signature
```

<!--
A sealed result is explicit, but each function needs its own hierarchy, and combining two of them means wrapping one in another. Exceptions are short to write, but the signature says nothing about failure.
-->

---

# Proposed: `T | Error` (KEEP-0462)

```kotlin
error class OutOfStock(val sku: Sku)
error class PaymentDeclined(val reason: String)

fun checkout(cart: Order.Cart, card: CardNumber): Receipt | OutOfStock | PaymentDeclined {
    val missing = cart.lines.firstOrNull { stock.available(it.sku) < it.quantity }
    if (missing != null) return OutOfStock(missing.sku)
    if (gateway.declines(card)) return PaymentDeclined("insufficient funds")
    return Receipt(cart.id, cart.place().total)
}
```

---

# Errors compose without wrapper types

```kotlin
error object AddressInvalid
fun Receipt.shippingLabel(): Label | AddressInvalid

// Label | OutOfStock | PaymentDeclined | AddressInvalid
val label = checkout(cart, card)|.shippingLabel()

// bail out early: the rest of the function sees a plain Receipt
val receipt = checkout(cart, card).ifError { return it }
```

<v-click>

With the return value checker, an ignored `checkout(…)` result would be an error, not a warning.

</v-click>

<!--
Error types are a separate flat hierarchy: no supertypes and no generics. Groups are type aliases.
Doesn't compile yet: design under discussion.
-->

---

# Every guardrail has an escape hatch

| Feature | The agent's "make it compile" fix |
|---|---|
| Null safety | `!!`, a silent `?: ""` |
| Return value checker | `val _ = …`, `@IgnorableReturnValue` |
| Name-based destructuring | positional `val [a, b]` |
| Sealed `when` | `else ->` |
| Value classes | `OrderId(customerId.value)`, `@OptIn` |

<v-click>

They are all **explicit, local and searchable**: grep for them in review and CI.

</v-click>

---
layout: closing
kodee: false
# links:
#   - { label: Slides, value: link to slides }
#   - { label: Code, value: github.com/you/repo }
#   - { label: Say hi, value: '@handle' }
---

# Thank you!

The type says what's allowed
