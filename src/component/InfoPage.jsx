import Link from "next/link";

const pages = {
  faq: {
    title: "Frequently Asked Questions",
    intro: "Answers about this interactive store demo.",
    questions: [
      {
        question: "Will checkout charge my payment method?",
        answer: "No. Orders are saved in this browser demo only; no payment is processed.",
      },
      {
        question: "Where are my cart, wishlist, and account details stored?",
        answer: "They are kept in this browser's local storage and are not sent to a store server.",
      },
      {
        question: "Does password recovery or Google sign-in work?",
        answer: "Those services need a backend integration and are not connected in this demo.",
      },
      {
        question: "How do I apply the demo coupon?",
        answer: "Enter SAVE10 in the cart or checkout to apply a 10% discount to the current demo order.",
      },
    ],
  },
  privacy: {
    title: "Privacy Information",
    intro: "This storefront currently runs as a browser-only demo.",
    sections: [
      {
        heading: "Information stored in your browser",
        text: "Cart contents, wishlist items, demo account details, orders, coupon selection, newsletter signups, and contact messages are saved in local storage on this device. Demo passwords are hashed in the browser before storage.",
      },
      {
        heading: "No connected service",
        text: "This demo does not send account, contact, or newsletter information to a server, and it does not process payments. Clearing this browser's site data removes the saved demo information.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "This website is an interactive storefront demonstration, not a live shop.",
    sections: [
      {
        heading: "Demo orders and pricing",
        text: "Products, prices, discounts, order confirmations, and account features are examples. Placing an order does not create a real purchase, shipment, or payment.",
      },
      {
        heading: "Browser storage",
        text: "Demo data remains in the current browser unless you clear the site's local storage. Do not enter sensitive or real payment information.",
      },
    ],
  },
};

export default function InfoPage({ type }) {
  const page = pages[type];
  if (!page) return null;

  return (
    <main className="mx-auto min-h-[50vh] w-full max-w-[1170px] px-4 py-12">
      <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-3 text-sm text-black/50">
        <Link href="/" className="hover:text-black">Home</Link>
        <span>/</span>
        <span className="text-black">{page.title}</span>
      </nav>
      <h1 className="text-3xl font-semibold sm:text-4xl">{page.title}</h1>
      <p className="mt-4 text-black/70">{page.intro}</p>

      {page.questions ? (
        <div className="mt-8 divide-y divide-black/15 border-y border-black/15">
          {page.questions.map((item) => (
            <details key={item.question} className="py-5">
              <summary className="cursor-pointer font-medium">{item.question}</summary>
              <p className="mt-3 leading-7 text-black/70">{item.answer}</p>
            </details>
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col gap-8">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-medium">{section.heading}</h2>
              <p className="mt-3 max-w-3xl leading-7 text-black/70">{section.text}</p>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}
