import "./App.css";
import Sidebar from "./components/Sidebar";
import Checkout from "./components/Checkout";
import Stock from "./components/Stock";
import CreateJob from "./components/CreateJob";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeJobs, setActiveJobs] = useState([]);

  function handleCreateOrder(newOrder) {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayDate = `${year}-${month}-${day}`;
    const todayOrders = orders.filter((order) => order.date === todayDate);
    const nextInvoiceNumber = String(todayOrders.length + 1).padStart(3, "0");
    const invoiceNumber = `INV-${year}${month}${day}-${nextInvoiceNumber}`

    const completedOrder = {
      ...newOrder,
      invoiceNumber: invoiceNumber
    };
    setOrders((previousOrders) => {  // previousJobs 是 React 传进来的最新 activeJobs State
      return [
        ...previousOrders,
        completedOrder,
      ];
    });

    console.log("Received Order:", completedOrder);
  }






  //TODO
  function handleCreateJob(numberPlate) { //接收numberPlate资料
    const now = new Date();
    const newJob = {
      jobId: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
      numberPlate: numberPlate,
      items: [],
      status: "In Progress",
    };
    setActiveJobs((previousJobs) => {
      return [
        ...previousJobs,
        newJob,
      ];
    });
    console.log(newJob);
    console.log(activeJobs)
  }








  return (
    <div className="app">
      <Sidebar />

      <main>
        <h1>POS SYSTEM</h1>
        <Checkout
          items={items}
          setItems={setItems}
          onCreateOrder={handleCreateOrder}
        />  {/*props名称 = App里真正的函数*/}
        <Stock
          items={items}
          setItems={setItems}
        />
        <CreateJob handleCreateJob={handleCreateJob} /> {/* 左边是传给 CreateJob 的 Prop 名称，右边是 App 定义的函数 */}
      </main>
    </div>
  );
}

export default App;