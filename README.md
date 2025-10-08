# 🎯 Interactive Quiz Builder

A modern, full-featured quiz creation and management application built with HTML, CSS, and JavaScript. Create, edit, play, and track quizzes with a beautiful, responsive interface and optional Firebase integration for cloud storage.

![Quiz Builder Demo](https://via.placeholder.com/800x400/6366f1/ffffff?text=Interactive+Quiz+Builder)

## ✨ Features

### Core Functionality
- **📝 Quiz Creation**: Create custom quizzes with multiple questions and options
- **✏️ Quiz Management**: Edit existing quizzes with a user-friendly interface
- **🗑️ Quiz Deletion**: Remove quizzes with confirmation dialogs
- **🎮 Interactive Gameplay**: Take quizzes with real-time scoring and progress tracking
- **📊 Results & Analytics**: View detailed results with answer reviews
- **💾 Data Persistence**: Save quizzes locally or in the cloud

### Advanced Features
- **🔥 Firebase Integration**: Optional cloud storage with real-time sync
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎨 Modern UI**: Beautiful, polished interface with smooth animations
- **⚡ Fast Performance**: Optimized for quick loading and smooth interactions
- **🔄 Auto-save**: Automatic saving of quiz progress
- **🌙 Dark Mode Ready**: Built with CSS custom properties for easy theming

### User Experience
- **Intuitive Interface**: Easy-to-use quiz builder and player
- **Visual Feedback**: Clear indicators for correct/incorrect answers
- **Progress Tracking**: Visual progress bars and question counters
- **Accessibility**: Proper contrast ratios and keyboard navigation
- **Error Handling**: Graceful fallbacks when services are unavailable

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- **Python 3.x** (for local server) or **Node.js/npm** (recommended)
- Optional: Firebase project (for cloud features)

### Installation & Running

#### **Option 1: Using Node.js/npm (Recommended)**
```bash
# Navigate to project directory
cd "c:\Users\krish\CascadeProjects\windsurf-project"

# Start the server
npx http-server -p 8000

# Alternative with Python (if Node.js not available)
python -m http.server 8000
```

#### **Option 2: Using Python**
```bash
# Navigate to project directory
cd "c:\Users\krish\CascadeProjects\windsurf-project"

# Start the server
python -m http.server 8000
```

#### **Option 3: VS Code Live Server**
If using VS Code:
- Install "Live Server" extension from marketplace
- Right-click `index.html` → "Open with Live Server"
- Automatically serves on `http://localhost:5500`

### Access the Application

Once the server is running, open your browser and navigate to:

**http://localhost:8000** (or the port your server is using)

The application will load with a demo quiz ready to use!

## 📖 Usage Guide

### Creating a Quiz

1. Click **"Create New Quiz"** button
2. Enter a **quiz title**
3. Click **"Add Question"** to create questions
4. Fill in:
   - Question text
   - Four answer options (A, B, C, D)
   - Select the correct answer
5. Click **"Save Quiz"** to save your quiz

### Playing a Quiz

1. Click on any **quiz card** from the home screen
2. Read each question carefully
3. **Click on your answer** (options highlight when selected)
4. Click **"Submit Answer"** to confirm
5. View your **results** with detailed answer review

### Managing Quizzes

- **Edit**: Click the ✏️ (edit) button on any quiz card
- **Delete**: Click the 🗑️ (delete) button and confirm deletion
- **Play**: Click anywhere on a quiz card to start playing

## 🔧 Configuration

### Firebase Setup (Optional)

For cloud storage and multi-device sync:

1. **Create a Firebase project**:
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project"
   - Follow the setup wizard

2. **Enable Firestore Database**:
   - In your Firebase project, go to "Firestore Database"
   - Click "Create database"
   - Choose "Start in test mode" for development

3. **Get your Firebase config**:
   - Go to Project Settings > General
   - Scroll to "Your apps" section
   - Click "Web app" icon or "Add app"
   - Copy the config object

4. **Update the configuration** in `index.html`:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT.appspot.com",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

## 📁 Project Structure

```
interactive-quiz-builder/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and responsive design
├── script.js           # JavaScript application logic
└── README.md           # This file

# Optional Firebase files (when configured)
# - firebase-config.js   # Firebase configuration
# - firestore-rules     # Security rules
```

## 🛠 Technologies Used

- **Frontend**:
  - HTML5 (Semantic markup)
  - CSS3 (Grid, Flexbox, Custom Properties)
  - Vanilla JavaScript (ES6+)

- **Optional Backend**:
  - Firebase/Firestore (Cloud database)
  - Real-time data synchronization

- **Development**:
  - Modern browser APIs
  - Responsive design principles
  - Progressive enhancement

## 🎨 Customization

### Styling
The application uses CSS custom properties for easy theming:

```css
:root {
  --primary-color: #6366f1;
  --success-color: #10b981;
  --error-color: #ef4444;
  /* ... more variables */
}
```

### Adding Features
The codebase is modular and well-organized:

- **Data Management**: `script.js` - Firebase/localStorage handling
- **UI Components**: `styles.css` - Responsive layouts and animations
- **Event Handling**: `script.js` - User interactions and state management

## 🔒 Security & Privacy

- **Local Storage**: Data stored locally in browser (default)
- **Firebase Security**: Configurable Firestore security rules
- **No External Dependencies**: All code runs client-side
- **Privacy First**: No data collection without explicit Firebase setup

### Getting Help

1. **Check the browser console** for JavaScript errors (F12 → Console)
2. **Verify network connectivity** for Firebase features
3. **Test with a different browser** if issues persist
4. **Check file permissions** if running locally

## 🚨 Troubleshooting

### Common Issues

**"npx: command not found"**
- Install Node.js from: https://nodejs.org/
- Ensure npm is included with Node.js installation
- Try: `node --version` to verify installation

**"http-server not found"**
- Run: `npx http-server -p 8000` (downloads and runs automatically)
- Or install globally: `npm install -g http-server`

**"Python command not found"**
- Make sure Python is installed and added to your PATH
- Try: `python3 -m http.server 8000` (Linux/Mac)
- Or install Python from: https://python.org

**"Port already in use"**
- Try a different port: `npx http-server -p 8080`
- Or: `python -m http.server 8080`

**"Create Quiz button not working"**
- Ensure JavaScript is enabled in your browser
- Check browser console for errors (F12 → Console)
- Try refreshing the page

**"No quizzes showing up"**
- The app should auto-load a demo quiz
- Check if localStorage is enabled
- Try clearing browser data and refreshing

**"Firebase not working"**
- Verify Firebase configuration in `index.html`
- Check Firebase project security rules
- Ensure Firestore database is enabled
- Check browser network tab for errors

## 🤝 Contributing

Contributions are welcome! Here's how to contribute:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow the existing code style and structure
- Add comments for complex functionality
- Test on multiple browsers and devices
- Update documentation for new features
- Ensure responsive design works properly

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Firebase** for providing excellent cloud infrastructure
- **Modern Web APIs** for enabling rich client-side applications
- **CSS Grid & Flexbox** for powerful layout capabilities
- **JavaScript ES6+** for modern development practices

## 📞 Support

For support, please:
1. Check the troubleshooting section above
2. Review the browser console for error messages
3. Ensure all files are properly served by your HTTP server
4. Verify Firebase configuration if using cloud features

---

**Made with ❤️ for the learning community**

*Ready to create amazing quizzes? Start building now!* 🚀
