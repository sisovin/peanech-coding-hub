# Peanech Coding Hub

A futuristic cyberpunk-inspired Hotel Room Management System built with React and Tailwind CSS. This project features a modular component structure, responsive layouts, and a visually striking UI with neon accents, frosted glass, and animated backgrounds.

---

## 🚀 Project Vision

Deliver a next-gen hotel admin dashboard with immersive cyberpunk aesthetics, intuitive navigation, and robust management features for rooms, bookings, users, complaints, and feedback.

---

## 🧠 Roadmap & UI Design Strategy

### 1. 🎨 Style Guide

| Element      | Description                                                                                   |
|--------------|----------------------------------------------------------------------------------------------|
| **Colors**   | Base: black, white, dark gray. Accents: #8A2BE2 (neon blue-violet), #00CED1 (teal), #FF4500 (red-orange) |
| **Materials**| Frosted glass, fine noise backgrounds, abstract geometry overlays                            |
| **Graphics** | Circuit patterns, particle/cyberpunk animations, geometric arrays                            |
| **Typography**| Bold headers, tight spacing, high-contrast, futuristic sans-serif fonts                     |

---

### 2. ⚙️ Component Architecture

- **App Shell**: Main layout with sidebar, header, and dashboard area.
- **Sidebar**: Navigation for Dashboard, Rooms, Bookings, Users, Complaints, Feedback.
- **Header**: Cyberpunk-accented top bar with branding and user info.
- **Dashboard**: Frosted glass cards for key stats (rooms, bookings, complaints, feedback).
- **Room Booking UI**: Modal-based booking forms with validation.
- **Admin CRUD Pages**: Manage Rooms, Users, Complaints with create/read/update/delete.
- **Animated Backgrounds**: Particle or circuit overlays for immersive feel.

---

### 3. 🧬 Tailwind Customization

Extend Tailwind with custom colors, shadows, and backgrounds:

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        neon: '#8A2BE2',
        teal: '#00CED1',
        flame: '#FF4500',
      },
      boxShadow: {
        neon: '0 0 10px #8A2BE2',
      },
      backgroundImage: {
        'noise': "url('/assets/noise.png')",
        'geometry': "url('/assets/geometry.svg')",
      },
    },
  },
};
```

---

### 4. 🧾 Typography Hierarchy

| Element      | Style                                                        |
|--------------|--------------------------------------------------------------|
| **H1**       | `text-4xl font-extrabold text-neon tracking-wide`            |
| **H2**       | `text-2xl font-bold text-white`                              |
| **Labels**   | `text-sm uppercase tracking-widest text-gray-400`            |
| **Body**     | `text-base text-gray-300 leading-relaxed`                    |
| **Buttons**  | `bg-teal text-black font-bold px-4 py-2 rounded hover:bg-flame` |

---

### 5. 🏗️ Example Component Structure

#### App Shell

```jsx
// App.jsx
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div className="bg-black text-white min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6 backdrop-blur-md bg-opacity-30 bg-gray-900 border-l border-gray-700">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}
```

#### Sidebar

```jsx
// Sidebar.jsx
export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-950 bg-opacity-80 border-r border-gray-800 p-4 text-sm">
      <h2 className="text-neon font-bold text-xl mb-6">Hotel Admin</h2>
      <nav className="space-y-4">
        {['Dashboard', 'Rooms', 'Bookings', 'Users', 'Complaints', 'Feedback'].map((item) => (
          <a key={item} href={`/${item.toLowerCase()}`} className="block hover:text-teal-400 transition">
            {item}
          </a>
        ))}
      </nav>
    </aside>
  );
}
```

#### Header

```jsx
// Header.jsx
export default function Header() {
  return (
    <header className="flex justify-between items-center px-6 py-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700">
      <h1 className="text-2xl font-bold text-neon">Hotel Room Management</h1>
      <div className="text-sm text-gray-400">Welcome, Admin</div>
    </header>
  );
}
```

#### Dashboard Cards

```jsx
// Dashboard.jsx
export default function Dashboard() {
  const cards = [
    { title: 'Total Rooms', value: 120 },
    { title: 'Booked Rooms', value: 85 },
    { title: 'Complaints', value: 12 },
    { title: 'Feedbacks', value: 34 },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div key={card.title} className="bg-white bg-opacity-10 backdrop-blur-md p-4 rounded-lg border border-gray-700 shadow-md hover:shadow-neon transition">
          <h3 className="text-sm text-gray-400">{card.title}</h3>
          <p className="text-2xl font-bold text-teal-300">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
```

---

### 6. 🛠️ Next Steps

- [ ] Build Room Booking UI with cyberpunk modals and form validation
- [ ] Create Admin CRUD pages for Rooms, Users, Complaints
- [ ] Add animated particle backgrounds or circuit overlays
- [ ] Refine mobile responsiveness and accessibility
- [ ] Integrate backend APIs for real data

---

## 📦 Getting Started

1. **Install dependencies:**
   ```sh
   npm install
   ```
2. **Start the development server:**
   ```sh
   npm start
   ```
3. **Build for production:**
   ```sh
   npm run build
   ```

---

## 🖌️ Customization

- Edit `tailwind.config.js` for theme tweaks.
- Place custom assets (noise, geometry, etc.) in assets.
- Adjust component structure in `src/components/` and `src/pages/`.

---

## 🤝 Contributing

Pull requests and suggestions are welcome! Please open an issue to discuss your ideas.

---

## 📄 License

MIT

---

**Peanech Coding Hub** — Designed for the future of Coding Collection.