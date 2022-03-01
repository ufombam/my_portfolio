import React, { forwardRef } from 'react';
import './Blog.css';


const Blog = forwardRef((props,ref) => {
    return (
        <div className="art-container" ref={ref}>
            <div className='h4'></div>
            <div>
                <h1>My Articles</h1>
            </div>
            <div className='row '>
                <div className='tabx pointer shadow-5' >
                    <h2 className='child link'>[Article Title]</h2>
                    <p>Date</p>
                    <p><a className='white no-underline' href='https://github.com'>Link</a></p>
                </div>
            </div>
        </div>
    );
})

export default Blog;