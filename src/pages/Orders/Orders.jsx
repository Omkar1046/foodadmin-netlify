import React, { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import { fetchAllOrders, updateOrderStatus } from "../../services/orderService";
import { toast } from "react-toastify";
import "./Orders.css";

const Orders = () => {
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await fetchAllOrders();
      setData(response);
    } catch (error) {
      toast.error("Unable to display the orders. Please try again.");
    }
  };

  const updateStatus = async (event, orderId) => {
    const success = await updateOrderStatus(orderId, event.target.value);
    if (success) {
      toast.success("Order status updated!");
      await fetchOrders();
    } else {
      toast.error("Failed to update order status.");
    }
  };

  const deleteOrderHandler = async (orderId) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        const success = await deleteOrder(orderId);
        if (success) {
          toast.success("Order deleted successfully.");
          fetchOrders(); // refresh orders list
        } else {
          toast.error("Failed to delete order.");
        }
      } catch (error) {
        toast.error("Something went wrong while deleting order.");
      }
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="orders-container container py-5">
      <h2 className="text-center mb-4">📦 Manage Orders</h2>
      <div className="row justify-content-center">
        <div className="col-12 card shadow-sm p-3">
          {data.length === 0 ? (
            <p className="text-center text-muted">No orders available.</p>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle orders-table">
                <thead>
                  <tr>
                    <th>Parcel</th>
                    <th>Details</th>
                    <th>Amount</th>
                    <th>Items</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map((order, index) => (
                    <tr key={index}>
                      <td>
                        <img
                          src={assets.parcel}
                          alt="Parcel"
                          className="parcel-img"
                        />
                      </td>
                      <td>
                        <div className="fw-bold">{order.orderedItems.map((item, i) => (i === order.orderedItems.length - 1 ? `${item.name} x ${item.quantity}` : `${item.name} x ${item.quantity}, `))}</div>
                        <small className="text-muted">{order.userAddress}</small>
                      </td>
                      <td className="fw-bold text-success">₹{order.amount.toFixed(2)}</td>
                      <td>{order.orderedItems.length}</td>
                      <td>
                        <select
                          className="form-select status-dropdown"
                          onChange={(event) => updateStatus(event, order.id)}
                          value={order.orderStatus}>
                          <option value="Food Preparing">Food Preparing</option>
                          <option value="Out for delivery">Out for delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;
