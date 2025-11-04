import { useFetch } from "../hooks/useFetch";

const Users = () => {
  const users = useFetch("/users");
  const userData = users?.data?.data;
  return (
    <div>
      Users list data
      {userData?.map((user) => {
        return (
          <div key={user.id}>
            <h2>{user.name}</h2>
            <span>{user.email}</span>
            <address>
              {user.address.street} {user.address.suite},{user.address.city}
            </address>
          </div>
        );
      })}
    </div>
  );
};

export default Users;
