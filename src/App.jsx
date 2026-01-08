

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './index.css' // Tailwind CSS

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-6">
//       <div className="flex gap-6 mb-6">
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="w-20" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="w-20" alt="React logo" />
//         </a>
//       </div>

//       <h1 className="text-4xl font-bold mb-6">Vite + React</h1>

//       <div className="flex flex-col items-center bg-gray-800 p-6 rounded-xl shadow-md mb-6">
//         <button
//           onClick={() => setCount((count) => count + 1)}
//           className="px-4 py-2 bg-indigo-600 rounded-lg hover:bg-indigo-500 transition"
//         >
//           count is {count}
//         </button>
//         <p className="mt-2 text-gray-300">
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>

//       <p className="text-gray-400">
//         Click on the Vite and React logos to learn more
//       </p>
//     </div>
//   )
// }

// export default App


import { AuthProvider } from "./auth/AuthContent";
import AppRouter from "./routers/Approuter";


function App() {
return (
<AuthProvider>
<AppRouter />
</AuthProvider>
);
}
export default App;

