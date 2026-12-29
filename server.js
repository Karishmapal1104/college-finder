import express from "express";

const app = express();
app.use(express.json());
app.use(express.static("dist"));

const colleges = [
  { id: 1, name: "COEP Technological University", city: "Pune", state: "Maharashtra", type: "Government", since: 1854 },
  { id: 2, name: "Veermata Jijabai Technological Institute (VJTI)", city: "Mumbai", state: "Maharashtra", type: "Government aided", since: 1887 },
  { id: 3, name: "Maulana Azad National Institute of Technology (MANIT)", city: "Bhopal", state: "Madhya Pradesh", type: "National Institute of Technology", since: 1960 },
  { id: 4, name: "Shri G. S. Institute of Technology and Science (SGSITS)", city: "Indore", state: "Madhya Pradesh", type: "Government aided", since: 1952 },
];

const enquiries = [];

app.post("/api/enquiries", (req, res) => {
  const { name, phone, collegeId } = req.body;
  if (!name || !/^\d{10}$/.test(phone) || !colleges.some(c => c.id === collegeId)) {
    return res.status(400).json({ error: "Enter your name and a 10-digit phone number." });
  }
  enquiries.push({ name, phone, collegeId });
  res.status(201).json({ message: "Enquiry sent." });
});

app.get("/api/colleges", (req, res) => {
  const { state } = req.query;
  res.json(state ? colleges.filter(c => c.state === state) : colleges);
});

app.get("/api/colleges/:id", (req, res) => {
  const college = colleges.find(c => c.id === Number(req.params.id));
  if (!college) return res.status(404).json({ error: "College not found." });
  res.json(college);
});

if (!process.env.VERCEL) {
  app.listen(3000, () => console.log("Open http://localhost:3000"));
}
export default app;
