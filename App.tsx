import React, { useState } from 'react';

// 1. Gi-define ang Author interface para sa TypeScript
interface Author {
  id: number;
  firstName: string;
  lastName: string;
}

function App() {
  // 2. State definitions nga naay saktong types
  const [authors, setAuthors] = useState<Author[]>([]);
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [editId, setEditId] = useState<number | null>(null);

  // 3. Logic para sa pag-Save (Add o Update)
  const handleSave = () => {
    if (!firstName || !lastName) return;

    if (editId !== null) {
      // Update existing author
      setAuthors(authors.map(a => 
        a.id === editId ? { ...a, firstName, lastName } : a
      ));
      setEditId(null);
    } else {
      // Add new author
      const newAuthor: Author = {
        id: Date.now(),
        firstName,
        lastName
      };
      setAuthors([...authors, newAuthor]);
    }

    // Limpyohan ang inputs
    setFirstName('');
    setLastName('');
  };

  // 4. Logic para sa pag-Delete
  const deleteAuthor = (id: number) => {
    setAuthors(authors.filter(a => a.id !== id));
  };

  // 5. Logic para sa pag-Edit (Load data to inputs)
  const startEdit = (author: Author) => {
    setFirstName(author.firstName);
    setLastName(author.lastName);
    setEditId(author.id);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Author CRUD (TypeScript)</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <input 
          placeholder="Enter first name..." 
          value={firstName} 
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirstName(e.target.value)} 
          style={{ padding: '8px' }}
        />
        <input 
          placeholder="Enter last name..." 
          value={lastName} 
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)} 
          style={{ padding: '8px', marginLeft: '5px' }}
        />
        <button onClick={handleSave} style={{ padding: '8px 15px', marginLeft: '5px', cursor: 'pointer' }}>
          {editId !== null ? 'Update' : 'Add'}
        </button>
      </div>

      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {authors.map((author) => (
          <li key={author.id} style={{ marginBottom: '10px', padding: '10px', borderBottom: '1px solid #ddd' }}>
            {author.firstName} {author.lastName}
            <button onClick={() => startEdit(author)} style={{ marginLeft: '15px' }}>Edit</button>
            <button onClick={() => deleteAuthor(author.id)} style={{ marginLeft: '5px' }}>Delete</button>
          </li>
        ))}
      </ul>

      {authors.length === 0 && <p style={{ color: 'gray' }}>No authors added yet.</p>}
    </div>
  );
}

export default App;
