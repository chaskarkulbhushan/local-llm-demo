
import { useState } from 'react';
import './App.css';
import { gateway } from './gateway';

interface SearchResponse {
  answer: string;
  source: string;
  confidence: number;
  matchedSource: string;
  reason: string;
  processingTimeMs: number;
}

function App() {
  const [searchText, setSearchText] = useState('');
  const [searchResult, setSearchResult] =
    useState<SearchResponse | null>(null);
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
      const result = await (await gateway).ask(query);
      console.log('Gateway response:', result);

      setSearchResult(result as SearchResponse);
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
              <h2>Search Result</h2>

              <span
                className={`source-badge ${
                  searchResult.source === 'local'
                    ? 'local-source'
                    : 'server-source'
                }`}
              >
                {searchResult.source}
              </span>
            </div>

            <div className="answer-section">
              <h3>Answer</h3>
              <p>{searchResult.answer}</p>
            </div>

            <div className="result-details">

              <div className="detail-item">
                <span>Confidence</span>
                <strong>
                  {searchResult.confidence}
                </strong>
              </div>

              <div className="detail-item">
                <span>Matched Source</span>
                <strong>
                  {searchResult.matchedSource}
                </strong>
              </div>

              <div className="detail-item">
                <span>Reason</span>
                <strong>
                  {searchResult.reason}
                </strong>
              </div>

              <div className="detail-item">
                <span>Processing Time</span>
                <strong>
                  {searchResult.processingTimeMs.toFixed(2)} ms
                </strong>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;