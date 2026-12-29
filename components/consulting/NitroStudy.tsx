import Link from "next/link";
import StockExample from "./StockExample";

export function NitroOpening() {
  return <>
    <section className="consult-split consult-section" id="details">
      <div><p className="consult-label">The retail brief</p><h2>One shelf supplying two shops</h2></div>
      <div>
        <p>Nitro Sports Supplements needed to sell sports nutrition products at a physical counter and through its online store. We built a custom point of sale (POS) and connected both checkouts to one stock record for each product option. Nitro kept SumUp for card payments.</p>
        <p>Think about the last 1 kg tub of a particular flavour. If a sale at the counter leaves the website showing one available until the end of the day, a second customer can order something the shop cannot dispatch. Even a short delay matters if both customers are paying at once.</p>
        <p>We separated two decisions. The shared catalogue decides whether a unit is available to sell. SumUp handles the card payment. A successful payment then lets the order system record the sale against the right flavour and pack size.</p>
      </div>
    </section>
    <StockExample />
    <section className="consult-section consult-method">
      <div><p className="consult-label">Custom retail EPOS</p><h2>What happens at the counter?</h2>
        <p>The register uses the same products and stock as the website. Staff can serve a customer, park a basket or take a payment without maintaining a second product list.</p></div>
      <ol>
        <li><h3>Identify the exact pack</h3><p>Each combination can have its own barcode and product code. Scanning a chocolate 1 kg tub should identify that pack even when the same range includes a 2 kg tub with similar packaging.</p></li>
        <li><h3>Park an unfinished sale</h3><p>A customer might leave the counter to check another product. A parked basket keeps the selection without holding stock indefinitely. When staff resume the sale, the till checks quantities and prices again.</p></li>
        <li><h3>Reserve before taking a card payment</h3><p>At checkout the register requests the exact units in the basket. Both sales channels count existing reservations. A competing checkout that asks for more than remains available must stop before promising the customer those items.</p></li>
        <li><h3>Record cash and card sales</h3><p>For cash, the till records the sale and the stock change together. For a card, the stock stays reserved while the payment result is checked. The order retains the sales channel, register and shift so the shop can trace the transaction later.</p></li>
      </ol>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">SumUp integration</p><h2>How Nitro kept its payment provider</h2></div>
      <div>
        <p>A retailer changing its till has two separate jobs to consider. One is managing products, prices and orders. The other is accepting card payments. Nitro wanted a different way to manage stock and had already chosen SumUp for payments.</p>
        <p>On the website, the checkout links the pending order to a SumUp checkout before displaying the payment widget. The order system can then match a payment result to a specific sale. At the counter, the register associates the card transaction with the sale in progress.</p>
        <p>One important question is what happens if a customer taps their card and the till loses its connection. An uncertain result needs checking before staff take another payment or release the stock. The POS keeps unresolved transactions available for review and prevents closing the shift with an unresolved sale.</p>
      </div>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Catalogue migration</p><h2>How to bring a SumUp product list into an online shop</h2></div>
      <div>
        <p>We built an import preview to group the rows for one product and match repeat uploads to existing records. It flags conflicting identifiers and negative quantities for review. A repeat import can preserve descriptions and other content the retailer has already edited for the website.</p>
        <p>The catalogue also separates where a product appears from how much stock exists. A shop can keep a counter-only item off the website. The public listing can show ingredients, allergens, directions and nutrition information where supplied, while purchasing costs and reorder settings remain private.</p>
        <p>Adding a flavour creates a fresh stock record starting at zero. Retiring a combination keeps its history. That matters when a customer returns with a receipt for a size the shop no longer sells.</p>
      </div>
    </section>
  </>;
}

export function NitroVerification() {
  return <>
    <section id="verification" className="consult-section consult-split">
      <div><p className="consult-label">What we tested</p><h2>Two checkouts competing for the same stock</h2>
        <p>These are examples from the shared POS test suite and Nitro storefront checks. The quantities are simulated. They describe system behaviour under test and tell us nothing about Nitro’s sales volume.</p></div>
      <ul className="consult-statement-list">
        <li><strong>Ten units on hand, nine reserved online</strong><p>A till request for two units exceeded the one remaining available. The system rejected it. The physical count stayed at ten while the online order was pending.</p></li>
        <li><strong>One SumUp sale, two confirmations</strong><p>A test sale for two units started with ten in stock. The same confirmation was processed twice. The final count was eight, with one sale recorded.</p></li>
        <li><strong>One unavailable flavour and pack size</strong><p>Storefront checks covered exact option combinations, different prices, sale prices and unavailable packs on desktop and mobile. The shop disables an unavailable selection without silently swapping in another flavour.</p></li>
      </ul>
    </section>
    <section className="consult-section consult-split">
      <div><p className="consult-label">Planning a similar project</p><h2>Do you need a custom till?</h2></div>
      <div>
        <p>Start by asking your current provider to demonstrate a sale against the last available item, an interrupted card payment and a return. If the till and website already handle those cases together and your team can reconcile them, a smaller integration may be enough.</p>
        <p>For a custom build, separate the initial catalogue cleanup, till software, payment integration and staff training from the ongoing cost of hardware, support and transaction fees. Count the combinations you sell. Fifty product names can represent hundreds of separately stocked packs.</p>
        <div className="consult-actions"><Link href="/ecommerce" className="consult-link">Explore e-commerce implementation →</Link></div>
      </div>
    </section>
  </>;
}
