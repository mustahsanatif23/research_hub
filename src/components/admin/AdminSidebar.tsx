export function AdminSidebar() {
  return (
    <aside className="sidebar">
      <h2>Admin Menu</h2>
      <nav>
        <ul>
          <li><a href="/admin">Overview</a></li>
          <li><a href="/admin/users">Users</a></li>
          <li><a href="/admin/posts">Posts</a></li>
        </ul>
      </nav>
    </aside>
  )
}
