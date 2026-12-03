import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/posts')
      .then(response => {
        if (!response.ok) throw new Error('Unable to load posts')
        return response.json()
      })
      .then(data => setPosts(data))
      .catch(error => setError(error.message))
  }, [])

  async function createPost(event) {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, author, content }),
      })

      if (!response.ok) throw new Error('Unable to create post')

      const newPost = await response.json()

      setPosts(previous => [newPost, ...previous])
      setTitle('')
      setAuthor('')
      setContent('')
    } catch (error) {
      setError(error.message)
    }
  }

  return (
    <div>
      <h1>My Blog</h1>

      <h2>Create a Post</h2>

      <form onSubmit={createPost}>
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
        />

        <input
          placeholder="Author"
          value={author}
          onChange={e => setAuthor(e.target.value)}
          required
        />

        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          required
        />

        <button type="submit">Create Post</button>
      </form>

      {error && <p>{error}</p>}

      <h2>Blog Posts</h2>

      {posts.map(post => (
        <div key={post._id} className="post">
          <h3>{post.title}</h3>
          <p>By {post.author}</p>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  )
}

export default App