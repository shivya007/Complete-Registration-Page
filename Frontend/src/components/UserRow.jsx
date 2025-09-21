import { FaEnvelope, FaBirthdayCake, FaUser } from "react-icons/fa";

function UserRow({ user, index }) {
  // Format DOB if available
  const formattedDOB = user.dob
    ? new Date(user.dob).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "N/A";

  return (
    <tr className="text-white hover:bg-[#1e2a68] transition duration-150">
      {/* index / serial number */}
      <td className="px-4 py-3">{index + 1}</td>

      {/* Name */}
      <td className="flex items-center px-4 py-3 gap-2">
        <FaUser className="text-cyan-300" />
        <span className="text-cyan-300 font-medium">{user.name}</span>
      </td>

      {/* Email */}
      <td className="px-4 py-3 flex items-center gap-2">
        <FaEnvelope className="text-teal-300" />
        <span>{user.email}</span>
      </td>

      {/* Date of Birth */}
      <td className="px-4 py-3 flex items-center gap-2">
        <FaBirthdayCake className="text-pink-300" />
        <span>{formattedDOB}</span>
      </td>
    </tr>
  );
}

export default UserRow;
