import { useEffect, useState } from "react";
import { marked } from "marked";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const NoteEditor: React.FC<Props> = ({ value, onChange }) => {
  const [markdown, setMarkdown] = useState(value);
  const [html, setHtml] = useState("");

  useEffect(() => {
    setHtml(marked.parse(markdown));
  }, [markdown]);

  return (
    <div style={{ display: "flex", gap: 12 }}>
      <textarea
        value={markdown}
        onChange={(e) => {
          setMarkdown(e.target.value);
          onChange(marked.parse(e.target.value));
        }}
        style={{ flex: 1, height: 150 }}
      />
      <div
        style={{ flex: 1, border: "1px solid #ccc", padding: 8 }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};



// const React = require('react');
// const { useState, useEffect } = require('react');
// const { marked } = require('marked');
// const { useEditor, EditorContent } = require('@tiptap/react');
// const StarterKit = require('@tiptap/starter-kit').default;
// const Image = require('@tiptap/extension-image').default;
// 
// exports.NoteEditor = function({ value, onChange, saveAsHTML=true, useTipTap=false }){
//   const [markdown,setMarkdown] = useState(value);
//   const [htmlPreview,setHtmlPreview]=useState("");
//   useEffect(()=>{setHtmlPreview(marked.parse(markdown));},[markdown]);
// 
//   const editor = useEditor({
//     extensions: [StarterKit, Image],
//     content: useTipTap?value:"",
//     onUpdate({editor}){ if(useTipTap) onChange(editor.getHTML()); }
//   });
// 
//   const insertImage = async(file)=>{
//     const fd=new FormData(); fd.append('file',file);
//     const res = await fetch('http://localhost:3000/api/upload',{method:'POST',body:fd});
//     const data = await res.json();
//     editor?.chain().focus().setImage({src:data.url}).run();
//   };
// 
//   if(useTipTap) return React.createElement('div', null, 
//     React.createElement('input',{type:'file', accept:'image/*', onChange:e=>e.target.files&&insertImage(e.target.files[0])}),
//     React.createElement(EditorContent,{editor})
//   );
// 
//   return React.createElement('div',{style:{display:'flex',gap:12,height:400}},
//     React.createElement('textarea',{value:markdown,onChange:e=>{const md=e.target.value; setMarkdown(md); onChange(saveAsHTML?marked.parse(md):md);}, style:{flex:1,padding:8,fontFamily:'monospace'}}),
//     React.createElement('div',{style:{flex:1,border:'1px solid #ddd',padding:8,overflowY:'auto',background:'#fafafa'}, dangerouslySetInnerHTML:{__html:htmlPreview}})
//   );
// };
