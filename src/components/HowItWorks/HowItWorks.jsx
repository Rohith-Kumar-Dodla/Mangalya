import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Create an Account",
    desc: "Sign up and create your wedding profile in just a few minutes."
  },
  {
    number: "02",
    title: "Choose Your Wedding",
    desc: "Select your wedding tradition and personalize your planning journey."
  },
  {
    number: "03",
    title: "Book Vendors",
    desc: "Find and book venues, photographers, decorators, caterers, and more."
  },
  {
    number: "04",
    title: "Celebrate Your Day",
    desc: "Relax and enjoy your special day while Mangalya helps keep everything organized."
  }
];

function HowItWorks() {
  return (
    <section className="how">
      <h2>How Mangalya Works</h2>

      <p className="how-subtitle">
        Plan your wedding in four simple steps.
      </p>

      <div className="how-grid">
        {steps.map((step) => (
          <div className="how-card" key={step.number}>
            <div className="step-number">{step.number}</div>

            <h3>{step.title}</h3>

            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;