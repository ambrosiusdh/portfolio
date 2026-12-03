<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const copy = 'projects.items.bloom-app.checkout'
const steps = ['validate', 'save', 'update', 'commit'] as const
const sourceRoot =
  'https://github.com/ambrosiusdh/bloom-app/blob/main/bloom-app-service/src/main/java/com/bloom/app/service/impl/'
const concurrentCheckoutTest =
  'https://github.com/ambrosiusdh/bloom-app/blob/1407695993e92d72b10c8cf2db988d33590ab1cc/bloom-app-boot/src/test/java/com/bloom/app/CashSessionPostgreSqlIntegrationTest.java#L845-L879'
</script>

<template>
  <div class="checkout-details">
    <section aria-labelledby="checkout-transaction">
      <h3 id="checkout-transaction" tabindex="-1">{{ t(`${copy}.title`) }}</h3>
      <ol class="checkout-flow" role="list">
        <li v-for="step in steps" :key="step">{{ t(`${copy}.${step}`) }}</li>
      </ol>
      <p>{{ t(`${copy}.failure`) }}</p>
      <a :href="`${sourceRoot}SaleServiceImpl.java#L47-L98`">{{
        t(`${copy}.checkoutSource`)
      }}</a>
    </section>

    <section aria-labelledby="inventory-trace">
      <h3 id="inventory-trace" tabindex="-1">{{ t(`${copy}.auditTitle`) }}</h3>
      <p>{{ t(`${copy}.auditDescription`) }}</p>
      <figure>
        <figcaption>{{ t(`${copy}.example`) }}</figcaption>
        <dl>
          <div>
            <dt>{{ t(`${copy}.sku`) }}</dt>
            <dd>DEMO-001</dd>
          </div>
          <div>
            <dt>{{ t(`${copy}.movement`) }}</dt>
            <dd>OUT · −2</dd>
          </div>
          <div>
            <dt>{{ t(`${copy}.stock`) }}</dt>
            <dd>12 → 10</dd>
          </div>
          <div>
            <dt>{{ t(`${copy}.reference`) }}</dt>
            <dd>SALE-DEMO-001</dd>
          </div>
          <div>
            <dt>{{ t(`${copy}.recordedAt`) }}</dt>
            <dd>
              <time datetime="2026-11-15T09:30:00Z">2026-11-15 09:30 UTC</time>
            </dd>
          </div>
        </dl>
      </figure>
      <a :href="`${sourceRoot}StockMovementServiceImpl.java#L32-L95`">{{
        t(`${copy}.auditSource`)
      }}</a>
    </section>
    <section aria-labelledby="concurrent-checkout">
      <h3 id="concurrent-checkout" tabindex="-1">
        {{ t(`${copy}.concurrentTitle`) }}
      </h3>
      <p>{{ t(`${copy}.concurrentDescription`) }}</p>
      <a :href="concurrentCheckoutTest">{{ t(`${copy}.concurrentSource`) }}</a>
    </section>
  </div>
</template>

<style scoped>
.checkout-details {
  display: grid;
  gap: var(--space-5);
  margin-block-start: var(--space-5);
}

h3,
p,
figure,
dl,
dd {
  margin: 0;
}

h3 {
  margin-block-end: var(--space-2);
  scroll-margin-block-start: var(--space-4);
  font-size: var(--text-lead);
}

.checkout-flow {
  display: grid;
  gap: var(--space-2);
  margin: var(--space-3) 0;
  padding: 0;
  list-style: none;
}

.checkout-flow li,
figure {
  padding: var(--space-3);
  border: 1px solid var(--color-divider);
  border-radius: var(--radius-card);
  background: var(--color-tint);
}

.checkout-flow li {
  display: grid;
  position: relative;
  align-content: center;
  color: var(--color-accent);
  font-weight: 650;
}

.checkout-flow li:not(:last-child)::after {
  position: absolute;
  inset-block-start: 100%;
  inset-inline-start: 50%;
  block-size: var(--space-2);
  border-inline-start: 1px solid var(--color-border);
  content: '';
}

figure {
  margin-block-start: var(--space-3);
}

figcaption {
  margin-block-end: var(--space-3);
  font-weight: 650;
}

dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

dt {
  color: var(--color-muted);
  font-size: var(--text-small);
}

dd {
  font-family: var(--font-mono);
  font-size: var(--text-small);
  overflow-wrap: anywhere;
}

a {
  display: inline-flex;
  min-block-size: var(--size-control);
  align-items: center;
}

@media (min-width: 42rem) {
  .checkout-flow {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .checkout-flow li:not(:last-child)::after {
    inset-block-start: 50%;
    inset-inline-start: 100%;
    inline-size: var(--space-2);
    block-size: 0;
    border-block-start: 1px solid var(--color-border);
    border-inline-start: 0;
  }
}
</style>
