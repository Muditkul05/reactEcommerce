import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./admin.css";

const emptyForm = {
    name: "",
    description: "",
    price: "",
    stock: "",
    image_url: "",
    categories_id: "",
};

function Admin() {
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showAddForm, setShowAddForm] = useState(false);
    const [formData, setFormData] = useState(emptyForm);

    const [editingId, setEditingId] = useState(null);
    const [updateForm, setUpdateForm] = useState(emptyForm);

    const token = localStorage.getItem("token");

    useEffect(() => {
             if (!token) {
            navigate("/login");
            return;
        }
        const fetchProducts = async () => {
            try {
                const response = await fetch("http://localhost:3000/products/admin", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                });
                const data = await response.json();
                if (response.ok && Array.isArray(data)) {
                    setProducts(data);
                } else {
                    console.error("Data received is not an array");
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    function handleUpdateChange(e) {
        const { name, value } = e.target;
        setUpdateForm((prev) => ({ ...prev, [name]: value }));
    }

    function handleAdd() {
        setEditingId(null);
        setUpdateForm(emptyForm);
        setFormData(emptyForm);
        setShowAddForm((prev) => !prev);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const formProduct = {
            name: formData.name,
            description: formData.description,
            price: formData.price,
            stock: formData.stock,
            categories_id: formData.categories_id,
            image_url: formData.image_url,
        };
        try {
            const response = await fetch("http://localhost:3000/products/admin", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-type": "application/json",
                },
                body: JSON.stringify(formProduct),
            });
            const data = await response.json();
            if (response.ok) {
                const created = data.product || data;
                setProducts((prev) => [created, ...prev]);
                setFormData(emptyForm);
                setShowAddForm(false);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }

    async function handleUpdate(productId) {
        try {
            const response = await fetch(`http://localhost:3000/products/form/${productId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            const data = await response.json();

            if (!response.ok) {
                console.error("Failed to fetch product for update:", data);
                return;
            }

            const item = Array.isArray(data) ? data[0] : (data.product || data);
            setShowAddForm(false);
            setEditingId(productId);
            setUpdateForm({
                name: item.name ?? "",
                description: item.description ?? "",
                price: item.price ?? "",
                stock: item.stock ?? "",
                image_url: item.image_url ?? "",
                categories_id: item.categories_id ?? "",
            });
        } catch (error) {
            console.error("Error fetching product:", error);
        }
    }

    // 2. Click Save -> POST updated fields to backend and hide update form
    async function handleUpdateSubmit(e) {
        e.preventDefault();
        if (!editingId) return;

        const updatedPayload = {
            productId: editingId,
            name: updateForm.name,
            description: updateForm.description,
            price: updateForm.price,
            stock: updateForm.stock,
            categories_id: updateForm.categories_id,
            image_url: updateForm.image_url,
        };

        try {
            const response = await fetch(`http://localhost:3000/products/form/${editingId}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(updatedPayload),
            });

            const data = await response.json();
            if (!response.ok) {
                console.error("Failed to update product:", data);
                return;
            }

            const savedProduct = data.product || { id: editingId, ...updatedPayload };
            setProducts((prev) =>
                prev.map((prod) => (prod.id === editingId ? { ...prod, ...savedProduct } : prod))
            );
            setEditingId(null);
            setUpdateForm(emptyForm);
        } catch (error) {
            console.error("Error updating product:", error);
        }
    }

    async function handleRemove(productId) {
        if (!window.confirm("Are you sure you want to delete this product?")) return;

        try {
            const response = await fetch("http://localhost:3000/products/admin", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ productId }),
            });
            if (!response.ok) {
                console.error("failed to delete product");
                return;
            }
            setProducts((prev) => prev.filter((item) => item.id !== productId));
        } catch (err) {
            console.error(err);
        }
    }

    return (
        <div className="admin-container">
            <div className="admin-header">
                <div>
                    <h1>Product Inventory</h1>
                    <p>Manage your store products, pricing, and stock levels</p>
                </div>
                <button type="button" onClick={handleAdd} className="btn btn-add">
                    + Add Product
                </button>
            </div>

            {/* Add Product Form (hidden until + Add Product is clicked) */}
            <div className={`product-form-panel ${showAddForm ? "visible" : ""}`}>
                <form onSubmit={handleSubmit} className="product-form-card">
                    <div className="product-form-header">
                        <h3>Add New Product</h3>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => setShowAddForm(false)}
                        >
                            ✕
                        </button>
                    </div>

                    <div className="product-form-grid">
                        <div className="form-field">
                            <label>Name:</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Description:</label>
                            <input
                                type="text"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Price:</label>
                            <input
                                type="text"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Stock:</label>
                            <input
                                type="text"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>CategoryId:</label>
                            <input
                                type="text"
                                name="categories_id"
                                value={formData.categories_id}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>image_url:</label>
                            <input
                                type="text"
                                name="image_url"
                                value={formData.image_url}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="product-form-actions">
                        <button type="submit" className="btn btn-save">
                            Submit
                        </button>
                        <button
                            type="button"
                            className="btn btn-cancel"
                            onClick={() => setShowAddForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>

            {/* Update Product Form (hidden until Edit is clicked, hidden again on Save) */}
            <div className={`product-form-panel update-form-box ${editingId ? "visible" : ""}`}>
                <form onSubmit={handleUpdateSubmit} className="product-form-card">
                    <div className="product-form-header">
                        <h3>Edit Product #{editingId}</h3>
                        <button
                            type="button"
                            className="btn-close"
                            onClick={() => {
                                setEditingId(null);
                                setUpdateForm(emptyForm);
                            }}
                        >
                            ✕
                        </button>
                    </div>

                    <div className="product-form-grid">
                        <div className="form-field">
                            <label>Name:</label>
                            <input
                                type="text"
                                name="name"
                                value={updateForm.name}
                                onChange={handleUpdateChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Description:</label>
                            <input
                                type="text"
                                name="description"
                                value={updateForm.description}
                                onChange={handleUpdateChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Price:</label>
                            <input
                                type="text"
                                name="price"
                                value={updateForm.price}
                                onChange={handleUpdateChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>Stock:</label>
                            <input
                                type="text"
                                name="stock"
                                value={updateForm.stock}
                                onChange={handleUpdateChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>CategoryId:</label>
                            <input
                                type="text"
                                name="categories_id"
                                value={updateForm.categories_id}
                                onChange={handleUpdateChange}
                            />
                        </div>

                        <div className="form-field">
                            <label>image_url:</label>
                            <input
                                type="text"
                                name="image_url"
                                value={updateForm.image_url}
                                onChange={handleUpdateChange}
                            />
                        </div>
                    </div>

                    <div className="product-form-actions">
                        <button type="submit" className="btn btn-save">
                            Save
                        </button>
                        <button
                            type="button"
                            className="btn btn-cancel"
                            onClick={() => {
                                setEditingId(null);
                                setUpdateForm(emptyForm);
                            }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>

            <div className="table-wrapper">
                <table className="product-table">
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Description</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="empty-state">Loading products...</td>
                            </tr>
                        ) : products.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="empty-state">No products found.</td>
                            </tr>
                        ) : (
                            products.map((item, index) => (
                                <tr key={item.id || index}>
                                    <td>
                                        <img
                                            src={item.image_url || "https://via.placeholder.com/50"}
                                            alt={item.name}
                                            className="product-img"
                                        />
                                    </td>
                                    <td className="product-name">{item.name}</td>
                                    <td className="product-desc">{item.description}</td>
                                    <td className="product-price">₹{Number(item.price).toFixed(2)}</td>
                                    <td>
                                        <span className={`stock-badge ${item.stock > 0 ? "in-stock" : "out-of-stock"}`}>
                                            {item.stock > 0 ? `${item.stock} in stock` : "Out of stock"}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                type="button"
                                                onClick={() => handleUpdate(item.id)}
                                                className="btn btn-update"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleRemove(item.id)}
                                                className="btn btn-remove"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Admin;