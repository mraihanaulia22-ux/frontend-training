interface ProjectCardProps {
  title: string;
  tag: string;
  description: string;
}

const ProjectCard = ({ title, tag, description }: 
  ProjectCardProps) => {
    return (
      <div style={{ border: '1px solid #cbd5e1', borderRadius: '12px', padding: '20px', marginBottom: '16px', background: '#fff', color: '#1e293b'}}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px'}}>
          <h2 style={{ margin: '0', fontSize: '18px'}}>{title}</h2>
          <span style={{backgroundColor: '#f3e8ff', color: '#7e22ce', fontSize: '12px', padding: '4px 10px', borderRadius: '999px', fontWeight: 'bold'}}>{tag}</span>
        </div>
        <p style={{ margin: '0', color: '#475569', fontSize: '14px'}}>{description}</p>
      </div>
    );
  }

  function App() {
    return (
      <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px'}}>
        <h1>Portofolio Proyek Saya</h1>
        
        <ProjectCard
        title="Redesign Aplikasi Kasir"
        tag="Figma"
        description="Membuat ulang tampilan kasir agar lebih cepat digunakan"/>

        <ProjectCard
        title="Profile Card Interaktif"
        tag="HTML/CSS/JS"
        description="Integrasi Github API dengan Vanilla Javascript"/>
        
      </div>
    )
  }

export default App;