type Brief = {
  audience: string;
  sections: [string, string, string, ...string[]][];
  questions: [string, string][];
};

export const projectBriefs: Record<string, Brief> = {
  "nitro-sports-supplements": {
    audience: "retailers selling online and in store",
    sections: [
      ["Advanced tracking", "Which products did a shopper consider before checkout?",
        "With analytics enabled, Nitro can follow a recorded journey from a product view through a flavour selection, a basket change and the start of checkout. Saving the basket also carries the available visitor and session references. Those references let the team connect a saved basket to earlier activity in the same recorded journey.",
        "For example, the team can look for shoppers who selected a pack, added it to the bag and reached delivery review. On-site search tracking records the length of the query. Delivery tracking records the review step without including the address. A checkout start alone does not establish a paid order. Customers can still use their basket with optional analytics off."],
      ["Measuring the change", "How would you know the stock count is working?",
        "For one week, record each order that needs a substitution, refund or call because a pack is missing. Compare that with a similar trading week after connecting the systems. Count by flavour and size. A total across the range can hide a shortage of one pack and a surplus of another.",
        "At closing time, choose a fast-selling item and compare the shelf count with completed sales, pending payments and recent adjustments. A reservation explains why an item can still be on the shelf while the website cannot sell it. A physical discrepancy needs a separate stock check."]
    ],
    questions: [
      ["How do I keep online and in-store stock in sync?", "Give the till and website the same stock record for each sellable item. Check that record when either customer starts paying, keep track of units already promised and record a completed sale once. Refreshing a product page alone cannot protect the last item."],
      ["Can I keep SumUp if I change my POS system?", "Nitro kept SumUp while we built the register and online shop. For another retailer, we would check the exact reader model, account and online payment setup first. Connecting a merchant account and taking a payment through a particular reader are separate tests."],
      ["Does adding something to a basket reserve it?", "In this design, a saved online basket or parked till sale can be reopened later. The hold begins at checkout. Otherwise an abandoned basket could keep the last tub unavailable to paying customers."],
      ["Does the product page always show the latest quantity?", "Stock changes are published back to the website. A page left open on a shopper’s phone may still show an earlier position. The checkout checks the shared balance again before accepting the order."],
      ["What happens when an online payment fails?", "Once the payment is confirmed as cancelled or failed, the hold can be released. A payment with an unknown outcome is different. Staff need to check the transaction before making the unit available again."],
      ["Can a retailer sell different products in store and online?", "Yes. Each channel has its own visibility settings. A shop can keep a counter-only item in the retail catalogue, publish selected ranges online and share quantities for products sold through both."],
      ["What about refunds and damaged stock?", "Separate the decision to repay the customer from the decision to put an item back on sale. Test a partial return against the original order and check what the system does if the same refund confirmation arrives twice. A damaged item needs a separate stock decision."],
      ["Will one stock pool work for several branches?", "It can work if the branches genuinely fulfil orders from the same supply. If a customer needs to know which branch holds a specific tub, the system needs quantities by location and a transfer process. Nitro’s shop-and-website example illustrates one shared pool."]
    ]
  },
  "epx-interiors": {
    audience: "painting and decorating contractors",
    sections: [
      ["Local SEO and advanced tracking", "How did a homeowner reach the quote form?",
        "We worked on search visibility for painting, wallpapering and stretch ceilings in Carlow. The site gives customers a clear service area, a gallery and answers about preparation and repairs. We also configured the preferred website address and checked the sitemap and search discovery setup.",
        "With analytics permission, a quote request carries visitor and session references alongside available campaign information. This lets the team connect a submitted quote to recorded activity such as changing the colour preview or following a service link. A submitted form and a phone link click are separate events."],
      ["The enquiry decision", "When a room needs more than paint",
        "Imagine a homeowner in Carlow looking for a quote to redecorate a sitting room. There is a damaged patch beside the window, one wall needs wallpaper and the customer has yet to choose colours. A form that demands a paint specification before allowing an enquiry would make this request difficult.",
        "For EPX Interiors, the website addresses the questions that can hold someone up. The service-area information helps a customer establish whether the business covers their location. The FAQs address choosing colours and combining repairs with a decorating quote. The gallery lets them point to a finish they recognise."],
      ["The four-step form", "What happens if the customer goes back?",
        "A service link starts the request in the relevant category. We gave the form a progress indicator and a way to revisit earlier answers. The customer can check their selection before sending and use the confirmation reference when they telephone.",
        "A useful handover test is to start on the stretch ceiling page and then switch to another service. Inspect the final enquiry to see which choice arrived. Also try sending twice from a slow phone. The EPX form includes short-term checks for repeated requests, with a receipt for accepted submissions."]
    ],
    questions: [
      ["Do painting contractors need a separate page for every town?", "Start with an accurate service area and examples of work customers can recognise. A page for a town earns its place when it shows a real job, the finish, the preparation and information specific to that area."],
      ["When should a decorator show a phone number?", "Keep it easy to find beside the quote route. Someone trying to explain a repair or coordinate several trades may need a conversation before they can describe the work in a form."],
      ["Which photographs help someone request a quote?", "Pair a full-room view with a close detail of the finish and a short description of the work involved. That lets someone distinguish a wall treatment from a ceiling installation when they call."],
      ["How would you measure quote quality?", "For the next few requests, count how many include a service and enough context to arrange a visit. Log the first question the office still has to ask. That is a useful candidate for the next form revision."]
    ]
  },
  "holland-pianos": {
    audience: "showrooms and specialist retailers",
    sections: [
      ["Technical SEO and advanced tracking", "From a search result to a showroom enquiry",
        "We set page titles, descriptions and preferred URLs for the catalogue. A buyer can reach an instrument page directly through search and ask about that piano without starting again on the homepage.",
        "When a visitor accepts analytics, the enquiry can carry visitor and session references, the referring page and campaign details where available. Staff can connect the resulting enquiry with earlier recorded visits and see which instrument the buyer selected. The instrument reference comes from the catalogue, so it remains useful even when analytics is off."],
      ["Catalogue integration", "An enquiry about the exact piano",
        "A customer might compare two previously owned uprights from the same maker. A message that says “I’m interested in the black one” leaves the showroom to reconstruct which instrument the customer saw. With individually listed pianos, that distinction can determine whether a viewing is possible.",
        "We connected the piano pages and sales enquiries to the catalogue. When an enquiry includes a listing, the website looks it up again and attaches the current piano name, product reference, stock code and page address to the enquiry. Staff get the context the visitor already supplied by choosing an instrument."],
      ["Availability", "What if the listing changes before the customer calls?",
        "A browser tab can stay open long after someone first looks at a piano. If the instrument has since been removed, the form explains that the listing is no longer available and directs the visitor to the showroom. A temporary catalogue error prompts a retry instead of telling the buyer the instrument has gone.",
        "On the catalogue itself, availability labels have their own space so a long model name does not displace them. The detail view supports closer inspection of the photographs. Those details matter on a phone when a buyer is comparing several instruments side by side."]
    ],
    questions: [
      ["How do you sell a one-off product through a catalogue website?", "Give each item a stable reference and its own detail page. Let the visitor enquire from there, carry the reference into the enquiry and confirm the current listing before the team arranges a visit."],
      ["Should tuning and restoration sit in the piano catalogue?", "An owner looking for a tuning already has an instrument. A dedicated service page can answer their question more directly. A cross-link from the catalogue can still help a buyer planning future care."],
      ["How can a showroom check that its website sends useful enquiries?", "Open two similar models and send one test enquiry for each. Ask staff to open the corresponding listing using only what came through. Repeat after withdrawing one of the listings."],
      ["What would you measure after launch?", "Compare enquiries with identifiable instruments, appointments arranged and showroom visits attended. Review separately how often an owner looking for a service lands in the sales inbox."]
    ]
  },
  "earth-and-aura": {
    audience: "yoga and Pilates studios",
    sections: [
      ["Classes and appointments", "A place in a class or time with a teacher?",
        "Two people can choose yoga from the same homepage and need different things. One wants a place in a scheduled group session. The other needs to discuss a private appointment. We built separate routes for those decisions at Earth & Aura.",
        "We set the site title and search description around yoga, Pilates and the teacher’s offerings. The timetable leads to the member booking experience for group classes. The private appointment route lets a visitor consider the offering, provider and available time. The guided enquiry form remains available for someone who needs to talk through an option first."],
      ["Changing availability", "What a customer sees when a booking changes",
        "The appointment screen checks the latest offer again while the customer is reviewing it. If payment terms change, the customer can review the new terms without entering their details again. The booking system supplies the available times and the amount due.",
        "We also separated the privacy acknowledgement from the optional email marketing choice. A person enquiring about one session can do that without agreeing to regular updates. Their answers are retained if they open the privacy information partway through the form."]
    ],
    questions: [
      ["Can the same studio website handle group classes and private bookings?", "Yes. Group classes need a timetable and places per session. A private booking needs a service, a provider and an available slot. Both routes can sit under one studio identity while asking different questions."],
      ["What if someone needs help choosing an offering?", "Keep a general enquiry available alongside the timetable. The four-step Earth & Aura enquiry lets a visitor ask about an offering before selecting an appointment."],
      ["Can booking terms vary by session?", "The appointment flow can present a deposit, a full payment or payment at the appointment according to the configured offer. Show the amount due at the point where a customer confirms their choice."],
      ["What should the teacher check before publishing a new class?", "Confirm the venue, date, start time, number of places and which passes apply. Walk through both a first booking and a returning member booking on a phone."]
    ]
  },
  "connie-byrne-yoga": {
    audience: "independent yoga teachers",
    sections: [
      ["The first class", "A visitor who has never tried yoga",
        "Someone who has practised for years might look for a particular teaching style. A first-time visitor may simply want a slower introduction. The class list gives those people two ways in. A short recommendation near the booking links points newcomers towards Beginners or Gentle Flow.",
        "We used the homepage to introduce Connie as a teacher in Carlow before asking visitors to decide. The class summaries, teaching introduction and testimonials answer three different questions. What is the class like? Who teaches it? What have other students experienced?"],
      ["Repeat visits", "From a class description to a booking",
        "The page distinguishes paying for a single session from buying a class pack. Someone who wants to try one class can see that option before deciding whether to make a longer commitment. A returning student has a direct booking route in the navigation.",
        "For a teacher reviewing a similar site, try starting from a link shared in a message. Check the class name on the first screen against the booking destination. A change of wording between those two places can leave a new student unsure which session to select."]
    ],
    questions: [
      ["Does a solo yoga teacher need a large website?", "A single, well-organised page can explain the teaching approach, class choices and booking route. Add a separate page when a workshop or course needs dates, preparation or a booking process of its own."],
      ["How can a new student choose between a drop-in and a class pack?", "Explain which classes the pack covers and where the student can check its validity. Keep a single-session option easy to find if the teacher offers one."],
      ["What helps a local teacher appear for relevant searches?", "Use the teacher’s name, actual teaching area and recognisable class names in visible text. Keep the booking destination accurate when the timetable changes. A visitor needs a way to verify the next session."],
      ["What should a teacher measure?", "Track which class descriptions lead to booking visits and compare them with confirmed first visits where booking records allow. A click alone cannot tell you whether the student attended."]
    ]
  },
  "farrell-cleaning": {
    audience: "domestic and commercial cleaning companies",
    sections: [
      ["Search and enquiry tracking", "Which pages led to a quote request?",
        "We wrote the page title and description and set up tracking for page visits, progress through the three quote steps, submission errors and successful requests. When the form and website share a visitor or session reference, the enquiry can be linked to earlier recorded activity from that browser. That helps distinguish a visitor exploring cleaning options from someone who completed the quote form.",
        "A useful review starts with an accepted request and works backwards. Which service did the customer view? Did they start the quote on that page? The record only shows activity captured by the website. A later agreement by phone needs its own update from the team."],
      ["After the first request", "Why we separated the quote from the site questionnaire",
        "Someone looking for a regular home clean can often answer a few questions from memory. A facilities manager arranging evening cleaning may have to check floor area, site restrictions and access arrangements with a colleague. Putting both sets of questions on the first screen would make each person work through fields meant for the other.",
        "Alongside the initial quote journey we built separate domestic and commercial intake questionnaires. This gave Farrell a way to gather the detail needed for planning once the type of job was known."],
      ["Domestic enquiries", "The difference between a one-off clean and a recurring visit",
        "The domestic questionnaire asks about the property, approximate room counts, priorities, frequency and access. A weekly clean and a one-off intensive kitchen clean could involve the same home but very different work. Recording the priorities gives the team more context than a room count alone."],
      ["Commercial enquiries", "Preparing for a site visit",
        "The commercial route asks for the main contact and site addresses, approximate area, room counts, services and timing. It also covers access, protective equipment and site restrictions. Those details help the team decide what to verify before scheduling the work.",
        "Consider an office that needs cleaning after staff leave. The person asking for the price may not be the person who opens the building. A useful next step is to identify the person responsible for entry before agreeing the first shift."]
    ],
    questions: [
      ["Can one cleaning website handle home and commercial quotes?", "Yes. Identify the service and preferred reply method at the start. Give each type of customer a separate route for the details that affect the work."],
      ["Does a cleaning quote form need to give an instant price?", "Only when the answers are sufficient to price the job reliably. Otherwise, make the next step clear. A site visit, a call or a request for further detail may be more useful than an estimate based on incomplete information."],
      ["What belongs in the initial enquiry?", "Ask what needs cleaning and how the customer wants to hear back. Leave detailed site access information for the appropriate follow-up process."],
      ["How do you test the handover to operations?", "Use a fictional commercial request with an evening start. Ask the quoting team and the supervisor who will confirm access, which service was agreed and what needs checking before the first visit."]
    ]
  },
  "taking-care-of-beauty": {
    audience: "salon owners",
    sections: [
      ["Treatment menu", "From 36 price and duration entries to a specific appointment",
        "The original salon price list was supplied as artwork. We used it as a reference and set the treatments out as readable text. All 36 price and duration entries are available without running the booking software. A customer looking up the length of an appointment can find the answer without starting a booking.",
        "The opening photographs show the therapist’s own nail work. Category shortcuts take visitors to the relevant part of the menu. For a standalone treatment, the booking action carries that service into the availability view so customers can recognise what they picked."],
      ["Appointment availability", "A slot has to fit the service",
        "A short treatment and a longer appointment can have different available times on the same day. The booking connection uses the service, working hours and availability held in the appointment system. Telephone booking remains available for customers who need to check a combination.",
        "The project is shown here as a preview. Payment options depend on the provider configuration and launch checks. The appointment design alone does not establish that a payment method is live."]
    ],
    questions: [
      ["Can a salon customer book straight from the treatment menu?", "Yes. Link each standalone treatment to the matching appointment service. The next screen should show the same treatment and suitable times, without asking the visitor to search a second menu."],
      ["Should a salon publish a photograph of the price list?", "Use text for the price, service name and duration. It is easier to enlarge and search on a phone. Keep photographs for showing the actual work."],
      ["How do you check a treatment change?", "Change one duration in a test schedule. Compare the public menu, available slots and confirmation. A mismatch between those views can cause a customer to book less time than they need."]
    ]
  },
  "attic-jiu-jitsu": {
    audience: "martial arts academy owners",
    sections: [
      ["Local SEO and advanced tracking", "From a beginner’s search to a club enquiry",
        "We added beginner guides and local search information for jiu jitsu in Carlow. Page titles, structured data and the sitemap give the academy a way to publish search updates alongside its class information.",
        "With permission, the website records page changes and selected actions, including phone and email link clicks. We tested the contact form with a fictional enquiry and verified that the submitted record retained its campaign and visitor link. That lets the team review earlier recorded activity leading up to contact. A class reservation is counted separately."],
      ["Family bookings", "One parent managing two students",
        "A parent paying for training and a child taking a place in a class are different people. We built a family booking flow where the person signed in chooses who is training. Staff approve the family relationship. The account then shows the participants that person can manage.",
        "The timetable and membership views use the selected student. Booking a place applies the allowance for that student. A parent can manage a child’s booking without setting up a separate email account for the child."],
      ["Memberships", "What happens when only one person cancels?",
        "Imagine a parent has booked two children into the same class. One can no longer go. Each place has a separate booking, so the parent can release one place and keep the other. The family view brings those bookings together without merging their attendance.",
        "The membership review identifies who pays, who is covered and how many classes are allocated to each person. The staff-approved plan governs the booking. A single household login is not permission to spend another student’s allowance."]
    ],
    questions: [
      ["Can a jiu jitsu academy handle family memberships online?", "A family account can group the people a parent manages while retaining separate student records. The critical check is which student is selected when a place is booked or cancelled."],
      ["Where should beginners start?", "Use the public academy pages for class information and first-visit questions. A returning member should be able to go directly to the timetable and their own bookings."],
      ["How would you test the final place in a class?", "Use two test students and one remaining place. Book one student, then try the second. Cancel the first reservation and check that the place and the correct allowance become available again."]
    ]
  },
  "byf-portarlington": {
    audience: "gyms with multiple programmes",
    sections: [
      ["Programme discovery", "Finding a class before joining the club",
        "The public BYF Portarlington concept uses a programme finder to help people explore the facility from a phone. A first visit begins with what someone wants to train. Existing members are more likely to need the next session and their remaining access.",
        "We kept those tasks separate. The public website can present the programmes without loading the signed-in member application. The member build has dedicated views for the timetable, bookings, membership, family and account."],
      ["Member experience", "Keeping the same student selected on a phone",
        "A member can move between timetable and booking views without losing the selected participant or filters. On desktop the controls sit in a sidebar. On a phone the main destinations sit along the bottom of the screen.",
        "The connection checks covered member routes and restricted access. The club still controls actual plans, class capacities and deadlines. These are implementation details from the build in progress, not an announcement of public enrolment."]
    ],
    questions: [
      ["Should a gym publish its membership calendar to everyone?", "Public programme information can explain what is on offer. A member’s family, bookings, remaining credits and account details belong in the signed-in area."],
      ["Where should staff edit class limits?", "Keep capacity and booking deadlines with the system that accepts a reservation. A second figure hard-coded into a public page can drift from the actual places available."],
      ["What should the mobile test cover?", "Pick a programme and a participant, open an existing booking, then go back. Check that the selected person and filters still describe the session the member intended to book."]
    ]
  },
  "kennypm": {
    audience: "construction project managers",
    sections: [
      ["Explaining the scope", "What does the project manager take responsibility for?",
        "A prospective client can recognise a building in a photograph and still have no idea which decisions the consultant managed. The KennyPM design pairs site footage with a management index. A more detailed page sets out the work involved as the project progresses.",
        "As visitors scroll, management responsibilities and build stages appear alongside the visual material. The telephone route stays available for an owner who already has a specific project to discuss."],
      ["Preparing a first conversation", "A brief the visitor can keep",
        "We built a five-screen project brief that produces a text document on the visitor’s own device. It can open in a dialogue or on a standalone page. The visitor can review the result before deciding what to share.",
        "Completing the brief does not send an enquiry. That distinction matters when measuring the website. A download indicates someone prepared a document. Only a separate contact establishes that the consultant received it."]
    ],
    questions: [
      ["What should a construction consultancy show alongside a project photograph?", "Explain the stage of the build, the responsibility held by the consultant and the decision that needed managing. Attribute work to the correct party and publish only details the client has cleared."],
      ["Should the project brief automatically go to the consultant?", "Only if that is the intended process and the visitor understands it. This version creates a document for the owner. The conversation starts separately by telephone."],
      ["How do you review the quality of the brief?", "Give a fictional project to someone unfamiliar with the consultancy. Ask them to prepare the document, reopen it and identify which issue they would discuss first."]
    ]
  },
  "tantrum": {
    audience: "wedding and event bands",
    sections: [
      ["Comparing packages", "The music needed before the evening set",
        "A couple might want live music for the ceremony and the evening, while another needs someone to play as guests arrive at the reception. The wedding section separates those combinations so visitors can compare what happens at each part of the day.",
        "A dedicated packages page sits alongside the wedding information. We paired the band’s performance photography with sections for hearing the music, exploring the set and asking about a date."],
      ["Checking availability", "What happens when a couple finishes the form?",
        "The hosted preview brings enquiries into one form that prepares an email draft. The visitor still has to open their email application and send it. Until that happens, the band has no enquiry to check against its diary.",
        "An availability enquiry and a confirmed booking are separate steps. When reviewing the build, test a phone without a configured email app and check whether the visitor can still find a way to contact the band."]
    ],
    questions: [
      ["What information helps a couple compare wedding band packages?", "Set out which parts of the day each option covers. The difference between ceremony music and a reception performance matters more than a package name."],
      ["Should a band collect all requests through one form?", "A shared enquiry can work if the date, occasion and performance requirements travel with it. Avoid asking a corporate organiser to complete a series of wedding-only questions."],
      ["Does requesting a date reserve it?", "No. This preview prepares a message. The band still needs to receive it, confirm availability and agree the booking with the organiser."]
    ]
  },
  "emerald-golf-distribution": {
    audience: "equipment distributors",
    sections: [
      ["Choosing equipment", "Compare options without losing the product page",
        "The Emerald Golf Distribution sample combines a catalogue and individual equipment pages with a side drawer for the basket. Opening it keeps the trolley page underneath. Changing a quantity or removing an item updates the basket and checkout summary.",
        "On a phone, the basket items can scroll while the surrounding page stays in place. A keyboard user can close the drawer with Escape and return to the control that opened it. The design also accommodates reduced motion."],
      ["Checkout scope", "Which parts of this shop are demonstrable?",
        "The two-step checkout illustrates the choices before payment. The sample remembers product selections for the session and keeps personal details in memory. It stops before creating a payment session, taking card details or sending an order.",
        "A live rollout would require agreed stock, delivery charges, taxes and payment processing. The sample avoids inventing totals for those decisions. Its conditional enquiry route is also a demonstration."]
    ],
    questions: [
      ["How can a golf retailer show product options clearly?", "Place the selected configuration beside the product image and repeat it in the basket. A customer comparing two similar trolleys should be able to tell which version they chose."],
      ["How should a customer correct an equipment order?", "Give them a way to check the selected item, adjust quantity and remove a line without restarting the product search. Make sure the checkout total follows every change."],
      ["Can this sample take orders?", "No. It illustrates the catalogue, basket and checkout experience. For an example of a payment integration and shared stock, see the Nitro Sports Supplements project below."]
    ]
  },
  "fight-factory-pro-wrestling": {
    audience: "wrestling schools and event promoters",
    sections: [
      ["Two audiences", "Someone wants to train. Someone else wants a ticket.",
        "A prospective wrestler needs to understand the school and the training options. A fan arriving after seeing a poster needs a particular show. The Fight Factory concept gives them different destinations from the same website.",
        "The training selector changes the information shown on screen. An enquiry goes to the school’s existing contact page. A show visitor can follow the organiser’s ticket route. Neither action asks someone to create a new account on the sample site."],
      ["Keeping events useful", "Where a visitor can go after a show",
        "Wrestler profiles, an events section and a news archive give people ways to explore the school outside the next ticket sale. A profile can provide context for a name on a poster, while a past story can remain accessible after a show has ended.",
        "This is a demonstration of the website structure. The sample does not collect enrolments, store contact details or issue tickets."]
    ],
    questions: [
      ["Should a wrestling school build its own ticket checkout?", "If a promoter already manages ticket inventory through an established organiser page, a clear link can preserve the existing process. Check that each advertised event leads to the correct destination."],
      ["What does selecting a training option do?", "It changes the information displayed in this sample. The visitor still needs to contact the school to arrange training."],
      ["What needs checking after an event?", "Remove expired ticket actions, keep any useful recap accessible and make the next scheduled event easy to identify. Test the links from an older social post on a phone."]
    ]
  }
};
