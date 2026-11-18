import React from 'react'

const AdminHomePage = () => {
  return (
    <div>
        <h2>Recent Orders</h2>
        <table>
            <thead>
                <tr>
                    <th>Order ID</th>
                    <th>User</th>
                    <th>Total Price</th>
                    <th>Status</th>
                </tr>

            </thead>
            <tbody>
                {orders.length > 0 ? (
                    orders.map((order)=> (
                        <tr key={order._id}>
                            <td>{order.user.name}</td>
                            <td>{order.totalPrice}</td>
                            <td>{order.status}</td>
                        </tr>
                    )
                

                )): (
                    <tr>
                        <td>
                            No recent orders found.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
      
    </div>
  )
}

export default AdminHomePage
