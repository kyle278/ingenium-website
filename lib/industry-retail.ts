import type { Industry } from "./industry-types";

export const retail: Industry = {
  slug: "specialist-retail",
  name: "Specialist retail",
  title: "Retail EPOS & Ecommerce Integration in Ireland | Ingenium",
  description: "Can your till and online shop sell the same item twice? Test stock reservations and see how we help Irish retailers connect payments and click and collect.",
  headline: "Retail EPOS and ecommerce integration",
  intro: "You sell the last pair of size eights at the counter. A minute later, an online order comes in for the same pair. We help Irish retailers connect their till and website so both know what’s left to sell.",
  cta: "Discuss your shop",
  problemTitle: "Can your shop sell the last pair twice?",
  problems: [
    ["We have six in stock, but none in that size.", "Check whether your till and website count each size and colour separately. A total for the whole range can hide a sold-out option."],
    ["Someone sold the order I’d put aside.", "Find out when a collection order stops being available at the till and who marks it ready for the customer."],
    ["The customer tapped, then the till froze.", "Staff need a way to check the payment against the original sale before asking the customer to tap again."],
  ],
  methodTitle: "How we connect your till and online shop",
  steps: [
    ["Trace one sale", "We map what happens to one item from barcode scan to payment and collection. You see where stock changes and where staff have to update a second system."],
    ["Check your current setup", "We check what your electronic point of sale (EPOS) and website can share. You get a written recommendation on what to keep, configure or replace."],
    ["Connect the stock records", "If you go ahead with implementation, we match product codes across both systems and agree when an order reserves stock and when a cancellation releases it."],
    ["Rehearse a busy Saturday", "We test two buyers trying to pay for the last item. Staff practise checking an interrupted payment and handling an uncollected order."],
  ],
  proofTitle: "How Nitro shares stock across the till and website",
  proof: "We built a custom till and online shop for Nitro Sports Supplements. Nitro kept SumUp for card payments. In a test with ten units on hand and nine reserved online, the till refused a sale of two. Only one was available.",
  price: "Discovery starts at €2,500 for one workflow, such as click and collect. You receive a process map, options and a written recommendation. We quote separately for implementation and integrations.",
  questions: [
    ["Can we keep our existing till?", "Possibly. We check whether your model and software plan let the website read stock and reserve the right item. A nightly export can update a catalogue but leaves a gap between sales."],
    ["Can we keep our card machines?", "Nitro kept SumUp. For your shop, we check the terminal model, payment provider and how staff can match a payment to an order before recommending any changes."],
    ["Do we need to rebuild the product list?", "Start with a sample export. We look for missing barcodes, duplicate codes and different names for the same size or flavour. That shows how much of the list you can reuse."],
    ["When should we tell customers their order is ready?", "Once staff have picked the exact item and put it aside. A customer can receive an order acknowledgement first and a separate collection message when the item is ready."],
    ["What if we sell by showroom appointment?", "A product catalogue may be enough. For Holland Pianos, the enquiry tells staff which instrument caught the buyer’s eye so they can discuss a visit."],
    ["What affects the cost of the build?", "Count the individual options you sell, the locations holding stock and the systems that need to exchange orders. Ask for hardware, software subscriptions, payment fees and support to be listed separately."],
  ],
  checkTitle: "Could your shop pass the last-item test?",
  checks: [
    ["Do both systems identify the same size and colour?", "Compare two sizes of one product. Match each till code to the right option online, even if the systems use different codes."],
    ["Does each checkout stop the other selling the last item?", "Sell the last test unit at the till and check that the website blocks payment. Reset the stock, reserve the item online and check that the till blocks the sale."],
    ["Can staff check an interrupted card payment before trying again?", "Write down where staff can look up the original transaction and who can resolve an uncertain result."],
    ["Can staff release a cancelled collection order exactly once?", "Cancel a test order and compare the available quantity before and after. Check whether a manual shelf update would add the same unit twice."],
  ],
  callTitle: "Tell us where your stock figures disagree.",
  callCopy: "Bring the names of your till and website software to a free 15-minute call. Talk us through what staff saw and what the customer received. Leave out customer and card details.",
};
