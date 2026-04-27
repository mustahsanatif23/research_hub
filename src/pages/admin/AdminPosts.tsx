export function AdminPosts() {
  const posts = [
    { id: 1, title: 'First Post', author: 'John Doe' },
    { id: 2, title: 'Second Post', author: 'Jane Smith' },
  ]

  return (
    <div>
      <h1>Posts Management</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
          </tr>
        </thead>
        <tbody>
          {posts.map(post => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.author}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
