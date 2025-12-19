
// const React = require('react');
// const  { ToastProvider } = require('@/shared/providers/ToastProvider');
// const { NotesList } = require('@/features/notes/components/NotesList');
// 
// function App() {
//   return (
//     <ToastProvider>
//       <div style={{ padding: 20, fontFamily:'sans-serif' }}>
//         <h1>Notes App</h1>
//         <NotesList />
//       </div>
//     </ToastProvider>
//   );
// }
// module.exports = App;

import { NotesList } from "@/features/notes/components/NotesList";

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <NotesList />
    </div>
  );
}

