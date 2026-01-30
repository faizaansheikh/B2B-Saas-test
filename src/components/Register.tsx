import React from "react";
import { FiEdit } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

type User = {
    id: number;
    name: string;
    status: string;
    createdAt: string;
    notes:string
};

type DataTableProps = {
    data: User[];
};

const Register: React.FC<DataTableProps> = ({ data }) => {
    const navigate = useNavigate();
    const onEdit = (user: User) => {
        navigate(`/cases/${user?.id}`)
    }
   

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-sm">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-2 text-left text-gray-600">ID</th>
                        <th className="px-4 py-2 text-left text-gray-600">Name</th>
                        <th className="px-4 py-2 text-left text-gray-600">status</th>
                        <th className="px-4 py-2 text-left text-gray-600">notes</th>
                        <th className="px-4 py-2 text-left text-gray-600">createdAt</th>
                        <th className="px-4 py-2 text-center text-gray-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((user) => (
                        <tr
                            key={user.id}
                            className="hover:bg-gray-50 border-b border-gray-200"
                        >
                            <td className="px-4 py-2">{user.id}</td>
                            <td className="px-4 py-2">{user.name}</td>
                            <td className="px-4 py-2">{user.status}</td>
                            <td className="px-4 py-2">{user.notes}</td>
                            <td className="px-4 py-2">{user.createdAt}</td>
                            <td className="px-4 py-2 text-center flex justify-center gap-4">
                                <button
                                    onClick={() => onEdit(user)}
                                    className="text-blue-500 hover:text-blue-700 cursor-pointer"
                                    aria-label="Edit"
                                >
                                    <FiEdit size={18} />
                                </button>
                               
                            </td>
                        </tr>
                    ))}

                    {data.length === 0 && (
                        <tr>
                            <td
                                colSpan={5}
                                className="text-center py-4 text-gray-500 italic"
                            >
                                No data available
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Register;
