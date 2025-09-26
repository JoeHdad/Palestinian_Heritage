const BlogList = ({ blogs, title = "Related Blogs" }) => {
  if (!blogs || blogs.length === 0) {
    return (
      <div className="mt-4">
        <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
        <p className="text-gray-500 text-sm">No blogs available yet.</p>
      </div>
    )
  }

  return (
    <div className="mt-4">
      <h3 className="font-semibold text-gray-700 mb-2">{title}</h3>
      <div className="space-y-3">
        {blogs.map((blog) => (
          <div key={blog.id} className="border-l-4 border-blue-500 pl-4 py-2">
            <h4 className="font-medium text-gray-800 text-sm mb-1">
              {blog.attributes?.title || blog.title}
            </h4>
            <p className="text-gray-600 text-xs line-clamp-2">
              {blog.attributes?.content || blog.content}
            </p>
            {blog.attributes?.publishedAt && (
              <p className="text-gray-400 text-xs mt-1">
                {new Date(blog.attributes.publishedAt).toLocaleDateString()}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default BlogList