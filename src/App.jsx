import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Using a high-quality abstract gradient placeholder for missing images
const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop";

function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        // Assuming Strapi is running locally on port 1337
        const response = await axios.get('http://localhost:1337/api/articles?populate=*');
        setArticles(response.data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data from Strapi:", err);
        // Fallback dummy data if Strapi is not running or no articles exist
        setArticles([
          {
            id: 1,
            title: "The Future of Digital Experiences",
            description: "Explore how modern web technologies like React and Strapi are reshaping the way we build and interact with digital content.",
            publishedAt: new Date().toISOString(),
            category: "Technology",
            content: [{ type: 'paragraph', children: [{ text: 'This is the detailed content for the future of digital experiences...' }] }]
          },
          {
            id: 2,
            title: "Mastering Headless CMS",
            description: "A deep dive into separating your content repository from your presentation layer for ultimate flexibility.",
            publishedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
            category: "Architecture",
            content: [{ type: 'paragraph', children: [{ text: 'Headless CMS is the future. Here is why...' }] }]
          },
          {
            id: 3,
            title: "Designing for Impact",
            description: "Learn the secrets behind creating UI/UX that not only looks beautiful but also drives user engagement.",
            publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
            category: "Design",
            content: [{ type: 'paragraph', children: [{ text: 'Design is not just what it looks like, but how it works...' }] }]
          },
          {
            id: 4,
            title: "The Rise of AI in Coding",
            description: "How generative AI is transforming the way developers write, debug, and ship software at scale.",
            publishedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
            category: "AI & Tech",
            content: [{ type: 'paragraph', children: [{ text: 'Artificial Intelligence is becoming an indispensable tool for modern developers...' }] }]
          },
          {
            id: 5,
            title: "Performance Optimization",
            description: "Advanced techniques for making your React applications blazingly fast and efficient for all users.",
            publishedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
            category: "Development",
            content: [{ type: 'paragraph', children: [{ text: 'Speed is a feature. In this article, we explore how to minimize bundle sizes and optimize rendering...' }] }]
          },
          {
            id: 6,
            title: "Sustainable Web Design",
            description: "Building digital products that are as kind to the planet as they are to the people who use them.",
            publishedAt: new Date(Date.now() - 86400000 * 15).toISOString(),
            category: "Ethics",
            content: [{ type: 'paragraph', children: [{ text: 'The internet has a carbon footprint. Here is how we can reduce it through efficient code and design...' }] }]
          }
        ]);
        // Set error but still show dummy data for visual feedback
        setError('Failed to connect to Strapi. Showing sample data instead.');
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return 'Recent';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Helper to render Strapi blocks as simple text if no renderer is available
  const renderContent = (content) => {
    if (!content) return "No content available.";
    if (typeof content === 'string') return content;
    if (Array.isArray(content)) {
      return content.map((block, idx) => {
        if (block.type === 'paragraph') {
          return <p key={idx} style={{ marginBottom: '1rem' }}>{block.children?.map(c => c.text).join('')}</p>;
        }
        return null;
      });
    }
    return "Complex content structure.";
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="title-badge">Strapi x React Platform</div>
        <h1 className="title">Discover Latest Insights</h1>
        <p className="subtitle">
          Explore our curated collection of articles powered by a headless Strapi backend and beautifully rendered with React.
        </p>
      </header>

      {loading ? (
        <div className="loading-container">
          <div className="loader"></div>
          <div className="loading-text">Synchronizing Data...</div>
        </div>
      ) : (
        <main>
          {error && (
            <div style={{ textAlign: 'center', marginBottom: '2rem', padding: '1rem', background: 'rgba(236, 72, 153, 0.1)', color: '#ec4899', borderRadius: '12px', border: '1px solid rgba(236, 72, 153, 0.2)', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}
          
          {articles.length === 0 ? (
            <div className="status-message glass-panel">
              <div className="status-icon">📝</div>
              <h2>No Content Yet</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>Create some articles in your Strapi dashboard to see them here.</p>
            </div>
          ) : (
            <div className="articles-grid">
              {articles.map((article) => {
                const articleData = article.attributes || article;
                const imgUrlRaw = articleData.cover?.url || articleData.cover?.data?.attributes?.url;
                const imageUrl = imgUrlRaw ? `http://localhost:1337${imgUrlRaw}` : PLACEHOLDER_IMAGE;
                const title = articleData.title || 'Untitled Article';
                const excerpt = articleData.description || 'Dive into this article to discover more insights and ideas.';
                const category = articleData.category || 'Article';
                
                return (
                  <article key={article.id} className="article-card glass-panel">
                    <div className="card-image-wrapper">
                      <img src={imageUrl} alt={title} className="card-image" />
                    </div>
                    <div className="card-content">
                      <div className="card-tag">{category}</div>
                      <h2 className="card-title">{title}</h2>
                      <p className="card-excerpt">{excerpt}</p>
                      
                      <div className="card-footer">
                        <div className="author-info">
                          <div className="author-avatar">
                            {title.charAt(0).toUpperCase()}
                          </div>
                          <span className="publish-date">
                            {formatDate(articleData.publishedAt || articleData.createdAt)}
                          </span>
                        </div>
                        <button 
                          className="read-more"
                          onClick={() => setSelectedArticle(articleData)}
                        >
                          Read <span>→</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      )}

      {/* Article Modal */}
      {selectedArticle && (
        <div className="modal-overlay" onClick={() => setSelectedArticle(null)}>
          <div className="modal-container glass-panel" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedArticle(null)}>×</button>
            <div className="modal-hero">
              <img 
                src={selectedArticle.cover?.url || selectedArticle.cover?.data?.attributes?.url ? `http://localhost:1337${selectedArticle.cover?.url || selectedArticle.cover?.data?.attributes?.url}` : PLACEHOLDER_IMAGE} 
                alt={selectedArticle.title} 
              />
            </div>
            <div className="modal-content">
              <div className="card-tag">{selectedArticle.category || 'Article'}</div>
              <h2 className="modal-title">{selectedArticle.title}</h2>
              <div className="modal-meta">
                <span>By {selectedArticle.author || 'Admin'}</span>
                <span className="dot"></span>
                <span>{formatDate(selectedArticle.publishedAt || selectedArticle.createdAt)}</span>
              </div>
              <div className="modal-body">
                {renderContent(selectedArticle.content)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
