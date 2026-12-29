import { showcaseProjects } from "./current-projects";
import { getProjectBadge, projectPathFor } from "./project-status";

type Study = {
  title: string;
  summary: string;
  steps: [string, string][];
  question: string;
  answer: string;
  related: string;
};

const copy: Record<string, Study> = {
  "nitro-sports-supplements": {
    title: "A custom POS and online store for Nitro Sports Supplements",
    summary: "We built a custom point of sale for Nitro Sports Supplements so the shop and website could share stock by flavour and pack size, with SumUp handling payments.",
    steps: [
      ["Three ways to find a product", "The homepage title and search description introduce Nitro as a sports nutrition shop. Someone ordering their usual protein powder may know the brand and flavour. A first-time visitor might only know the category. We gave Nitro a prominent search field, brand navigation and shortcuts for protein, creatine, pre-workout and hydration."],
      ["One stock record per flavour and pack size", "We mapped each combination of flavour and pack size to a separate catalogue variant. The choice carries its own identifier, availability and price. Product images can be shared across the range or attached to an individual option. A shopper can compare flavours on the same product page."],
      ["What the price on a product card means", "The catalogue takes its starting price from available options with a published price. A sold-out flavour can stay visible without setting an unrealistically low starting price. Missing prices stay unset so an unpriced item cannot appear to be free."],
      ["Keeping the bag consistent", "A product can be republished while someone is shopping. The catalogue matches existing products by their identifiers and maintains a lookup for each variant. The cart integration passes a conflict back to the storefront when the order needs attention."],
      ["Returning to a saved basket", "The website can restore the selected flavour and subtotal on a later visit. A saved basket records an intention to buy. When the customer returns, checkout still has to check availability against sales at the counter."],
      ["Collection or delivery", "A customer collecting a purchase can skip entering a delivery address. For delivery, the customer reviews the destination and confirms it. Changing a detail requires another review before moving on."]
    ],
    question: "How do you test an online supplement shop before launch?",
    answer: "Take one product with two flavours at different prices. Mark the cheaper one unavailable, check the category page, choose the remaining flavour and open the bag. Compare the flavour, quantity and price at each step. Then change availability before checkout and make sure the customer gets a chance to review the order.",
    related: "holland-pianos"
  },
  "epx-interiors": {
    title: "Web design for a painting and decorating business",
    summary: "EPX Interiors brings painting, wallpapering and specialist finishes into a four-step quote request, with a gallery for homeowners comparing the work.",
    steps: [
      ["Start with the finish", "A homeowner might recognise a finish in a photograph before they know its name. We paired examples of the work with distinct routes for painting and decorating, wallpapering and specialist ceilings."],
      ["Carry the service into the quote", "The service buttons feed the chosen category into the quote form. Someone who starts on a wallpapering page can continue with that selection. A general quote button also serves customers who have several jobs in mind."],
      ["Give the enquiry a reference", "The four-step form shows progress and allows a customer to go back. Once the enquiry is accepted, the confirmation displays a reference that the customer can use when calling about the same job."]
    ],
    question: "What should a decorator check before launching a quote form?",
    answer: "Open the form from two different service pages on a phone. Check that the selected work survives a trip back to the previous step, and that the reference on the final screen matches the enquiry the office receives.",
    related: "farrell-cleaning"
  },
  "holland-pianos": {
    title: "A piano catalogue with showroom enquiries",
    summary: "How Holland Pianos connects upright and grand piano listings to showroom enquiries while giving owners a direct route to tuning, restoration and hire.",
    steps: [
      ["Start with the instrument", "We organised the piano catalogue around upright and grand ranges. This gives a buyer a starting point even when they have yet to choose a manufacturer or model."],
      ["Make space for a showroom visit", "The site puts the collection alongside contact and showroom information. A visitor comparing instruments can move from a shortlist to a conversation about trying one in person. The history, team and qualifications pages explain who will advise them."],
      ["Give owners their own route", "A family moving a piano has a different question from a first-time buyer. Dedicated tuning, restoration, moving and hire pages let visitors go directly to the relevant service without browsing the sales catalogue."]
    ],
    question: "When is a showroom enquiry more useful than an online checkout?",
    answer: "Consider what still needs to happen after someone chooses a model. If the buyer wants to hear the individual instrument, try the action or discuss access for delivery, a named instrument and a clear way to arrange a visit are useful next steps.",
    related: "nitro-sports-supplements"
  },
  "earth-and-aura": {
    title: "Class and private bookings for a yoga and Pilates studio",
    summary: "See how Earth & Aura handles group class bookings, private appointment availability and guided enquiries for yoga and Pilates clients.",
    steps: [
      ["Choosing a practice", "The homepage introduces yoga, Pilates and wellbeing together. The main invitation takes an undecided visitor towards the practices on offer. A second route explains the thinking behind the studio."],
      ["Meeting the teacher", "A dedicated introduction to Laura and photography from the practice give prospective students a sense of who will lead a session. The page makes room for that decision before asking for a booking."],
      ["Returning for another class", "The class booking action sits in the main navigation. Someone who knows the studio can go straight there without retracing the introduction."]
    ],
    question: "How can one studio site serve a new visitor and a regular?",
    answer: "Ask a newcomer to explain the difference between the available sessions using the site. Then ask a regular to find the next booking step from the homepage. The two journeys should be easy to find independently.",
    related: "connie-byrne-yoga"
  },
  "connie-byrne-yoga": {
    title: "A Carlow yoga teacher’s class booking website",
    summary: "Connie Byrne Yoga helps students compare Hatha, Vinyasa Flow, beginner classes and workshops before choosing a class to book.",
    steps: [
      ["Show the choices early", "We brought the class options onto the homepage. A student can compare named styles with a dedicated beginners option and workshops without having to understand every term first."],
      ["Build familiarity with the teacher", "The navigation puts Connie’s introduction and student testimonials alongside the class information. Someone attending alone for the first time can learn about the teacher and read other students’ experiences."],
      ["Keep booking close", "The introduction offers two paths. Students who recognise their class can go to booking. Anyone still deciding can explore the options first. The navigation repeats the booking action for returning students."]
    ],
    question: "Should a yoga teacher list classes by style or experience?",
    answer: "A class name helps an experienced student find a preferred practice. A clearly labelled beginner route helps someone who has never heard of a style. Show both entry points and check that each leads to a recognisable class choice.",
    related: "earth-and-aura"
  },
  "byf-portarlington": {
    title: "A gym programme finder and member booking app",
    summary: "Explore the BYF Portarlington gym programme finder and separate member area for timetables, bookings and family access.",
    steps: [
      ["Choose a programme", "The design introduces the facility as a single club. Programme navigation gives a visitor interested in jiu jitsu a different starting point from someone looking for fitness training."],
      ["Plan a first session", "The introductory action and contact route give a prospective member somewhere to start before they know the club’s timetable or terminology."]
    ],
    question: "What should a multi-programme gym test?",
    answer: "Ask two prospective members with different goals to choose their first session. Check whether each can identify a suitable programme and explain what they would do next.",
    related: "attic-jiu-jitsu"
  },
  "taking-care-of-beauty": {
    title: "Online appointments for a nail and beauty salon",
    summary: "This sample salon website pairs examples of nail treatments with prices, a therapist introduction and a route to an appointment.",
    steps: [
      ["Show the finish", "The concept frames the opening message with close-up examples of nail work. A dedicated treatment and pricing route gives the visitor somewhere to check what a service involves."],
      ["Choose a treatment", "The design offers a direct appointment action and a separate way to discover the therapist’s work. A location link helps customers check the journey before choosing a time."]
    ],
    question: "What makes a salon booking link useful?",
    answer: "Compare the treatment names on the price list with the names in the appointment picker. A customer who has chosen a finish should be able to recognise the same service when choosing a slot.",
    related: "earth-and-aura"
  },
  "tantrum": {
    title: "A wedding and event band website",
    summary: "The Tantrum design lets couples and event organisers preview a performance, explore the set and move on to a date enquiry.",
    steps: [
      ["Hear the band", "The opening screen pairs a performance preview with a date enquiry. Someone comparing several bands can sample the sound before starting a conversation."],
      ["Plan the occasion", "Separate routes for weddings, performances and the set help organisers move from musical taste to the practical details of the event."]
    ],
    question: "What should a band ask about a potential booking?",
    answer: "Start with event date, venue or town and occasion. Those details let the band check availability and travel before asking the organiser to settle on a running order.",
    related: "holland-pianos"
  },
  "kennypm": {
    title: "A construction project management consultancy website",
    summary: "Explore the KennyPM construction consultancy design, with site footage, management responsibilities and a downloadable five-step project brief.",
    steps: [
      ["Introduce the person responsible", "The design names the project lead beside site photography. Prospective clients can see whose experience they are considering before looking through the consultancy’s work."],
      ["Make the brief easier to start", "The service and experience routes sit alongside options to speak with the consultant or request a project brief. These suit owners at different stages of planning."]
    ],
    question: "Which details belong in a first construction enquiry?",
    answer: "The project stage, location and next decision usually give a consultant enough context to start. Someone comparing initial costs needs a different conversation from an owner seeking support on site.",
    related: "epx-interiors"
  },
  "attic-jiu-jitsu": {
    title: "Family bookings for a Carlow jiu jitsu academy",
    summary: "How the Attic Jiu Jitsu build lets a parent book classes for individual students and manage family memberships from one account.",
    steps: [
      ["Welcome the first visit", "The introduction places the academy in Carlow and gives a new student an immediate starting action. Information about the academy and a gallery help explain the setting."],
      ["Find regular training", "Classes, memberships and the timetable have separate entry points. An existing student can check training times without repeating the joining journey."]
    ],
    question: "Can a complete beginner find the right class?",
    answer: "Give a new visitor one task on a phone. Find a suitable first session and explain how to attend. If they have to interpret belt levels or membership terms first, the introductory route needs more detail.",
    related: "byf-portarlington"
  },
  "emerald-golf-distribution": {
    title: "A golf equipment catalogue and retail concept",
    summary: "The Emerald Golf Distribution sample puts an electric trolley range alongside product information, shopping and trade enquiries.",
    steps: [
      ["Introduce the equipment", "The concept uses a large product view to introduce the trolley and a dedicated route to explore its features. Visitors can examine the equipment before opening the wider collection."],
      ["Separate buyers and retailers", "The shop and collection support individual shoppers. A separate enquiry design gives a potential stockist a way to explore the range without placing a consumer order."]
    ],
    question: "Does a distributor need a separate trade website?",
    answer: "First check what the trade buyer needs. A stockist asking about supply can start with an enquiry on the catalogue. Account-specific pricing and repeat wholesale ordering would need a separate scope.",
    related: "nitro-sports-supplements"
  },
  "fight-factory-pro-wrestling": {
    title: "A professional wrestling school website",
    summary: "The Fight Factory build introduces academy training, the school community and a route for prospective wrestlers to get started.",
    steps: [
      ["Show the training environment", "In-ring photography and the school introduction put the emphasis on learning. A prospective student can see the kind of setting they would be joining."],
      ["Move from interest to training", "The design separates training information from school and community content. A prominent starting action offers a direct route for someone ready to enquire."]
    ],
    question: "How can a wrestling school separate fans from prospective students?",
    answer: "Label the training route explicitly. Ask someone interested in a first session and someone following the school’s news to find their respective next steps from the same screen.",
    related: "attic-jiu-jitsu"
  }
};

export const websiteStudies = showcaseProjects.flatMap(project => {
  const study = copy[project.slug];
  if (!study) return [];
  const badge = getProjectBadge(project.url, project.slug);
  return [{ project, ...study, badge, path: projectPathFor(project.slug) }];
});
