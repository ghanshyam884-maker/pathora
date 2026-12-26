import React from 'react';
import { FileText, Upload, Send, Trash2, ChevronLeft, ChevronRight, BookOpen, LoaderCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { askGroq } from '../lib/groq';
import { buildPdfContext } from '../lib/pdfContext';

export default function Library() {
  const [file, setFile] = React.useState(null);
  const [pages, setPages] = React.useState([]);
  const [page, setPage] = React.useState(1);
  const [messages, setMessages] = React.useState([]);
  const [question, setQuestion] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [reading, setReading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [pdfjs, setPdfjs] = React.useState(null);

  React.useEffect(() => {
    import('pdfjs-dist').then(async module => {
      module.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${module.version}/pdf.worker.min.mjs`;
      setPdfjs(module);
    }).catch(() => setError('PDF reader could not initialise.'));
  }, []);

  async function load(selectedFile) {
    if (!selectedFile) return;
    if (selectedFile.type !== 'application/pdf') {
      setError('Please choose a PDF file.');
      return;
    }

    setError('');
    setReading(true);
    setMessages([]);
    setPages([]);
    setPage(1);

    try {
      const bytes = await selectedFile.arrayBuffer();
      const document = await pdfjs.getDocument({ data: bytes }).promise;
      const extracted = [];

      for (let index = 1; index <= document.numPages; index += 1) {
        const pdfPage = await document.getPage(index);
        const content = await pdfPage.getTextContent();
        extracted.push(content.items.map(item => item.str).join(' '));
      }

      setPages(extracted);
      setFile({ name: selectedFile.name, size: selectedFile.size });
    } catch (loadError) {
      setError(`Could not read this PDF: ${loadError.message}`);
    } finally {
      setReading(false);
    }
  }

  async function send(event) {
    event.preventDefault();
    if (!question.trim() || !pages.length || loading) return;

    const currentQuestion = question.trim();
    const nextMessages = [...messages, { role: 'user', content: currentQuestion }];
    setMessages(nextMessages);
    setQuestion('');
    setLoading(true);
    setError('');

    try {
      const context = buildPdfContext(pages, currentQuestion);
      const answer = await askGroq([{
        role: 'user',
        content: `Answer the student's question using the PDF text below. Cite page numbers for relevant claims. If the answer is not in the provided text, say so rather than guessing.\n\nPDF: ${file.name}\n\nDOCUMENT TEXT:\n${context}\n\nQUESTION: ${currentQuestion}`
      }], 'You are a careful study companion. Use only the provided document as the source. Cite page numbers like (Page 3). Be clear when information is absent.', { maxTokens: 1200 });
      setMessages([...nextMessages, { role: 'assistant', content: answer }]);
    } catch (requestError) {
      setMessages(nextMessages);
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  const size = bytes => bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(0)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`;

  return (
    <div>
      <div className="page-intro">
        <span className="eyebrow">YOUR STUDY LIBRARY</span>
        <h1>Read with a little more clarity.</h1>
        <p className="muted">Bring your own study material. Ask questions grounded in the document, with page references.</p>
      </div>
      <div className="library-layout">
        <section className="reader-panel">
          <div className="reader-toolbar">
            <div className="reader-file">
              <div className="pdf-icon"><FileText size={18}/></div>
              <div>
                <b>{file?.name || 'Document reader'}</b>
                <small>{file ? `${pages.length} pages · ${size(file.size)}` : 'Upload a PDF to begin'}</small>
              </div>
            </div>
            {file && (
              <button className="icon-button" title="Remove PDF" onClick={() => { setFile(null); setPages([]); setMessages([]); }}>
                <Trash2 size={17}/>
              </button>
            )}
          </div>

          {!file ? (
            <label className="upload-zone">
              <input type="file" accept="application/pdf" onChange={event => load(event.target.files?.[0])} hidden/>
              <div className="upload-symbol">{reading ? <LoaderCircle className="spin" size={26}/> : <Upload size={25}/>}</div>
              <h3>{reading ? 'Reading your document…' : 'Drop in your study material'}</h3>
              <p>Choose a PDF from your device. The document is processed in your browser.</p>
              <span className="button outline">Select PDF <Upload size={15}/></span>
              <small>PDF files only · Text-based PDFs work best</small>
            </label>
          ) : (
            <>
              <div className="pdf-page">
                <div className="pdf-page-top"><span>PAGE {page} OF {pages.length}</span><BookOpen size={15}/></div>
                <div className="pdf-text">{pages[page - 1] || <i>This page contains no extractable text. It may be a scanned image PDF.</i>}</div>
                <div className="pdf-pagination">
                  <button className="icon-button" disabled={page <= 1} onClick={() => setPage(current => current - 1)}><ChevronLeft size={18}/></button>
                  <span>{page} / {pages.length}</span>
                  <button className="icon-button" disabled={page >= pages.length} onClick={() => setPage(current => current + 1)}><ChevronRight size={18}/></button>
                </div>
              </div>
              <div className="reader-bottom">
                <label className="button outline file-change">Change PDF<input type="file" accept="application/pdf" hidden onChange={event => load(event.target.files?.[0])}/></label>
                <span>Text extraction view · Original layout may differ</span>
              </div>
            </>
          )}
        </section>

        <section className="chat-panel">
          <div className="chat-heading">
            <div className="chat-heading-icon"><BookOpen size={18}/></div>
            <div><b>Ask your document</b><small>Document-grounded study chat</small></div>
            <span className="online-dot"/>
          </div>
          <div className="chat-messages">
            {!messages.length ? (
              <div className="chat-empty">
                <div className="chat-empty-icon"><BookOpen size={24}/></div>
                <h3>Your study companion.</h3>
                <p>Ask for explanations, summaries or clarification from the PDF you uploaded.</p>
                <div className="suggested-questions">
                  {['Summarise the key ideas', 'Explain a difficult concept', 'What should I revise?'].map(suggestion => (
                    <button key={suggestion} disabled={!file} onClick={() => setQuestion(suggestion)}>{suggestion} <span>↗</span></button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message, index) => (
                <div className={`chat-message ${message.role}`} key={index}>
                  <span>{message.role === 'assistant' ? 'PATHORA' : 'YOU'}</span>
                  {message.role === 'assistant'
                    ? <div className="chat-markdown"><ReactMarkdown>{message.content}</ReactMarkdown></div>
                    : <p>{message.content}</p>}
                </div>
              ))
            )}
            {loading && <div className="chat-message assistant"><span>PATHORA</span><p className="typing">Reading and thinking…</p></div>}
          </div>
          {error && <div className="chat-error">{error}</div>}
          <form className="chat-input" onSubmit={send}>
            <input
              value={question}
              onChange={event => setQuestion(event.target.value)}
              placeholder={file ? 'Ask something about this PDF…' : 'Upload a PDF to start asking'}
              disabled={!file || loading}
            />
            <button disabled={!file || !question.trim() || loading} aria-label="Send question"><Send size={17}/></button>
          </form>
          <div className="chat-disclaimer">Answers are AI-generated. Verify important details against your document.</div>
        </section>
      </div>
    </div>
  );
}
