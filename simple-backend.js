const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors({ origin: 'http://localhost:8081' }));
app.use(express.json());

let resumes = {};
let counter = 1;

app.post('/api/resumes', (req, res) => {
  const id = counter++;
  const resume = { id, ...req.body };
  resumes[id] = resume;
  res.json(resume);
});

app.get('/api/resumes', (req, res) => {
  res.json(Object.values(resumes));
});

app.get('/api/resumes/:id', (req, res) => {
  const resume = resumes[req.params.id];
  resume ? res.json(resume) : res.status(404).send('Not found');
});

app.get('/api/resumes/:id/pdf', (req, res) => {
  const resume = resumes[req.params.id];
  if (!resume) return res.status(404).send('Not found');
  
  const content = `Resume: ${resume.fullName}\nEmail: ${resume.email}\nPhone: ${resume.phone}\n\nSummary:\n${resume.summary}\n\nSkills:\n${resume.skills?.join(', ')}\n\nEducation:\n${resume.education?.join('\n')}\n\nExperience:\n${resume.experience?.join('\n')}`;
  
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', 'attachment; filename=resume.txt');
  res.send(content);
});

app.listen(8080, () => console.log('Backend running on http://localhost:8080'));