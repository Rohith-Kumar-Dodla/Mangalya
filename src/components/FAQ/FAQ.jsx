import "./FAQ.css";

const faqs = [
  {
    question: "How do I book a wedding venue?",
    answer:
      "Browse the venues, select your preferred venue, choose the date, and submit your booking request.",
  },
  {
    question: "Can I compare different venues?",
    answer:
      "Yes. You can explore multiple venues, compare their pricing, capacity, amenities, and ratings before making a decision.",
  },
  {
    question: "Does Mangalya offer complete wedding planning?",
    answer:
      "Yes. We provide venues, photographers, decorators, catering, makeup artists, entertainment, and more in one place.",
  },
  {
    question: "Can I cancel or reschedule my booking?",
    answer:
      "Cancellation and rescheduling depend on the venue or vendor's policy. Details are shown during booking.",
  },
];

function FAQ() {
  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>

      <p className="faq-subtitle">
        Find answers to the most common questions about planning your wedding with Mangalya.
      </p>

      <div className="faq-container">
        {faqs.map((item, index) => (
          <details className="faq-item" key={index}>
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default FAQ;