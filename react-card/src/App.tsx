import { useState } from "react";


interface ProjectCardProps {
  title: string;
  tag: string;
  description: string;
}

const ProjectCard = ({ title, tag, description }: 
  ProjectCardProps) => {
    
    const [likes, setLikes] = useState(0);

    return (
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '20px', marginBottom: '16px', background: '#fff', color: '#1e293b'}}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
          <h2 style={{ margin: '0', fontSize: '18px'}}>{title}</h2>
          <span style={{backgroundColor: '#f3e8ff', color: '#7e22ce', fontSize: '12px', padding: '4px 10px', borderRadius: '999px', fontWeight: 'bold'}}>{tag}</span>
        </div>
        <p style={{ margin: '0', color: '#475569', fontSize: '14px'}}>{description}</p>

        <button onClick={() => setLikes(likes + 1)}
          style={{ marginTop: '12px', padding: '6px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', cursor: 'pointer', fontWeight: 'bold', color: '#334155', }}>
            Apresiasi ({likes})
          </button>

      </div>
    );
  }


  const projects = [
    {
      id: 1,
      title: 'Redesign Aplikasi Kasir',
      tag: 'Figma',
      description: 'Membuat ulang tampilan kasir agar lebih cepat digunakan',
    },

    {
      id: 2,
      title: 'Profile Card Interaktif',
      tag: 'HTML/CSS/JS',
      description: 'Integrasi Github API dengan Vanilla Javascript',
    },

    {
      id: 3,
      title: 'Project Showcase Card',
      tag: 'Tailwind CSS',
      description: 'Slicing kartu proyek responsif dengan utility-first CSS',
    },
  ]

  function App() {
    return (
      <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px'}}>
        <h1>Portofolio Proyek Saya</h1>
{/*         
        <ProjectCard
        title="Redesign Aplikasi Kasir"
        tag="Figma"
        description="Membuat ulang tampilan kasir agar lebih cepat digunakan"/>

        <ProjectCard
        title="Profile Card Interaktif"
        tag="HTML/CSS/JS"
        description="Integrasi Github API dengan Vanilla Javascript"/> */}


        {[projects.map((projects) => (
          <ProjectCard
          key= {projects.id}
          title= {projects.title}
          tag= {projects.tag}
          description= {projects.description}
          />
        ))]}


      </div>
    )
  }

export default App;