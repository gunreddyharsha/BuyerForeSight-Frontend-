import React, { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { UserContext } from "./UserContext";

const UserCard = () => {
  const { userId } = useParams();
  const { userDetails } = useContext(UserContext); 
  const navigate=useNavigate()
  if (!userDetails) return;

  const userInfo = userDetails.filter((each) => each.id === parseInt(userId));
  console.log(userInfo, userId);

  return (
    <div className="text-center">
      <button className="bg-blue-300 text-white py-1 px-3 rounded-lg my-4" onClick={()=>navigate("/")}>Home</button>
      <div className="flex justify-center min-h-full items-center">
        <div className="bg-gray-200  w-[500px] m-2 p-4 rounded-xl font-semibold shadow-md">
          <h1 className="text-center text-2xl font-semibold ">User Info</h1>
          <label className="text-lg font-semibold">name: </label>
          <span>{userInfo[0].name}</span>
          <br />
          <label className="text-lg font-semibold">phone: </label>
          <span>{userInfo[0].phone}</span>
          <br />
          <label className="text-lg font-semibold">username: </label>
          <span>{userInfo[0].username}</span>
          <br />
          <label className="text-lg font-semibold">website: </label>
          <span>{userInfo[0].website}</span>
          <br />
          <p className="text-2xl font-semibold my-2">Company Details: </p>
          <p className="text-lg font-semibold">{userInfo[0].company.name}</p>
          <p className="font-lg italic">{userInfo[0].company.catchPhrase} </p>
          <p className="">{userInfo[0].company.bs}</p>
          <p className="text-2xl font-semibold my-2">Address: </p>
          <p>
            {`${userInfo[0].address?.suite}, ${userInfo[0].address?.street}, ${userInfo[0].address?.city} - ${userInfo[0].address?.zipcode}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
