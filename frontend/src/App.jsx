import { useEffect, useState } from 'react';


function App() {
  const [citas, setCitas] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/citas')
      .then(res => res.json())
      .then(data => setCitas(data));
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-pink-600 text-center">Template</h1>
      <ul>
        {citas.map(cita => (
          <li key={cita.id}>{cita.texto}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
