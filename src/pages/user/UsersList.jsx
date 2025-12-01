import AdminTable from "@/components/admin/AdminTable";

export default function UsersList() {
  const columns = [
    { name: "NAME", uid: "name" },
    { name: "EMAIL", uid: "email" },
    { name: "ROLE", uid: "role" },
  ];

  const data = [
    { id: 1, name: "Admin", email: "admin@shopco.com", role: "admin" },
    { id: 2, name: "John Doe", email: "john@gmail.com", role: "customer" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Users</h1>
      <AdminTable columns={columns} data={data} />
    </>
  );
}
