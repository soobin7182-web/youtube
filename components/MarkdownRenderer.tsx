import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // A very simple parser to handle basics without heavy libraries
  const lines = content.split('\n');
  
  return (
    <div className="space-y-4 text-zinc-300 leading-relaxed">
      {lines.map((line, index) => {
        // Headers
        if (line.startsWith('### ')) {
          return <h3 key={index} className="text-lg font-bold text-secondary mt-6 mb-2">{line.replace('### ', '')}</h3>;
        }
        if (line.startsWith('## ')) {
          return <h2 key={index} className="text-xl font-bold text-primary mt-8 mb-4 border-b border-zinc-700 pb-2">{line.replace('## ', '')}</h2>;
        }
        if (line.startsWith('# ')) {
          return <h1 key={index} className="text-2xl font-extrabold text-white mt-8 mb-4">{line.replace('# ', '')}</h1>;
        }
        
        // Scene Directions (usually in brackets)
        if (line.trim().startsWith('[') && line.trim().endsWith(']')) {
           return <p key={index} className="text-sm text-emerald-400 font-mono bg-emerald-950/30 p-2 rounded border border-emerald-900/50 inline-block">{line}</p>;
        }

        // Bullet points
        if (line.trim().startsWith('- ')) {
          return (
            <div key={index} className="flex gap-2 pl-4">
              <span className="text-zinc-500">•</span>
              <span>{renderBold(line.replace('- ', ''))}</span>
            </div>
          );
        }

        // Empty lines
        if (line.trim() === '') {
          return <div key={index} className="h-2"></div>;
        }

        // Standard text
        return <p key={index}>{renderBold(line)}</p>;
      })}
    </div>
  );
};

// Helper to handle **bold** text
const renderBold = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};

export default MarkdownRenderer;