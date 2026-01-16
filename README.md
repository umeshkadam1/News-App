📰 UK News App

A modern news application built with React, Context API, Tailwind CSS, and DaisyUI, powered by the NewsAPI.
The app allows users to browse latest news, search articles with debounce, filter by categories, and view top headlines in a sidebar.

🚀 Features

🔍 Search news with debounced input

🗂️ Browse news by categories

📰 View top headlines in a sidebar

⏳ Global loading state with spinner

⚠️ Error handling using Error Boundaries

📱 Fully responsive design

🌐 Powered by NewsAPI

🛠️ Tech Stack

Frontend: React (Vite)

State Management: React Context API

Styling: Tailwind CSS + DaisyUI

HTTP Client: Axios

API: NewsAPI.org

📂 Project Structure
src/
├── components/
│ ├── Navbar.jsx
│ ├── CategoryButton.jsx
│ ├── TopHeadlinesSidebar.jsx
│ ├── Footer.jsx
│ ├── Loader.jsx
│ ├── Wrapper.jsx
│ └── ErrorBoundary.jsx
├── pages/
│ └── NewsCard.jsx
├── context/
│ └── NewsContext.jsx
├── config/
│ └── axiosInstance.js
├── App.jsx
├── main.jsx
└── index.css

🔑 Environment Variables

Create a .env file in the root directory:

VITE_API_KEY=your_newsapi_key_here

You can get an API key from:
👉 https://newsapi.org

🧠 Key Learnings
- Real-world API integration
- Global state management using Context API
- Performance optimization with debounced search
- Error handling with React Error Boundaries
- Clean and scalable project architecture
- Responsive UI using Tailwind CSS


📜 License

This project is licensed for personal and educational use.
News data is provided by NewsAPI.org.


👤 Author

Umesh Kadam
Frontend Developer
