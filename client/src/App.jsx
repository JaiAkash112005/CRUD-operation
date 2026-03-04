import { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";
import "./App.css";
import UserTable from "./components/UserTable";
import UserModal from "./components/UserModal";
import SearchBar from "./components/SearchBar";
import StatsCards from "./components/StatsCards";
import Toast from "./components/Toast";
import LoadingSpinner from "./components/LoadingSpinner";
import ConfirmDialog from "./components/ConfirmDialog";

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userData, setUserData] = useState({ name: "", age: "", city: "" });
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [confirmDialog, setConfirmDialog] = useState({ show: false, userId: null });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5);

  const getAllUsers = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:8000/users");
      setUsers(response.data);
      setFilteredUsers(response.data);
    } catch (error) {
      showToast("Failed to fetch users", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllUsers();
  }, [getAllUsers]);

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(term.toLowerCase()) ||
        user.city.toLowerCase().includes(term.toLowerCase()) ||
        user.age.toString().includes(term)
    );
    setFilteredUsers(filtered);
    setCurrentPage(1);
  }, [users]);

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });

    const sortedUsers = [...filteredUsers].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setFilteredUsers(sortedUsers);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8000/users/${id}`);
      await getAllUsers();
      showToast("User deleted successfully", "success");
    } catch (error) {
      showToast("Failed to delete user", "error");
    }
    setConfirmDialog({ show: false, userId: null });
  };

  const handleAddRecord = () => {
    setUserData({ name: "", age: "", city: "" });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setUserData({ name: "", age: "", city: "" });
  };

  const handleSubmit = async (formData) => {
    try {
      if (formData.id) {
        await axios.patch(`http://localhost:8000/users/${formData.id}`, formData);
        showToast("User updated successfully", "success");
      } else {
        await axios.post("http://localhost:8000/users", formData);
        showToast("User added successfully", "success");
      }
      await getAllUsers();
      closeModal();
    } catch (error) {
      showToast("Operation failed", "error");
    }
  };

  const handleUpdateRecord = (user) => {
    setUserData(user);
    setIsModalOpen(true);
  };

  const stats = useMemo(() => {
    const totalUsers = users.length;
    const avgAge = users.length > 0 ? Math.round(users.reduce((sum, user) => sum + parseInt(user.age), 0) / users.length) : 0;
    const cities = [...new Set(users.map(user => user.city))].length;
    const youngestAge = users.length > 0 ? Math.min(...users.map(user => parseInt(user.age))) : 0;
    
    return { totalUsers, avgAge, cities, youngestAge };
  }, [users]);

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">👥</span>
            Advanced User Management System
          </h1>
          <p className="app-subtitle">Manage your users with style and efficiency</p>
        </header>

        <StatsCards stats={stats} />

        <div className="controls-section">
          <SearchBar onSearch={handleSearch} searchTerm={searchTerm} />
          <button className="btn btn-primary add-btn" onClick={handleAddRecord}>
            <span className="btn-icon">➕</span>
            Add New User
          </button>
        </div>

        <UserTable
          users={currentUsers}
          onEdit={handleUpdateRecord}
          onDelete={(id) => setConfirmDialog({ show: true, userId: id })}
          onSort={handleSort}
          sortConfig={sortConfig}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          indexOfFirstItem={indexOfFirstItem}
        />

        {totalPages > 1 && (
          <div className="pagination">
            <button
              className="pagination-btn"
              onClick={() => paginate(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ← Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                className={`pagination-btn ${currentPage === index + 1 ? 'active' : ''}`}
                onClick={() => paginate(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              className="pagination-btn"
              onClick={() => paginate(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next →
            </button>
          </div>
        )}

        {isModalOpen && (
          <UserModal
            userData={userData}
            onClose={closeModal}
            onSubmit={handleSubmit}
          />
        )}

        {confirmDialog.show && (
          <ConfirmDialog
            message="Are you sure you want to delete this user? This action cannot be undone."
            onConfirm={() => handleDelete(confirmDialog.userId)}
            onCancel={() => setConfirmDialog({ show: false, userId: null })}
          />
        )}

        {toast.show && (
          <Toast message={toast.message} type={toast.type} />
        )}
      </div>
    </div>
  );
}

export default App;