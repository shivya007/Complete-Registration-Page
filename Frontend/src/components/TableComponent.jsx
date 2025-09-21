import { useContext } from "react";
import UserRow from "./UserRow";
import { userContext } from "../context/ContextInfo";
import { Loader } from "lucide-react";

function TableComponent() {
  const { user } = useContext(userContext);

  if (!user) {
    return (
      <div>
        <Loader className="size-6 animate-spin mx-auto" />
      </div>
    );
  }

  if (!user.allUsers) {
    return (
      <div>
        <Loader className="size-6 animate-spin mx-auto" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 to-teal-400 flex justify-center items-center p-6">
      <div className="bg-[#121946] shadow-xl rounded-xl overflow-hidden w-full max-w-5xl">
        <table className="w-full text-sm">
          <thead className="bg-[#1c245c] text-cyan-200 text-left">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
            </tr>
          </thead>

          <tbody>
            {user.allUsers.map((u, idx) => (
              <UserRow key={u._id} user={u} index={idx} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TableComponent;
