import { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

export default function ApiPractice() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({ title: '', body: '' });
    const [editId, setEditId] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [deleting, setDeleting] = useState(null);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        document.title = 'API Functionality';
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(API_URL);
            setPosts(response.data);
        } catch (err) {
            setError('Failed to fetch posts. Please try again.');
            console.error('Fetch error:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const clearForm = () => {
        setFormData({ title: '', body: '' });
        setEditId(null);
    };

    const showMessage = (type, text, timeout = 3000) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), timeout);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.title.trim() || !formData.body.trim()) {
            showMessage('error', 'Please fill in all fields');
            return;
        }

        if (editId) {
            // Update
            setUpdating(true);
            try {
                const response = await axios.put(`${API_URL}/${editId}`, {
                    id: editId,
                    ...formData,
                    userId: 1
                });

                setPosts(posts.map(post =>
                    post.id === editId ? { ...post, ...formData } : post
                ));
                showMessage('success', 'Post updated successfully!');
                clearForm();
            } catch (err) {
                showMessage('error', 'Failed to update post. Please try again.');
                console.error('Update error:', err);
            } finally {
                setUpdating(false);
            }
        } else {
            // Create
            setSubmitting(true);
            try {
                const response = await axios.post(API_URL, {
                    ...formData,
                    userId: 1
                });

                setPosts([response.data, ...posts]);
                showMessage('success', 'Post created successfully!');
                clearForm();
            } catch (err) {
                showMessage('error', 'Failed to create post. Please try again.');
                console.error('Submit error:', err);
            } finally {
                setSubmitting(false);
            }
        }
    };

    const handleEdit = (post) => {
        setFormData({ title: post.title, body: post.body });
        setEditId(post.id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this post?')) return;

        setDeleting(id);
        try {
            await axios.delete(`${API_URL}/${id}`);
            setPosts(posts.filter(post => post.id !== id));
            showMessage('success', 'Post deleted successfully!');
        } catch (err) {
            showMessage('error', 'Failed to delete post. Please try again.');
            console.error('Delete error:', err);
        } finally {
            setDeleting(null);
        }
    };

    const cancelEdit = () => {
        clearForm();
    };

    return (
        <div className="api-practice">
            <h1>API Practice</h1>

            {message.text && (
                <div className={`message ${message.type}`}>
                    {message.text}
                </div>
            )}

          
            <div className="post-form-section">
                <h2>{editId ? 'Edit Post' : 'Create New Post'}</h2>
                <form onSubmit={handleSubmit} className="post-form">
                    <div className="form-group">
                        <label htmlFor="title">Title:</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            placeholder="Enter title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="body">Body:</label>
                        <textarea
                            id="body"
                            name="body"
                            value={formData.body}
                            onChange={handleInputChange}
                            placeholder="Enter body text"
                            required
                            rows="4"
                        />
                    </div>

                    <div className="button-group">
                        <button
                            type="submit"
                            className="submit-btn"
                            disabled={submitting || updating}
                        >
                            {submitting ? 'Creating...' : updating ? 'Updating...' : editId ? 'Update Post' : 'Create Post'}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={cancelEdit}
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <div className="posts-section">
                <h2>Posts</h2>

                {loading && <div className="loading">Loading posts...</div>}

                {error && <div className="error">{error}</div>}

                {!loading && !error && (
                    <div className="posts-table-container">
                        <table className="posts-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Title</th>
                                    <th>Body</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map(post => (
                                    <tr key={post.id}>
                                        <td>{post.id}</td>
                                        <td>{post.title}</td>
                                        <td>{post.body}</td>
                                        <td>
                                            <div className="action-buttons">
                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(post)}
                                                    disabled={deleting === post.id}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(post.id)}
                                                    disabled={deleting === post.id}
                                                >
                                                    {deleting === post.id ? 'Deleting...' : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}