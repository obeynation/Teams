# TeamMates - Professional Collaboration Platform

A comprehensive, multi-page website for a professional team collaboration platform with responsive design, modern UI, and interactive features.

## 📁 Project Structure

```
Team Mates/
├── index.html          # Home page (Landing page)
├── about.html          # About page with team info
├── services.html       # Services and pricing page
├── team.html           # Team members with add member feature
├── contact.html        # Contact form with map and FAQ
├── style.css           # Main stylesheet
├── main.js             # JavaScript functionality
└── README.md           # This file
```

## 🌟 Features

### Pages Included

#### 1. **Home Page (index.html)**
- Hero section with call-to-action buttons
- Features showcase with 6 feature cards
- Statistics display with counters
- CTA section
- Testimonials from clients
- Responsive design

#### 2. **About Page (about.html)**
- Company history and mission
- Mission, Vision, Values section
- Leadership team profiles (4 members)
- Timeline showing company milestones
- Company statistics

#### 3. **Services Page (services.html)**
- Detailed service descriptions (6 services)
  - Real-Time Messaging
  - Video Conferencing
  - Project Management
  - Cloud Storage
  - Notifications & Alerts
  - Security & Compliance
- Pricing plans (3 tiers: Starter, Professional, Enterprise)
- Integration partners showcase

#### 4. **Team Page (team.html)**
- Team member gallery (6 members with details)
- **Add Member Form** - Users can add new team members with:
  - Full name
  - Role/Position
  - Bio/About
  - Profile image upload
  - Skills tagging
- Team values section
- Persistent storage using localStorage

#### 5. **Contact Page (contact.html)**
- Contact form with validation
- Contact information section
- Embedded Google Map
- FAQ section with accordion
- Call-to-action

## 🎨 Design Features

### Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 480px (mobile)
- Hamburger menu for mobile navigation
- Flexible grid layouts

### Interactive Elements
- Smooth scroll animations
- Hover effects on cards
- Form validation
- Notification system
- Modal dialogs
- FAQ accordion
- Counter animations

### Real Icons
- Font Awesome 6.4.0 icons throughout
- Professional icon choices
- Multiple icon types (social, functional, decorative)

### Professional Images
- High-quality Unsplash images
- Optimized for web
- Responsive image handling

### UI/UX Features
- Gradient backgrounds
- Color-coded buttons
- Card-based layouts
- Typography hierarchy
- Proper spacing and alignment
- Shadow effects for depth

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with:
  - CSS Grid
  - Flexbox
  - Animations
  - Transitions
  - Media queries
- **JavaScript (Vanilla)** - No dependencies:
  - DOM manipulation
  - Event handling
  - Local storage
  - Intersection Observer API
  - FileReader API

## 📦 External Resources

### Fonts
- **Poppins** - Main font (Google Fonts)
- **Playfair Display** - Display font (Google Fonts)

### Icons
- **Font Awesome 6.4.0** - Icon library

### Images
- **Unsplash** - Free stock photos

### Maps
- **Google Maps Embed** - Contact page map

## 🚀 Getting Started

1. **Open in Browser**
   ```
   Open index.html in your web browser
   ```

2. **File Structure**
   - All files should be in the same directory
   - No build process required
   - No external dependencies to install

3. **Navigation**
   - Use the top navigation bar to switch between pages
   - Logo is clickable and links to home page
   - Mobile menu available on smaller screens

## ✨ Key Functionality

### Add Team Member Feature
1. Click "Join Our Team" button on team page
2. Fill in the form with:
   - Full name
   - Role
   - Bio
   - Upload profile image
   - Add skills (press Enter to add each skill)
3. Submit to add member
4. New member appears at top of team grid
5. Data persists in browser (localStorage)

### Contact Form
- Validates all required fields
- Stores submissions in localStorage
- Shows success notification

### Newsletter Subscription
- Email validation
- Prevents duplicate subscriptions
- Shows confirmation message

### FAQ Accordion
- Click to expand/collapse questions
- Smooth animations
- Auto-closes previous answer

## 📱 Responsive Breakpoints

```css
Desktop:  > 768px    - Full layout
Tablet:   481-768px  - Adjusted layout
Mobile:   < 480px    - Single column layout
```

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Customization

### Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary: #2563eb;
    --secondary: #10b981;
    --accent: #f59e0b;
    /* ... more colors */
}
```

### Content
- Edit HTML files directly to change text
- Update image sources in HTML
- Modify contact information in contact.html

### Fonts
- Change in HTML head: `fonts.googleapis.com`
- Or update CSS font-family properties

## 🔒 Data Storage

The website uses browser localStorage for:
- Team member submissions
- Contact form submissions
- Newsletter subscriptions

Data is **not** sent to a server - it stays in the browser.

## 📄 File Sizes

- **index.html** - ~8 KB
- **about.html** - ~9 KB
- **services.html** - ~12 KB
- **team.html** - ~11 KB
- **contact.html** - ~12 KB
- **style.css** - ~45 KB
- **main.js** - ~12 KB

**Total: ~109 KB** (without external resources)

## 🎓 Learning Resources

This project demonstrates:
- Multi-page website structure
- Responsive design principles
- CSS Grid and Flexbox
- Vanilla JavaScript
- Form handling
- Local storage API
- Intersection Observer API
- Semantic HTML
- Accessibility considerations
- Modern UI/UX patterns

## 📧 Contact Information

For questions or customization:
- Email: hello@teammates.com
- Address: 123 Innovation Street, Tech City, TC 12345

## 📄 License

This website template is free to use and modify for personal or commercial projects.

## 🎨 Color Scheme

- **Primary Blue**: #2563eb
- **Secondary Green**: #10b981
- **Accent Orange**: #f59e0b
- **Dark Navy**: #0f172a
- **Light Gray**: #f8fafc
- **White**: #ffffff

## 🚀 Performance Tips

1. Images are loaded on-demand
2. CSS is optimized and minified
3. JavaScript is lightweight and efficient
4. No external framework dependencies
5. Mobile-first approach improves load time

---

**Made with ❤️ using HTML, CSS, and Vanilla JavaScript**
