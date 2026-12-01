
import { useState } from 'react';
import './App.css';
import { gateway } from './gateway';
import type { RetrievalContext } from 'smart-ai-gateway-sdk';

function App() {
  const [searchText, setSearchText] = useState('');
  const [searchResult, setSearchResult] =
    useState<RetrievalContext | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    const query = searchText.trim();

    if (!query || loading) {
      return;
    }

    setLoading(true);
    setError('');
    setSearchResult(null);

    try {
      const context = await (await gateway).retrieveContext(query, 5);
      setSearchResult(context);
    } catch (err) {
      console.error('Search error:', err);
      setError('Something went wrong while processing your search. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="app">
      <main className="search-container">

        <h1 className="app-title">
          <span className="blue">Local LLM Search</span>
        </h1>

        <div className="search-box">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search Locally..."
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        <button
          className="search-button"
          onClick={handleSearch}
          disabled={loading || !searchText.trim()}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {searchResult && (
          <div className="result-card">
            <div className="result-header">
              <h2>Retrieved Context</h2>
              <span className="source-badge local-source">
                {searchResult.diagnostics.matchCount} matches
              </span>
            </div>
            <p className="context-summary">
              Evidence from {searchResult.diagnostics.contributingSourceCount} of{' '}
              {searchResult.diagnostics.participatingSourceCount} configured sources
            </p>
            {searchResult.matches.length > 0 ? (
              <div className="context-list">
                {searchResult.matches.map((match) => (
                  <article className="context-match" key={match.contextRank}>
                    <div className="context-match-header">
                      <span className="source-badge local-source">
                        {match.sourceName}
                      </span>
                      <span>
                        #{match.contextRank} · {(match.confidence * 100).toFixed(1)}%
                        confidence
                      </span>
                    </div>
                    <div className="answer-section">
                      <h3>Document: {match.documentId}</h3>
                      <p className="context-evidence">{match.evidence}</p>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="context-empty">
                No matching context found in the configured sources.
              </p>
            )}
          </div>
        )}

      </main>
    </div>
  );
}

export default App;