import { useState } from 'react';
import Button from '../common/Button';
import Input from '../common/Input';
import { copyToClipboard } from '../../utils/helpers';
const titleCase = (value) => value.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
export default function CaseConverter() { const [text, setText] = useState(''); const transforms = [{ label: 'UPPERCASE', run: (v) => v.toUpperCase() }, { label: 'lowercase', run: (v) => v.toLowerCase() }, { label: 'Title Case', run: titleCase }, { label: 'Sentence case', run: (v) => v.charAt(0).toUpperCase() + v.slice(1).toLowerCase() }]; return <div className="tool-panel"><Input as="textarea" id="case-converter" label="Text to convert" rows="8" value={text} onChange={(e) => setText(e.target.value)} /><div className="mt-4 flex flex-wrap gap-3">{transforms.map((item) => <Button key={item.label} variant="secondary" onClick={() => setText(item.run(text))}>{item.label}</Button>)}<Button variant="outline" onClick={() => copyToClipboard(text)}>Copy output</Button></div></div>; }
