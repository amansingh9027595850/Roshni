# Roshni Foundation - Nasha Mukti Kendra & Rehabilitation Centre Website

A modern, responsive, and visually clean website for **Roshni Foundation (Roshni Nasha Mukti Kendra & Rehabilitation Centre)** built using semantic HTML5, custom CSS styling, and serverless interactive query forms.

## 🚀 Features

- **Responsive Design:** Optimized for mobile, tablet, and desktop screens.
- **Premium Aesthetics:** Curated color schemes, custom Google Fonts, CSS variables, and modern visual spacing.
- **Interactive Treatment Program Modals:** Detailed program breakdown for detoxification, therapy, yoga, and rehab options.
- **Serverless Form Submission:** Fully functional contact inquiry form connected to [FormSubmit.co](https://formsubmit.co), delivering visitor queries directly to `roshninashamuktikendra@gmail.com` without needing backend hosting.
- **Filter-Free Photo Gallery:** Clean, custom grid showcasing the real facility rooms, dining hall, counseling sessions, and campus.

---

## 📁 Project Structure

```text
├── assets/                  # Images, logos, and graphic assets
│   ├── logo.png             # Roshni Foundation Branding Logo
│   ├── roshni_foundation.jpg# Group session photo
│   └── gallery_new_*.jpg    # Real photos of the facility
├── server/                  # (Optional) Node.js local backend
│   ├── server.js            # Express server configuration
│   ├── package.json         # Node.js dependencies
│   └── .env.example         # Template for custom SMTP credentials
├── index.html               # Main homepage
├── about.html               # Information about the centre & team
├── services.html            # Core treatment programs details
├── gallery.html             # Media & facility gallery
├── contact.html             # Interactive inquiry page
├── app.js                   # Client-side JavaScript (modals, form validation)
└── styles.css               # Core styling rules and theme variables
```

---

## 🛠️ Local Development

### Option A: Serverless Static Serve (Recommended)
You do not need Node.js to run this site. You can serve the static files using:
1. Open the project folder in **VS Code**.
2. Click **Go Live** on the bottom status bar (using the **Live Server** extension).
3. Open `http://127.0.0.1:5500/index.html` in your browser.

### Option B: Node.js Backend Server
If you wish to run the local Express server:
1. Open your terminal in the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Access the website at `http://localhost:3000`.

---

## ✉️ Form Inquiries Configuration

To direct contact form submissions to your own email address:
1. Open `app.js`.
2. Locate the `fetch` statement in the submit handler (around line 286).
3. Replace the email in `https://formsubmit.co/ajax/your-email@gmail.com` with your target email address.
4. On the first submission, check your inbox and click the **Confirm Email** button sent by FormSubmit.co.
