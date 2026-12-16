import { useState } from 'react';
import Header from './components/Header.jsx';
import StudentProfile from './components/StudentProfile.jsx';
import StudentInfo from './components/StudentInfo.jsx';
import Footer from './components/Footer.jsx';

const student = {
  name: 'Sayeb Senam',
  studentId: 'CSE-XXXX',
  department: 'Computer Science & Engineering',
  email: 'sayeb@example.com',
  image: 'https://ui-avatars.com/api/?name=Sayeb+Senam&size=240&background=3157d5&color=fff&bold=true',
  isActive: true,
};

const skills = ['JavaScript', 'React', 'HTML', 'CSS', 'Git'];

export default function App() {
  const [showDetails, setShowDetails] = useState(true);
  const [greeting, setGreeting] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const submission = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };
    console.log('Submitted information:', submission);
    setSubmittedInfo(submission);
    event.currentTarget.reset();
  };

  return (
    <div className="app-shell">
      <Header />
      <main className="container">
        <section className="intro">
          <span className="eyebrow">REACT.JS • VITE</span>
          <h1>Student Profile</h1>
          <p>A little introduction, a few skills, and a way to get in touch.</p>
        </section>

        <StudentProfile
          name={student.name}
          studentId={student.studentId}
          department={student.department}
          email={student.email}
          image={student.image}
          isActive={student.isActive}
          showDetails={showDetails}
          onToggleDetails={() => setShowDetails((visible) => !visible)}
        />

        <StudentInfo skills={skills} />

        <section className="panel interaction-panel">
          <div>
            <span className="section-kicker">LET'S CONNECT</span>
            <h2>Say hello</h2>
            <p>Click the button to see a React click event in action.</p>
          </div>
          <button className="button button-primary" onClick={() => setGreeting('Hello, welcome to my React application!')}>
            Say Hello
          </button>
          {greeting && <p className="success-message" role="status">{greeting}</p>}
        </section>

        <section className="panel form-panel">
          <span className="section-kicker">CONTACT FORM</span>
          <h2>Send a message</h2>
          <p className="muted">Submit the form to log the entered information in the browser console.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" placeholder="Your name" required />
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required />
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="4" placeholder="Write your message..." required />
            <button className="button button-primary" type="submit">Submit Message</button>
          </form>
          {submittedInfo && (
            <div className="submission-preview" role="status">
              <strong>Form submitted successfully.</strong>
              <p>Name: {submittedInfo.name}</p>
              <p>Email: {submittedInfo.email}</p>
              <p>Message: {submittedInfo.message}</p>
              <small>Open DevTools → Console to see the submitted object.</small>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}