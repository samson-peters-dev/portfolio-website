import SectionHeader from "../components/SectionHeader";

export default function Contact() {
  return (
    <main className="section">
      <div className="container">
        <SectionHeader label="Contact" title="Let’s Work Together" />
        <div className="card contact-card">
          <p><strong>Email:</strong> samson.peters85@gmail.com</p>
          <p><strong>Phone:</strong> +234 813 153 2712</p>
          <p><strong>Location:</strong> Nigeria</p>
          <p><strong>LinkedIn:</strong> <a href='https://linkedin.com/in/samsonpeters' target="_blank" rel="noreferrer">Profile</a></p>
          <p><strong>GitHub:</strong> <a href='https://github.com/sammybanty' target="_blank" rel="noreferrer">Projects</a></p>
        </div>
      </div>
    </main>
  );
}
