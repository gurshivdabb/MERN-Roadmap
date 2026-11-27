# CultureSwap – MERN Micro Cultural Exchange
# Checklist

---

## Phase 1 – Backend Foundations

### Part 1 – Node.js & Express Basics
- [x] Task 1 – Install Node.js & npm, create project folder
- [x] Task 2 – Learn Node.js modules & async/await
- [x] Task 3 – Install Express & setup server.js
- [x] Task 4 – Create first route (`GET /`) "Hello World"
- [x] Task 5 – Test route with Postman
- [x] Task 6 – Add .gitignore, initialize Git repo
- [x] Task 7 – Commit all changes to GitHub

### Part 2 – MongoDB & Mongoose
- [x] Task 1 – Install MongoDB & Mongoose
- [x] Task 2 – Learn MongoDB CRUD operations
- [x] Task 3 – Create User schema
- [x] Task 4 – Create Experience schema
- [x] Task 5 – Implement basic CRUD routes
- [x] Task 6 – Test routes with Postman
- [x] Task 7 – Commit all changes to GitHub

### Part 3 – Authentication
- [x] Task 1 – Learn JWT basics
- [x] Task 2 – Learn bcrypt for password hashing
- [x] Task 3 – Implement signup route
- [x] Task 4 – Implement login route
- [x] Task 5 – Protect routes with JWT middleware
- [x] Task 6 – Test authentication flow
- [x] Task 7 – Commit all changes to GitHub

### Part 4 – Validation, Error Handling & Cleanup
- [x] Task 1 – Test all CRUD routes with Postman
- [x] Task 2 – Fix any bugs or errors
- [ ] Task 3 – Refactor code for readability
- [x] Task 4 – Add environment variables (.env with dotenv)
- [x] Task 5 – Review project folder structure
- [ ] Task 6 – Add input validation (express-validator or Joi) + error handling middleware
- [ ] Task 7 – Commit all changes to GitHub & write basic backend README

### Part 5 – First Backend Deployment (deploy early)
- [ ] Mon – Add central config module that validates env variables at startup (fail fast)
- [ ] Tue – Verify `.env` was never committed to git history
- [ ] Wed – Set up MongoDB Atlas (free M0 cluster) & switch dev to Atlas
- [ ] Thu – Deploy backend to Render (free tier), configure env variables there
- [ ] Fri – Test deployed routes with Postman
- [ ] Sat – Commit deployment configs & update README with backend URL
- [ ] Sun – Write down every deployment issue you hit & how you fixed it

---

## Phase 2 – Frontend Foundations

### Part 1 – React Basics
- [x] Task 1 – Learn React: components, JSX, props
- [x] Task 2 – Learn React state: useState & useEffect hooks (spend extra time here)
- [ ] Task 3 – Setup frontend project (Vite + React), configure .env variables
- [ ] Task 4 – Learn React Router — implement login/signup pages & routing
- [ ] Task 5 – Test routing & page navigation
- [ ] Task 6 – Commit frontend setup
- [ ] Task 7 – Update README with progress

### Part 2 – Connecting Frontend & Backend
- [ ] Task 1 – Learn Axios / fetch for API calls; configure CORS on backend
- [ ] Task 2 – Connect login/signup forms to backend; store JWT in memory/state
- [ ] Task 3 – Display list of experiences (GET request)
- [ ] Task 4 – Test API integration end-to-end
- [ ] Task 5 – Fix bugs & errors
- [ ] Task 6 – Commit frontend API integration
- [ ] Task 7 – Update README with screenshots

### Part 3 – Forms & CRUD Integration
- [ ] Task 1 – Learn controlled forms in React
- [ ] Task 2 – Implement "Add Experience" form (POST)
- [ ] Task 3 – Implement Edit experience (PUT)
- [ ] Task 4 – Implement Delete experience (DELETE)
- [ ] Task 5 – Test full CRUD integration
- [ ] Task 6 – Commit all form & CRUD changes
- [ ] Task 7 – Update README with screenshots

### Part 4 – Styling & Dashboard
- [ ] Task 1 – Learn CSS / Tailwind basics
- [ ] Task 2 – Build dashboard showing user posts & activity
- [ ] Task 3 – Add search & filters for experiences
- [ ] Task 4 – Test dashboard functionality
- [ ] Task 5 – Polish UI styling
- [ ] Task 6 – Commit UI & dashboard updates
- [ ] Task 7 – Update README with screenshots

---

## Phase 3 – Social Features & Gamification

### Part 1 – Likes
- [ ] Task 1 – Learn React state & event handling for interactive UI
- [ ] Task 2 – Add "Like" button for experiences (backend route + frontend)
- [ ] Task 3 – Display total likes per post
- [ ] Task 4 – Test like functionality
- [ ] Task 5 – Fix bugs & polish
- [ ] Task 6 – Commit like feature
- [ ] Task 7 – Update README with screenshots

### Part 2 – Comments
- [ ] Task 1 – Learn React Context API basics; plan comment schema updates
- [ ] Task 2 – Update Comment schema in backend; implement comment routes
- [ ] Task 3 – Add comment form & display comments on frontend
- [ ] Task 4 – Test comment functionality end-to-end
- [ ] Task 5 – Fix bugs
- [ ] Task 6 – Commit comments feature
- [ ] Task 7 – Update README with screenshots

### Part 3 – Badges / Gamification
- [ ] Task 1 – Learn gamification logic; design badge schema & milestone rules
- [ ] Task 2 – Implement badge-awarding logic in backend
- [ ] Task 3 – Display badges on frontend dashboard
- [ ] Task 4 – Test badge triggering & display
- [ ] Task 5 – Fix bugs & polish UI
- [ ] Task 6 – Commit gamification feature
- [ ] Task 7 – Update README with screenshots

### Part 4 – Testing & UI Polish
- [ ] Task 1 – Learn Jest & Supertest basics; write tests for key backend routes
- [ ] Task 2 – Fix any bugs revealed by tests
- [ ] Task 3 – UI polish & consistency pass
- [ ] Task 4 – Test all features & responsiveness on mobile
- [ ] Task 5 – Final dashboard adjustments
- [ ] Task 6 – Commit all updates
- [ ] Task 7 – Weekly summary commit

---

## Phase 4 – Deployment & Advanced Features

<<<<<<< HEAD
### Part 1 – Backend Deployment
- [ ] Task 1 – Learn deployment basics (Render recommended)
- [ ] Task 2 – Configure backend env variables for production
- [ ] Task 3 – Deploy backend to Render
- [ ] Task 4 – Test all deployed backend routes with Postman
- [ ] Task 5 – Fix deployment bugs
- [ ] Task 6 – Commit deployment configs
- [ ] Task 7 – Update README with backend URL
=======
### Part 1 – Backend Production Hardening
- [ ] Mon – Add security headers with `helmet`; lock CORS to the deployed frontend origin only
- [ ] Tue – Add rate limiting (especially on `/users/login` & `/users/signup`)
- [ ] Wed – Production error responses: hide stack traces & internal messages when `NODE_ENV=production`
- [ ] Thu – Add request logging (e.g. `morgan`) & review what gets logged (no passwords/tokens)
- [ ] Fri – Add a `/health` endpoint; review env variables & rotate any weak secrets
- [ ] Sat – Commit hardening changes & redeploy backend
- [ ] Sun – Re-test all deployed routes with Postman & update README
>>>>>>> 9314671 (Modify progress-tracker)

### Part 2 – Frontend Deployment
- [ ] Task 1 – Learn frontend deployment (Netlify or Vercel)
- [ ] Task 2 – Configure frontend env variables for production API URL
- [ ] Task 3 – Deploy frontend
- [ ] Task 4 – Connect frontend to deployed backend; verify CORS in production
- [ ] Task 5 – Test full deployed app end-to-end
- [ ] Task 6 – Commit deployment configs
- [ ] Task 7 – Update README with live link

### Part 3 – Optional Features
- [ ] Task 1 – Learn Google Maps API basics / Cloudinary for image upload
- [ ] Task 2 – Add location to experiences
- [ ] Task 3 – Add image upload
- [ ] Task 4 – Test optional features
- [ ] Task 5 – Polish optional features
- [ ] Task 6 – Commit optional features
- [ ] Task 7 – Update README with screenshots

### Part 4 – Demo Preparation
- [ ] Task 1 – Plan demo script & key features to highlight
- [ ] Task 2 – Record demo video (~2 min)
- [ ] Task 3 – Capture screenshots of all major features
- [ ] Task 4 – Add screenshots & demo video link to README
- [ ] Task 5 – Polish README: project description, tech stack, setup instructions, live link
- [ ] Task 6 – Commit all demo content
- [ ] Task 7 – Weekly summary commit

---

## Phase 5 – Portfolio Prep

### Part 1 – Portfolio Integration
- [ ] Task 1 – Add CultureSwap to portfolio site
- [ ] Task 2 – Write project description, tech stack & key learnings
- [ ] Task 3 – Add screenshots, badges & live link
- [ ] Task 4 – Test all portfolio links
- [ ] Task 5 – Fix minor UI issues on portfolio
- [ ] Task 6 – Commit portfolio updates
- [ ] Task 7 – Update README

### Part 2 – Final Polish & Celebration
- [ ] Task 1 – Test all app features one final time
- [ ] Task 2 – Fix any remaining minor bugs
- [ ] Task 3 – Polish UI & responsiveness
- [ ] Task 4 – Update README screenshots & confirm live link works
- [ ] Task 5 – Commit all final updates
- [ ] Task 6 – Backup project & push everything to GitHub
- [ ] Task 7 – Final summary commit — celebrate finishing your first MERN app! 🎉
