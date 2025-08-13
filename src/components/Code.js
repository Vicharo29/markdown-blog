import CopyToClipboard from 'react-copy-to-clipboard'
import { PrismLight as SyntaxHighlighter} from 'react-syntax-highlighter'
import { materialDark, materialLight } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { CopyIcon, PasteIcon } from './assets/icons'
import { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../App';

export default function Code({children, language}) {
    const [copied, setCopied] = useState(false);

    const {isDarkMode} = useContext(ThemeContext);
  
    useEffect(() => {
        const timer = setTimeout(() => {
            setCopied(false);
        }, 1200);

        return () => clearTimeout(timer);
    }, [copied]);

    return (
    <div className="code-snippet">
        <CopyToClipboard text={children} onCopy={()=>setCopied(true)}>
            <button className='icon copy-button'>
                {copied ? <PasteIcon /> : <CopyIcon />}
            </button>
        </CopyToClipboard>
      <SyntaxHighlighter
        language={language}
        style={isDarkMode ? materialDark : materialLight}
      >
        {children}
      </SyntaxHighlighter>
    </div>
  )
}
