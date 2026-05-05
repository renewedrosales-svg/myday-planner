MyDay Planner is a modern, offline-first task management mobile app built with React Native and Expo. It helps users organize daily activities, stay productive, and never miss important tasks — even without an internet connection.

✨ Features
✅ User Authentication
Secure signup & login powered by Supabase
📝 Task Management
Create, update, complete, and delete tasks
Categorize tasks (Work, Personal, Study, Health)
Priority levels (Low, Medium, High)
📆 Calendar View
Visualize tasks by date
Multi-dot indicators for task priorities
Tap any day to view scheduled tasks
🔔 Smart Notifications
Task reminders
Custom notification sounds
Works with offline scheduling
🌙 Dark / Light Mode
Seamless theme switching
Clean and modern UI
📡 Offline Support (Core Feature)
Create and manage tasks without internet
Sync engine ensures data consistency when back online
⚡ Premium UI/UX
Smooth micro-animations (Reanimated)
Floating action button (FAB)
Optimized spacing, typography, and layout
🛠️ Tech Stack
Frontend: React Native (Expo)
Backend: Supabase (Auth + Database)
Animations: Reanimated
Navigation: React Navigation
Notifications: Expo Notifications
State & Context: React Context API
📂 Project Structure
src/
 ├── screens/        # App screens (Home, Add Task, Calendar, Profile)
 ├── navigation/     # App navigation (Tabs, Auth flow)
 ├── services/       # API & business logic (tasks, auth, notifications)
 ├── context/        # Theme and global state
 ├── utils/          # Helpers (network, task status, etc.)
 ├── components/     # Reusable UI components (TaskCard, etc.)
🚀 Getting Started
1. Clone the Repository
git clone https://github.com/your-username/myday-planner.git
cd myday-planner
2. Install Dependencies
npm install
3. Setup Environment Variables
Create a .env file in the root:

EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
4. Start Development Server
npx expo start
📱 Build APK / AAB (Production)
Make sure you have EAS CLI installed:
npm install -g eas-cli

Login:
eas login
🔹 Build APK (Testing)
npx eas build --profile preview --platform android
🔹 Build AAB (Play Store)
npx eas build --profile production --platform android
🧪 Testing Checklist
✅ Signup / Login
✅ Task creation
✅ Task completion & deletion
✅ Notifications trigger correctly
✅ Offline mode works
✅ Calendar reflects tasks accurately
📦 Deployment
Built using Expo EAS
Ready for Google Play Store submission
Optimized for performance and stability
🔮 Roadmap (v2.0)
📢 Ads Integration (Monetization)
📊 Productivity Analytics Dashboard
👥 Task Sharing / Collaboration
☁️ Advanced Cloud Sync Improvements
🎯 AI Task Suggestions

🤝 Contributing
Contributions are welcome!
Fork the repo
Create your feature branch
Commit your changes
Open a pull request

📄 License
This project is licensed under the MIT License.

👨‍💻 Author
# Rosales Isu