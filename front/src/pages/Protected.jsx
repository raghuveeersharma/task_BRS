import { useOutletContext } from "react-router";

const Protected = () => {
  const { users } = useOutletContext();
  console.log(users);
  return (
    <div>
      <div className="min-h-screen bg-gradient-to-b flex flex-col text-white justify-center items-center from-fuchsia-200 to-fuchsia-400">
        <div className="flex justify-around bg-red-700 w-[60%] text-2xl">
          <h1>Name</h1>
          <h1>Email</h1>
          <h1>Role</h1>
        </div>
        <div className="flex flex-col w-[60%]">
          {users.map((item, index) => (
            <div
              key={index}
              className="flex gap-3 justify-around items-center bg-blue-500 hover:bg-blue-600 duration-300"
            >
              <h1 className="w-12">{item?.name}</h1>
              <h1 className="w-12">{item?.email}</h1>
              <h1 className="w-12">{item?.role}</h1>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Protected;
