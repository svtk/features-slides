---
theme: kotlin
#colorSchema: dark
title: Is Your Programming Language Now a Harness for AI Agents?
transition: fade
themeConfig:
#  kodee: greeting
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
  <div>
    <HorseTerm term="Model" note='brings the "horsepower"' />
    <HorseTerm term="Harness" note="turns it into work" />
  </div>
  <img src="./images/horse-harness.svg" alt="A horse pulling a racing cart, a driver holding the reins" class="w-full" />
</div>

---
kodee: false
---

# Agent = Model + Harness

<div class="grid grid-cols-[400px_310px] gap-16 items-center justify-center mt-10">
  <AgentLoop label="The agent loop" think="Think" act="Act" observe="Observe" />
  <HarnessParts>
    <HarnessPart icon="i-ph-book-open" title="Instructions" />
    <HarnessPart icon="i-ph-wrench" title="Tools" />
    <HarnessPart icon="i-ph-database" title="Context and memory" />
    <HarnessPart icon="i-ph-lock-simple" title="Guardrails" />
  </HarnessParts>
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

# Your customized harness

<div class="mt-20">
  <CustomHarness>
    <CustomHarnessCard icon="i-ph-file-text" title="AGENTS.md" note="(CLAUDE.md)" />
    <CustomHarnessCard icon="i-ph-graduation-cap" title="Skills" />
    <CustomHarnessCard icon="i-ph-plugs-connected" title="MCP tools" />
    <CustomHarnessCard icon="i-ph-shield-check" title="Permissions" />
    <CustomHarnessCard icon="i-ph-stack" title="Technological choices" />
  </CustomHarness>
</div>


---
kodee: false
---

# The language becomes part of the agent harness

<div class="mt-20">
  <LangFlow
    write="Agent writes code"
    compile="Compiler checks it"
    compile-error="error or warning"
    test="Agent runs tests"
    test-failure="test failure"
    review="Ready for review"
  />
</div>

---
kodee: false
---

# The language becomes part of the agent harness

<div class="flex flex-col gap-7 w-190 mx-auto mt-14">
  <LangPair lang="Compiler" lang-icon="i-ph-gear-six" harness="Feedback loop" harness-icon="i-ph-arrows-clockwise" />
  <LangPair v-click lang="Type system" lang-icon="i-ph-brackets-curly" harness="Guardrails" harness-icon="i-ph-lock-simple" />
  <LangPair v-click lang="Language ecosystem" lang-icon="i-ph-package" harness="Toolset" harness-icon="i-ph-wrench" />
</div>

<!--
The compiler <-> the feedback loop
The type system <-> the guardrails
The language ecosystem <-> the toolset
-->

---
layout: important
mascot: smile
kodee: false
---

# Every developer is now a technical lead...

---
layout: important
mascot: sweat-smile
kodee: false
---

# ...responsible for thinking about what could possibly go wrong

<!--
- in a sense of being responsible for what others do (sweat-smile)
- Learning to foresee what can go wrong
-->

---
layout: section
kodee: false
---

# Domain nouns

---
kodee: false
---

# What could possibly go wrong?

```kotlin
fun shipOrder(orderId: Long, customerId: Long, itemCode: String)
```

<v-click>

```kotlin
shipOrder(customerId, orderId, "MUG-01")
```

</v-click>

<v-click>

```console
Shipping MUG-01 (order #42) to customer #7
Shipping MUG-01 (order #7) to customer #42  ← a stranger gets your mug!
```

</v-click>

<KtMascot v-click.hide="3" variant="thinking" style="left: 30px; bottom: 5px; height: 180px; width: 180px" />
<KtMascot v-click variant="waiting" style="left: 50.5px; bottom: 0; height: 190px; width: 152px" />
<KtMascot v-click variant="wrong-with-parcel" style="right: 47.5px; bottom: 0; height: 190px; width: 237px" />

---
kodee: false
---

# One class per noun

```kotlin
class OrderId(val value: Long)
class CustomerId(val value: Long)
class ItemCode(val value: String)

fun shipOrder(orderId: OrderId, customerId: CustomerId, item: ItemCode) { ... }
```


---
kodee: false
---

# One **value class** per noun

```kotlin
@JvmInline value class OrderId(val value: Long)
@JvmInline value class CustomerId(val value: Long)
@JvmInline value class ItemCode(val value: String)

fun shipOrder(orderId: OrderId, customerId: CustomerId, item: ItemCode) { ... }
```

<v-click>
<div class="error-below">

```kotlin
shipOrder(customerId, orderId, ItemCode("MUG-01")) // [!error customerId Argument type mismatch: actual type is 'CustomerId', but 'OrderId' was expected.]
```

</div>
</v-click>

<v-click>

```kotlin
shipOrder(orderId, customerId, ItemCode("MUG-01"))
```

</v-click>

<KtMascot v-click variant="correct-with-parcel" style="right: 47.5px; bottom: 0; height: 190px; width: 237px" />

---

# No overhead

```kotlin
@JvmInline value class OrderId(val value: Long)
@JvmInline value class CustomerId(val value: Long)
@JvmInline value class ItemCode(val value: String)

fun shipOrder(orderId: OrderId, customerId: CustomerId, item: ItemCode) { ... }
```

<DrawnAnnotation type="circle" text="long" :at="1">
<DrawnAnnotation type="circle" text="long" occurrence="2" :at="1">
<DrawnAnnotation type="circle" text="@NotNull String" :at="1">

```
// under the hood
public static final void shipOrder_ZfjGAOE(
    long orderId, long customerId, @NotNull String item
) { ... }
```

</DrawnAnnotation>
</DrawnAnnotation>
</DrawnAnnotation>

<KtMascot variant="correct-with-parcel" style="right: 47.5px; bottom: 0; height: 190px; width: 237px" />

---
kodee: false
---

# One **value class** per noun

<DrawnAnnotation type="underline" text="@JvmInline value class" occurrence="1" :at="1">
<DrawnAnnotation type="underline" text="@JvmInline value class" occurrence="2" :at="1">
<DrawnAnnotation type="underline" text="@JvmInline value class" occurrence="3" :at="1" label="Whole categories of mistakes are avoided." :geometry="{ label: { x: 0.38, y: 0.8, width: 0.6 }, connector: { start: { x: 0.064, y: 0.285 }, control: { x: 0.0, y: 0.62 }, end: { x: 0.085, y: 0.8 } } }">

```kotlin
@JvmInline value class OrderId(val value: Long)
@JvmInline value class CustomerId(val value: Long)
@JvmInline value class ItemCode(val value: String)

fun shipOrder(orderId: OrderId, customerId: CustomerId, item: ItemCode) { ... }
```

<div class="error-below">

```kotlin
shipOrder(customerId, orderId, ItemCode("MUG-01")) // [!error customerId Argument type mismatch: actual type is 'CustomerId', but 'OrderId' was expected.]
```

</div>

```kotlin
shipOrder(orderId, customerId, ItemCode("MUG-01"))
```

</DrawnAnnotation>
</DrawnAnnotation>
</DrawnAnnotation>


<KtMascot variant="correct-with-parcel" style="right: 47.5px; bottom: 0; height: 190px; width: 237px" />

---
layout: section
kodee: false
---

# Unsafe on purpose

---


# What could possibly go wrong?

```kotlin
data class Card(val cardNumber: String, val expiry: YearMonth)
```

<v-click>

```kotlin 
logger.info("Processing card $cardNumber")
throw PaymentException("Invalid card: $card")
```

</v-click>

<v-click>

```console
Processing card 4242424242424242
Invalid card: Card(cardNumber=4242424242424242, expiry=...)
```

</v-click>

<KtMascot v-click.hide="2" variant="thinking" style="left: 30px; bottom: 5px; height: 180px; width: 180px" />
<KtMascot v-click="2" variant="terrified-leaked-cardnumber" style="left: 30px; bottom: 5px; height: 180px; width: 357px" />

---

# No accidental leaks 

````md magic-move
```kotlin
@JvmInline
value class CardNumber(private val digits: String) {

}
```
```kotlin
@JvmInline
value class CardNumber(private val digits: String) {

    override fun toString(): String = "****${digits.takeLast(4)}"
}
```
```kotlin
@JvmInline
value class CardNumber(private val digits: String) {

    override fun toString(): String = "****${digits.takeLast(4)}"

    fun unmaskedDigits(): String = digits    // the one way out
}
```
````

<v-click>

```console
Processing card ****4242
Invalid card: Card(cardNumber=****4242, expiry=...)
```

<KtMascot variant="approving-masked-card" style="left: 30px; bottom: 5px; height: 180px; width: auto" />

</v-click>

---

# No accidental leaks

<DrawnAnnotation type="circle" text="@RawCardAccess" :at="1">

```kotlin
@JvmInline
value class CardNumber(private val digits: String) {

    override fun toString(): String = "****${digits.takeLast(4)}"
    
    @RawCardAccess
    fun unmaskedDigits(): String = digits    // the one way out
}
```

</DrawnAnnotation>

```console
Processing card ****4242
Invalid card: Card(cardNumber=****4242, expiry=...)
```

<KtMascot variant="approving-masked-card" style="left: 30px; bottom: 5px; height: 180px; width: auto" />

---

# Revealing the digits is an explicit decision

````md magic-move
```kotlin
annotation class RawCardAccess
```

```kotlin
@RequiresOptIn(
    message = "Raw card digit access requires explicit opt-in",
    level = RequiresOptIn.Level.ERROR,
)
annotation class RawCardAccess
```

```kotlin {1,2,7,8}
@RequiresOptIn(…)
annotation class RawCardAccess

@JvmInline
value class CardNumber(private val digits: String) {
    …
    @RawCardAccess
    fun unmaskedDigits(): String = digits
}
```
````

---
magic-move
---

# Revealing the digits is an explicit decision

<InlineCompilerError text="unmaskedDigits()" occurrence="2" message="Raw card digit access requires explicit opt-in">

```kotlin {1,2,7,8,12}
@RequiresOptIn(…)
annotation class RawCardAccess

@JvmInline
value class CardNumber(private val digits: String) {
    …
    @RawCardAccess
    fun unmaskedDigits(): String = digits
}

fun charge(card: CardNumber, amount: Money) {
    PaymentGateway.charge(card.unmaskedDigits(), amount)
}
```
</InlineCompilerError>

<style>
/* Put the diagnostic under the squiggle (aligned with its start) instead of after the line */
:deep(.inline-compiler-error-message) {
  left: 333px !important;
  top: 314px !important;
  max-width: none !important;
  white-space: nowrap;
  transform: none;
}
</style>

---
magic-move
---

# Revealing the digits is an explicit decision

<DrawnAnnotation type="circle" text="@OptIn(RawCardAccess::class)">

```kotlin {1,2,7,8,11,13}
@RequiresOptIn(…)
annotation class RawCardAccess

@JvmInline
value class CardNumber(private val digits: String) {
    …
    @RawCardAccess
    fun unmaskedDigits(): String = digits
}

@OptIn(RawCardAccess::class)
fun charge(card: CardNumber, amount: Money) {
    PaymentGateway.charge(card.unmaskedDigits(), amount)
}
```

</DrawnAnnotation>

---

# Revealing the digits is an explicit decision

<DrawnAnnotation type="underline" text="@OptIn(RawCardAccess::class)" :at="1">
<DrawnAnnotation type="underline" text="unmaskedDigits()" :at="1">

```kotlin
@OptIn(RawCardAccess::class)
fun charge(card: CardNumber, amount: Money) {
    PaymentGateway.charge(card.unmaskedDigits(), amount)
}
```

</DrawnAnnotation>
</DrawnAnnotation>


<v-click>

Without `@OptIn`, a raw-card call doesn't compile.

With it, the call is still possible, but it's an explicit ask for review.

<KtMascot variant="opt-in-raw-card-data-access" style="left: 30px; bottom: 5px; height: 180px; width: auto" />

</v-click>

---
layout: section
kodee: false
---

# (Im)mutability

---

# What could possibly go wrong?

<DrawnAnnotation type="circle" text="var" occurrence="1" :at="1">
<DrawnAnnotation type="circle" text="var" occurrence="2" :at="1">

```kotlin
data class Order(val id: OrderId, var status: OrderStatus, var total: Money)
```

</DrawnAnnotation>
</DrawnAnnotation>

<v-click at="2">

<DrawnAnnotation type="underline" text='auditService.log("Checkout: ", order)' :at="4" color="#E66D17" label="stores the reference, serializes it later" :geometry="{ label: { x: 0.66, y: 0.72, width: 0.5 }, connector: { start: { x: 0.46, y: 0.37 }, control: { x: 0.58, y: 0.5 }, end: { x: 0.62, y: 0.66 } } }">

```kotlin
val order = orders.findById(OrderId(42))
auditService.log("Checkout: ", order)
refundService.cancel(order)              // order.status = CANCELLED, total = 0
auditService.log("Cancelled: ", order) 
```

</DrawnAnnotation>

</v-click>

<v-click at="3">

<DrawnAnnotation type="underline" text="Checkout: CANCELLED, 0.00 EUR" :at="3" color="#E66D17" >

```console
10:02 Order#42 Checkout: CANCELLED, 0.00 EUR
10:02 Order#42 Cancelled: CANCELLED, 0.00 EUR
```

</DrawnAnnotation>

</v-click>

<KtMascot v-click.hide="4" variant="thinking" style="left: 30px; bottom: 5px; height: 180px; width: 180px" />
<KtMascot v-click="4" variant="face-palm" style="left: 50.5px; bottom: 0; height: 190px; width: 152px" />


<!--
No concurrency here: one thread, in order. The audit log keeps a reference and reads it later (batching, async writes). log() is correct if nobody mutates; cancel() is correct if nobody else holds the order. The bug is only in the combination.
-->

--- 

# Silently changing the data

The shipping should be free if the total is over 50.00 EUR.
Otherwise, it costs 4.99 EUR.

Converting to EUR to check that:

<DrawnAnnotation type="underline" text="order.total = order.total.convertTo(EUR)" :at="1" color="#E66D17" label="The order is now in EUR, but it was paid in USD!" :geometry="{ label: { x: 0.6, y: 0.8, width: 0.7 }, connector: { start: { x: 0.538, y: 0.556 }, control: { x: 0.58, y: 0.555 }, end: { x: 0.57, y: 0.745 } } }">

```kotlin
data class Order(val id: OrderId, var status: OrderStatus, var total: Money)

fun shippingQuote(order: Order): Money {
    // "normalize" the currency
    order.total = order.total.convertTo(EUR)   
    return if (order.total.amountMinor > 5000) Money(0, EUR) else Money(499, EUR)
}
```

</DrawnAnnotation>

<KtMascot variant="face-palm" style="left: 50.5px; bottom: 0; height: 190px; width: 152px" />

---

# A cache that never hits

```kotlin
val quotes = HashMap<Order, Money>()

fun quoteFor(order: Order): Money = quotes.getOrPut(order) { shippingQuote(order) }
```

```console
Quote for #42: cache miss, computing…
Quote for #42: cache miss, computing…  ← the key changed after it was stored!
```


<KtMascot variant="face-palm" style="left: 50.5px; bottom: 0; height: 190px; width: 152px" />

<!--
getOrPut runs the lambda first and only then puts the key, which by then is the EUR version. A data class's hashCode uses the var properties, so a fresh #42 from the database (in USD) never matches the stored key. The cache only grows, and the caller's order changed currency as a side effect.
-->

---

# No `var` in a data class

<DrawnAnnotation type="circle" text="val" occurrence="2" :at="1">
<DrawnAnnotation type="circle" text="val" occurrence="3" :at="1">

```kotlin
data class Order(val id: OrderId, val status: OrderStatus, val total: Money)

fun cancel(order: Order): Order = 
    order.copy(status = OrderStatus.CANCELLED, total = Money(0, EUR))
```

</DrawnAnnotation>
</DrawnAnnotation>

<v-click :at="2">

```kotlin
auditService.log("Checkout: ", order) 
val cancelled = refundService.cancel(order)
```

```console
10:02 Order#42 Checkout: PAID, 32.99 EUR
```

</v-click>

<v-click :at="3">

```kotlin
order.total = order.total.convertTo(EUR) // [!error total 'val' cannot be reassigned.]
```

</v-click>

<KtMascot variant="approving" style="left: 50.5px; bottom: 0; height: 190px; width: auto" />

<!--
A change is now a new value returned to the caller. The audit entry and the cache key can't change under anyone's feet. If the caller drops the result of cancel(), the return value checker catches it.
-->

---

# Is it immutable now?

<DrawnAnnotation type="underline" text="List<Line>" :at="1">
<DrawnAnnotation type="underline" text="Money" :at="1">

```kotlin
data class Placed(val lines: List<Line>, val total: Money)
```

</DrawnAnnotation>
</DrawnAnnotation>

<KtMascot variant="thinking" style="left: 50.5px; bottom: 0; height: 190px; width: auto" />

---
layout: important
---

# Future: deep immutability

---

# Future: deep immutability, checked by the compiler

`val` is shallow: a `val` can still point to a `MutableList` or to an object with `var`s

<DrawnAnnotation type="underline" text="immutable" occurrence="1" :at="2">
<DrawnAnnotation type="underline" text="immutable" occurrence="2" :at="2">
<DrawnAnnotation type="underline" text="immutable" occurrence="3" :at="2">
<DrawnAnnotation type="underline" text="ImmutableList"  :at="3">

```kotlin
immutable value class Money(val amountMinor: Long, val currency: Currency)
immutable value class Line(val item: Item, val quantity: Int, val price: Money)
immutable value class Placed(val lines: ImmutableList<Line>, val total: Money)
```

</DrawnAnnotation>
</DrawnAnnotation>
</DrawnAnnotation>
</DrawnAnnotation>

<v-click>

- Proposal: [KEEP-0454](https://github.com/Kotlin/KEEP/blob/main/proposals/KEEP-0454-better-immutability-value-classes-MFVC.md), feedback in [KT-77734](https://youtrack.jetbrains.com/projects/KT/issues/KT-77734/Better-immutability-in-Kotlin)

</v-click>

<v-click>

- `immutable` value classes: the compiler checks every property, all the way down

</v-click>

<v-click>

- `@Immutable` for regular classes and interfaces, immutable collections in the stdlib

</v-click>

<v-click>

- `copy var` for easy updates: `order.total.amountMinor = 0` compiles to a new `Order`

</v-click>

---
kodee: false
---

# Learn more: immutability talks

<div class="grid grid-cols-2 gap-8 items-center mt-6">
  <img src="./images/talk_screenshots/Immutability KotlinConf 2025.png" alt="Immutability talk, KotlinConf 2025" class="w-full max-h-[380px] object-contain rounded shadow" />
  <img src="./images/talk_screenshots/Immutability KotlinConf 2026.png" alt="Immutability talk, KotlinConf 2026" class="w-full max-h-[380px] object-contain rounded shadow" />
</div>

---
layout: section
kodee: false
---

# Handling errors

---
kodee: false
---

# What could possibly go wrong?

```kotlin
throw IllegalStateException("This should never happen!")
```

<KtMascot variant="thinking" style="left: 30px; bottom: 5px; height: 180px; width: 180px" />

---

# Bad input becomes an exception

```kotlin
@JvmInline value class ItemCode(val value: String) {
    init {
        require(value.matches(Regex("[A-Z]+-\\d{2}"))) { 
            "Invalid item code: $value" 
        }
    }
}
```

<v-click>

```kotlin
val item = ItemCode(request.param("item"))
```

```console
POST /cart → 500 Internal Server Error
java.lang.IllegalArgumentException: Invalid item code: mug-1
(should be MUG-01)
```

</v-click>

---

# The failure should be part of the signature

<DrawnAnnotation type="underline" text="error class InvalidItemCode(val input: String)" :at="1">
<DrawnAnnotation type="circle" text="ItemCode | InvalidItemCode" :at="1">

```kotlin
error class InvalidItemCode(val input: String)

@JvmInline value class ItemCode private constructor(val value: String) {
    companion object {
        fun parse(s: String): ItemCode | InvalidItemCode =
            if (s.matches(Regex("[A-Z]+-\\d{2}"))) 
                ItemCode(s) 
            else 
                InvalidItemCode(s)
    }
}
```

</DrawnAnnotation>
</DrawnAnnotation>

<v-click at="2">

```kotlin
val item = ItemCode.parse(request.param("item")).ifError { return it }
// item: ItemCode from here on
```

</v-click>

<!--
Proposal: KEEP-0462, doesn't compile yet. Same idea as the proposed String.toInt(): Int | InvalidFormat in the stdlib. Exceptions stay for bugs; rich errors are for failures the caller can handle.
-->

---

# Errors compose without wrapper types

<DrawnAnnotation type="circle" text="OrderId | InvalidOrderId" :at="1">
<DrawnAnnotation type="circle" text="Order | OrderNotFound" :at="1">
<DrawnAnnotation type="circle" text="Order | InvalidOrderId | OrderNotFound" :at="2">


```kotlin
error class InvalidOrderId(val input: String)
error class OrderNotFound(val id: OrderId)

fun OrderId.Companion.parse(s: String): OrderId | InvalidOrderId
fun OrderRepository.findById(id: OrderId): Order | OrderNotFound

// Order | InvalidOrderId | OrderNotFound
val order = OrderId.parse(raw)|.let { orders.findById(it) }
```

</DrawnAnnotation>
</DrawnAnnotation>
</DrawnAnnotation>

<v-click at="3">

```kotlin
when (order) {
    is Order          -> ok(render(order))
    is InvalidOrderId -> badRequest("Not an order id: ${order.input}")
    is OrderNotFound  -> notFound("Order #${order.id} not found")
}
```

</v-click>

<!--
|. is the error-safe call: if the left side is an error, it's passed through; otherwise the call runs. The error types add up. The when is exhaustive without else: adding a new error breaks it.
-->

---

# Future: rich errors

<div class="grid grid-cols-[1fr_1.2fr] gap-8 items-center mt-6">
<div>

- Proposal: [KEEP-0462](https://github.com/Kotlin/KEEP/blob/main/proposals/KEEP-0462-rich-errors.md)

- Discussion: [KEEP #487](https://github.com/Kotlin/KEEP/discussions/487)

- Feedback: [KT-68296](https://youtrack.jetbrains.com/issue/KT-68296)

</div>
<img src="./images/talk_screenshots/Rich%20errors%20KotlinConf%202025.png" alt="Rich errors talk, KotlinConf 2025" class="w-full max-h-[380px] object-contain rounded shadow" />
</div>

---

# Additional safety from the language

<SafetyGrid>
  <SafetyCard v-click icon="i-ph-tag" title="Domain nouns" code="value class OrderId(val value: Long)">Inline value classes</SafetyCard>
  <SafetyCard v-click icon="i-ph-lock-key" title="Unsafe on purpose" code="@OptIn(RawCardAccess::class)">Opt-in to dangerous operations</SafetyCard>
  <SafetyCard v-click icon="i-ph-snowflake" title="Immutability" code="data class Order(val items: List&lt;Item&gt;)">Prefer <code>val</code> and read-only data</SafetyCard>
  <SafetyCard v-click icon="i-ph-warning-circle" title="Rich errors" code="fun parse(s: String): OrderId | InvalidOrderId">Failures are part of the signature</SafetyCard>
</SafetyGrid>

---
layout: important
mascot: drinking
kodee: false
---

# Choose your language as part of the agent harness

How well does it set guardrails and help prevent mistakes?

<style>
.kt-important .kt-body p {
  font-size: 52px;
  line-height: 1.2;
}
</style>

<!--
Back to the opening question: the language still matters.
The type system is the guardrail: the more mistakes it rules out at compile time, the less you have to catch in review.
-->

---
layout: closing
kodee: false
---

# Thank you!

---