/* Navbar scroll state + mobile toggle */
const navbar = document.getElementById('navbar')
const navToggle = document.getElementById('navToggle')
const navMenu = document.getElementById('navMenu')
const navLinks = document.querySelectorAll('.nav-link')

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40)
})

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open')
  navMenu.classList.toggle('open')
})

navLinks.forEach((link) =>
  link.addEventListener('click', () => {
    navToggle.classList.remove('open')
    navMenu.classList.remove('open')
  })
)

/* Active link on scroll using IntersectionObserver */
const sections = document.querySelectorAll('section[id], header[id]')
const linkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id
        navLinks.forEach((l) =>
          l.classList.toggle('active', l.getAttribute('href') === `#${id}`)
        )
      }
    })
  },
  { rootMargin: '-45% 0px -50% 0px' }
)
sections.forEach((s) => linkObserver.observe(s))

/* Reveal-on-scroll animations */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible')
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
)
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))

/* Animate skill bars when visible */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-bar-fill')
        if (fill) fill.style.width = fill.dataset.level
        skillObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.4 }
)
document.querySelectorAll('.skill-card').forEach((card) => skillObserver.observe(card))

/* Back to top button */
const backToTop = document.getElementById('backToTop')
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500)
})
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
})

/* Footer year */
document.getElementById('year').textContent = new Date().getFullYear()

/* Download Resume button - generates a simple resume on the fly */
document.getElementById('downloadResume').addEventListener('click', (e) => {
  e.preventDefault()
  const resume = `MAYUR RAMBHAU KADAM
BCA Student | Aspiring Data Analyst & Web Developer
Maharashtra, India
Phone: +91 8329874341
Email: mayurrambhaukadam62@gmail.com

ABOUT ME
I am a Bachelor of Computer Applications (BCA) student with a strong interest
in data analytics and web development. I have hands-on knowledge of Power BI,
Microsoft Excel, HTML, CSS, and C Programming. I am eager to learn new
technologies and apply my skills to real-world projects.

SKILLS
- Power BI
- Microsoft Excel
- HTML5
- CSS3
- C Programming

PROJECTS
- Power BI Dashboard
- Excel Data Analysis
- Personal Portfolio Website
- C Programming Mini Project

EDUCATION
Bachelor of Computer Applications (BCA)
College Name | University Name
Expected Graduation: 2026

CERTIFICATIONS
- Power BI
- Microsoft Excel
- HTML & CSS
- C Programming
`
  const blob = new Blob([resume], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Mayur_Rambhau_Kadam_Resume.txt'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
})

/* Contact form handler */
const contactForm = document.getElementById('contactForm')
const formStatus = document.getElementById('formStatus')

contactForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const name = document.getElementById('name').value.trim()
  const email = document.getElementById('email').value.trim()
  const message = document.getElementById('message').value.trim()

  if (!name || !email || !message) {
    formStatus.textContent = 'Please fill in all fields.'
    formStatus.className = 'form-status error'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    formStatus.textContent = 'Please enter a valid email address.'
    formStatus.className = 'form-status error'
    return
  }

  formStatus.textContent = 'Thank you, ' + name + '! Your message has been sent.'
  formStatus.className = 'form-status success'
  contactForm.reset()
  setTimeout(() => {
    formStatus.textContent = ''
    formStatus.className = 'form-status'
  }, 5000)
})
