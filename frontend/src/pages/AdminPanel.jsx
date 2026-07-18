import {
    useEffect,
    useState
} from "react";

import {
    useContext
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    AuthContext
} from "../context/AuthContext";

import api from "../api/axios";

const AdminPanel = () => {

    const navigate = useNavigate();

    const {
        logout
    } = useContext(AuthContext);

    const [users, setUsers] =
        useState([]);

    const [page, setPage] =
        useState(1);

    const [search, setSearch] =
        useState("");

    const [total, setTotal] =
        useState(0);

    const limit = 5;

    useEffect(() => {
        loadUsers();
    }, [page, search]);

    const loadUsers =
        async () => {
            try {

                const res =
                    await api.get(
                        `/users?page=${page}&limit=${limit}&search=${search}`
                    );

                setUsers(
                    res.data.users
                );

                setTotal(
                    res.data.total
                );

            } catch (err) {
                console.log(err);
            }
        };

    const updateRole =
        async (
            id,
            role
        ) => {
            try {

                await api.put(
                    `/users/${id}/role`,
                    { role }
                );

                loadUsers();

            } catch (err) {
                console.log(err);
            }
        };

    const deleteUser =
        async (id) => {

            const confirmDelete =
                window.confirm(
                    "Delete this user?"
                );

            if (!confirmDelete)
                return;

            try {

                await api.delete(
                    `/users/${id}`
                );

                loadUsers();

            } catch (err) {
                console.log(err);
            }
        };


    const handleLogout = async () => {

        try {

            await api.post(
                "/auth/logout"
            );

        } catch (error) {

            console.log(error);

        }


        logout();

        navigate("/login");

    };

    const totalPages =
        Math.ceil(
            total / limit
        );

    return (
        <div>

            <h1>
                Admin Panel
            </h1>

            <hr />

            <input
                placeholder="Search user..."
                value={search}
                onChange={(e) =>
                    setSearch(
                        e.target.value
                    )
                }
            />

            <br />
            <br />

            <table
                border="1"
                cellPadding="10"
            >
                <thead>
                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Role</th>

                        <th>
                            Actions
                        </th>

                    </tr>
                </thead>

                <tbody>

                    {users.map(
                        (user) => (

                            <tr
                                key={user.id}
                            >

                                <td>
                                    {user.id}
                                </td>

                                <td>
                                    {user.name}
                                </td>

                                <td>
                                    {user.email}
                                </td>

                                <td>
                                    {user.role}
                                </td>

                                <td>

                                    <button
                                        onClick={() =>
                                            updateRole(
                                                user.id,
                                                user.role ===
                                                    "admin"
                                                    ? "user"
                                                    : "admin"
                                            )
                                        }
                                    >
                                        Change Role
                                    </button>

                                    {" "}

                                    <button
                                        onClick={() =>
                                            deleteUser(
                                                user.id
                                            )
                                        }
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        )
                    )}

                </tbody>

            </table>

            <br />

            <button
                disabled={
                    page === 1
                }
                onClick={() =>
                    setPage(
                        page - 1
                    )
                }
            >
                Prev
            </button>

            {" "}

            <span>
                Page {page}
            </span>

            {" "}

            <button
                disabled={
                    page ===
                    totalPages
                }
                onClick={() =>
                    setPage(
                        page + 1
                    )
                }
            >
                Next
            </button>

            <br />
            <br />

            <div>
                <button
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>

        </div>
    );
};

export default AdminPanel;