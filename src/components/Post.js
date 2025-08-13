import Markdown from 'markdown-to-jsx'
import { useEffect, useState } from 'react';
import Code from './Code';

export default function Post() {
    const [postContent, setPostContent] = useState('');

    useEffect(() => {
        import("../markdown/article.md")
            .then(res=> {
                fetch(res.default)
                    .then(res => res.text())
                    .then(article => setPostContent(article))
                    .catch(err => console.error("Error fetching the markdown file:", err));
                })
    }, []);


  return (
    <article className="article">
        <div className="container">
            <div className="post-wrapper">
                <h1>Posts</h1>
                <Markdown
                    options={{
                        overrides: {
                            Code: {
                                component: Code
                            }
                            }
                        }
                    }
                >
                    {postContent}
                </Markdown>
            </div>
        </div>
    </article>
  )
}
