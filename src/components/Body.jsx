import { Link, Outlet, useNavigate } from "react-router-dom";

import { useContext, useState } from "react";
import UserProvider from "./UserProvider";
import { UserContext } from "./UserContext";

const Body = () => {
  const { userDetails } = useContext(UserContext);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const filteredArray =
    userDetails &&
    userDetails.filter((each) =>
      each.name.toLowerCase().includes(search.toLowerCase()),
    );
  console.log(filteredArray);

  return (
    <div>
      <div className="text-center my-3">
        <input
          value={search}
          placeholder="search"
          onChange={(e) => setSearch(e.target.value)}
          className="w-[300px] p-2 border border-gray-400 rounded-lg"
        />
      </div>
      
         {filteredArray.length === 0 && (
              <div className="text-center my-4">
                <p className="text-xl font-semibold">No data found</p>
              </div>
            )}
      
      <div className="overflow-x-auto p-4">
        <table className="min-w-full bg-white shadow-md ">
          <thead className="bg-blue-500 text-white rounded-lg">
            <tr>
              <th className="py-2 px-4">Name</th>
              <th className="py-2 px-4"> Email </th>
              <th className="py-2 px-4">Phone </th>
              <th className="py-2 px-4">Company</th>
            </tr>
          </thead>
          <tbody>
            {userDetails &&
              filteredArray.map((each) => (
                <tr
                  key={each.id}
                  className="text-center border-b border-gray-100 group "
                  onClick={() => navigate(`user/${each.id}`)}
                >
                  <td className="py-3 px-4 group-hover:bg-gray-200">
                    {each.name}
                  </td>
                  <td className="py-3 px-4 group-hover:bg-gray-200">
                    {each.email}
                  </td>
                  <td className="py-3 px-4 group-hover:bg-gray-200">
                    {each.phone}
                  </td>
                  <td className="py-3 px-4 group-hover:bg-gray-200">
                    {each.company.name}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Body;
