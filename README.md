# AI Assistant Resume and Portfolio Builder

A complete web application for creating professional resumes and portfolios, built with pure HTML, CSS, and JavaScript. All data is stored locally in the browser using localStorage - no backend required!

## Features

✅ **User Authentication**
- Register new accounts
- Login with username/password
- Session management with localStorage
- Logout functionality

✅ **Profile Management**
- Enter full name
- Select target role (Frontend/Backend/Data Analyst, etc.)
- Add skills (comma-separated)
- Add projects
- Add experience and education
- Edit profile anytime

✅ **Dashboard**
- View complete profile summary
- Quick access to generate resume or portfolio
- Edit profile option

✅ **Resume Generator**
- Clean, professional resume layout
- Formatted skills display
- Print/Download as PDF functionality
- Ready for job applications

✅ **Portfolio Generator**
- Beautiful website-like portfolio layout
- Gradient design with modern UI
- Skills displayed as cards
- Projects organized in sections
- Perfect for sharing online

## Technology Stack

- **HTML5** - Structure and content
- **CSS3** - Styling with gradients, flexbox, and grid
- **Vanilla JavaScript** - All functionality
- **localStorage** - Data persistence

## How to Use

### 1. Getting Started

Simply open `index.html` or `login.html` in your web browser. No installation or setup required!

### 2. Register an Account

1. Enter a username (minimum 3 characters)
2. Enter a password (minimum 4 characters)
3. Click "Register"

### 3. Complete Your Profile

After registration, you'll be redirected to the profile page:
1. Enter your full name
2. Select your target role
3. Add your skills (comma-separated, e.g., "JavaScript, React, Node.js")
4. Describe your projects
5. Add your experience and education
6. Click "Save Profile"

### 4. Access Dashboard

View your profile summary and access generation tools.

### 5. Generate Resume

- Click "Generate Resume" button
- View your professional resume
- Click "Print / Download PDF" to save
- Use browser's print dialog to save as PDF

### 6. Generate Portfolio

- Click "Generate Portfolio" button
- View your portfolio website
- Skills appear as interactive cards
- Projects are beautifully formatted

## File Structure

```
hackaa/
├── index.html          # Entry point (redirects to login)
├── login.html          # Authentication page
├── profile.html        # Profile information form
├── dashboard.html      # Main dashboard
├── resume.html         # Resume generator
├── portfolio.html      # Portfolio generator
├── styles.css          # All styles
├── auth.js            # Authentication logic
├── script.js          # Main application logic
└── README.md          # This file
```

## Data Storage

All data is stored in your browser's localStorage:

- **users** - User credentials
- **loggedInUser** - Current session
- **profiles** - User profile data

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Features Highlights

### Responsive Design
- Works on desktop, tablet, and mobile
- Adaptive layouts for all screen sizes

### Print Optimization
- Resume page optimized for printing
- Clean PDF output
- No unnecessary elements in print view

### Data Persistence
- Data survives browser refresh
- Login state maintained
- Profile data stored securely in browser

### User-Friendly
- Clean, professional UI
- Intuitive navigation
- Clear error messages
- Success feedback

## Security Note

This application stores data in localStorage, which means:
- Data is stored locally in your browser
- Data is not encrypted
- Data persists until you clear browser data
- For demonstration/personal use only
- Not recommended for production environments with sensitive data

## Customization

You can easily customize:
- Color schemes in `styles.css`
- Role options in `profile.html`
- Resume/Portfolio layouts in respective HTML files

## Support

For issues or questions, please ensure:
1. JavaScript is enabled in your browser
2. localStorage is not disabled
3. You're using a modern browser

## Credits

Built with ❤️ using plain HTML, CSS, and JavaScript.

---

**Happy Job Hunting! 🚀**
