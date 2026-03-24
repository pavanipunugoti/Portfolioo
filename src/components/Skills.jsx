import { Database, Code2, Layout, Wrench, BarChart } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code2 size={24} />,
      skills: ["Python (Advanced)", "C", "JavaScript"]
    },
    {
      title: "Database",
      icon: <Database size={24} />,
      skills: ["SQL (Joins, Aggregations, Window Functions)", "MySQL"]
    },
    {
      title: "Backend & Web",
      icon: <Layout size={24} />,
      skills: ["Django", "REST APIs", "HTML", "CSS", "React.js"]
    },
    {
      title: "Data Tools",
      icon: <BarChart size={24} />,
      skills: ["Power BI (DAX, Dashboards)", "Excel (Power Query, PivotTables)"]
    },
    {
      title: "Tools & Version Control",
      icon: <Wrench size={24} />,
      skills: ["Git", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="container">
      <h2 className="section-title fade-in visible">Technical Skills</h2>
      
      <div className="skills-grid fade-in visible">
        {skillCategories.map((category, index) => (
          <div key={index} className="skill-category glass-card fade-in visible" style={{transitionDelay: `${index * 100}ms`}}>
            <h3 className="flex items-center gap-3">
              <span className="skill-icon p-2 rounded-lg bg-[#00e5ff1a] text-[#00E5FF]">
                {category.icon}
              </span>
              {category.title}
            </h3>
            <div className="skill-list">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
