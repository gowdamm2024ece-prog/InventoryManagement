import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders, deleteOrder } from "../../../redux/api";
import "./AllOrders.css";

function AllOrders() {
  const dispatch = useDispatch();
  const orders = useSelector(state => state.orders);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm("Delete this order?")) {
      dispatch(deleteOrder(id));
    }
  };

  return (
    <div className="all-orders-container">
      <h2>All Orders</h2>

      <table className="orders-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>User</th>
            <th>Total (₹)</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {orders.map(order => (
            <tr key={order._id}>
              <td>{order._id.slice(-6)}</td>
              <td>{order.user?.name || "N/A"}</td>
              <td>{order.totalAmount}</td>
              <td>{order.status}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(order._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AllOrders;
