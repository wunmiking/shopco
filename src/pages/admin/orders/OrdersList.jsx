import AdminTable from "@/components/admin/AdminTable";

export default function OrdersList() {
  const columns = [
    { name: "ORDER ID", uid: "id" },
    { name: "CUSTOMER", uid: "customer" },
    { name: "TOTAL", uid: "total" },
    { name: "STATUS", uid: "status" },
  ];

  const data = [
    { id: "#1234", customer: "James Obi", total: "₦55,000", status: "Delivered" },
    { id: "#1235", customer: "Ada Nwachukwu", total: "₦34,000", status: "Pending" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      <AdminTable columns={columns} data={data} />
    </>
  );
}
