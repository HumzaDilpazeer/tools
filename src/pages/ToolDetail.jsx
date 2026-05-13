import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import Base64Converter from '../components/tools/Base64Converter';
import CaseConverter from '../components/tools/CaseConverter';
import ImageFileTool from '../components/tools/ImageFileTool';
import JsonFormatter from '../components/tools/JsonFormatter';
import PasswordGenerator from '../components/tools/PasswordGenerator';
import UrlEncoderDecoder from '../components/tools/UrlEncoderDecoder';
import WordCounter from '../components/tools/WordCounter';
import { selectLocalTool } from '../features/tools/toolsSlice';
const registry = { 'word-counter': <WordCounter />, 'character-counter': <WordCounter />, 'case-converter': <CaseConverter />, 'json-formatter': <JsonFormatter />, 'json-validator': <JsonFormatter />, 'base64-converter': <Base64Converter />, 'url-encoder-decoder': <UrlEncoderDecoder />, 'password-generator': <PasswordGenerator />, 'image-to-pdf': <ImageFileTool type="pdf" />, 'image-compressor': <ImageFileTool type="compress" /> };
export default function ToolDetail() { const { slug } = useParams(); const dispatch = useDispatch(); const { selectedTool } = useSelector((state) => state.tools); useEffect(() => { dispatch(selectLocalTool(slug)); }, [dispatch, slug]); if (!selectedTool) return <div className="mx-auto max-w-4xl px-4 py-16"><h1 className="text-3xl font-black">Tool not found</h1><Link className="mt-4 inline-flex text-brand-700" to="/tools">Back to tools</Link></div>; return <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8"><Link className="text-sm font-semibold text-brand-700" to="/tools">← Back to tools</Link><div className="my-8"><p className="text-sm font-bold uppercase tracking-wide text-brand-700">{selectedTool.category}</p><h1 className="mt-2 text-4xl font-black text-slate-950">{selectedTool.title}</h1><p className="mt-3 text-lg text-slate-600">{selectedTool.description}</p></div>{registry[slug] || <div className="tool-panel">This tool is registered but its UI has not been implemented yet.</div>}</section>; }
