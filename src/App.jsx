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
  const [selectedJobId, setSelectedJobId] = useState(null);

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
    setOrders((previousOrders) => {
      return [
        ...previousOrders,
        completedOrder,
      ];
    });
    console.log("Received Order:", completedOrder);
  }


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
    setActiveJobs((previousJobs) => { // previousJobs 是 React 传进来的最新 activeJobs State
      return [
        ...previousJobs,
        newJob,
      ];
    });

    console.log(newJob);
    console.log(activeJobs)
  }

  function handleFindJob(jobId) {
    const targetJob = activeJobs.find((order) => {
      if (order.jobId === jobId) {
        return order
      };
    });

    if (targetJob === undefined) {
      console.log("Job Not Found");
      return;
    }
    return targetJob;
  }

  // 根据 jobId 找到指定维修单，并更新它的 status
  function handleUpdateJobStatus(jobId, newStatus) {
    const now = new Date();
    setActiveJobs((previewJobs) => {
      return previewJobs.map((order) => {
        if (order.jobId === jobId) {
          return {
            ...order,
            status: newStatus,
            updatedAt: now,
          }
        } else {
          return order
        };
      })
    })
  };

  function handleAddItemToJob(product) {
    const now = new Date();

    if (selectedJobId === null) {
      console.log("Please Select a Job First");
      return false;
    }

    const targetJob = handleFindJob(selectedJobId)

    if (targetJob === undefined) {
      return false;
    }

    const existProduct = targetJob.items.find(
      (item) => item.id === product.id
    );


    if (existProduct) {
      setActiveJobs(activeJobs.map((order) => {
        if (order.jobId === selectedJobId) {
          return {
            ...order,
            items: order.items.map((item) => {
              if (item.id === product.id) {
                return {
                  ...item,
                  quantity: item.quantity + 1
                }
              } else {
                return item;
              }
            }),
            updatedAt: now,
          }
        } else {
          return order;
        }
      }))
    } else {
      setActiveJobs(activeJobs.map((order) => {
        if (order.jobId === selectedJobId) {
          return {
            ...order,
            items: [
              ...order.items,
              {
                ...product,
                quantity: 1,
              }
            ],
            updatedAt: now,

          }
        } else {
          return order;
        }
      }))
    }
  }

  function selectedOrderIncreaseQuantity(id) {
    const now = new Date();
    setActiveJobs(activeJobs.map((order) => {
      if (order.jobId === selectedJobId) {
        return {
          ...order,
          items: order.items.map((item) => {
            if (item.id === id) {
              return {
                ...item,
                quantity: item.quantity + 1
              }
            } else {
              return item;
            }
          }),
          updatedAt: now,
        }
      } else {
        return order;
      }
    }))
  }

  function selectedOrderDecreaseQuantity(id) {
    const now = new Date();
    const targetJob = handleFindJob(selectedJobId)
    const targetProduct = targetJob.items.find(
      (item) => item.id === id
    );



    setActiveJobs(activeJobs.map((order) => {
      if (order.jobId === selectedJobId) {
        return {
          ...order,
          items: order.items.map((item) => {
            if (targetProduct.quantity === 1) {
              return {
                ...order,
                items: order.items.filter((product) => product.id !== id),
                updatedAt: now,
              }

              //TODO
              if (item.id === id) {
                return {
                  ...item,
                  quantity: item.quantity - 1
                }
              } else {
                return item;
              }
            }),
          updatedAt: now,
        }
      } else {
        return order;
      }
    }))
  }
}


const jobList = activeJobs.map((allJob) => {
  return (
    <div key={allJob.jobId}>
      <p>{allJob.numberPlate}</p>
      <p>{allJob.status}</p>
      <p>{allJob.createdAt.toLocaleString()}</p>
      <p>{allJob.updatedAt.toLocaleString()}</p>
      <button onClick={() => handleUpdateJobStatus(allJob.jobId, allJob.status === "Hold" ? "In Progress" : "Hold")}>{allJob.status === "Hold" ? "Resume" : "Hold"}</button>
      <button onClick={() => setSelectedJobId(allJob.jobId)}>{selectedJobId === allJob.jobId ? "Selected" : "Select"}</button>
    </div>
  )
});

const selectedJob = selectedJobId !== null
  ? handleFindJob(selectedJobId)
  : null;

const selectedItems = selectedJob?.items ?? [];

return (
  <div className="app">
    <Sidebar />

    <main>
      <h1>POS SYSTEM</h1>
      <Checkout
        items={items}
        setItems={setItems}
        onCreateOrder={handleCreateOrder}
        selectedItems={selectedItems}
        selectedOrderIncreaseQuantity={selectedOrderIncreaseQuantity}
      />  {/*props名称 = App里真正的函数*/}
      <Stock
        items={items}
        setItems={setItems}
        handleAddItemToJob={handleAddItemToJob}
        selectedItems={selectedItems}
      />
      <CreateJob handleCreateJob={handleCreateJob} /> {/*左边是传给 CreateJob 的 Prop 名称，右边是 App 定义的函数*/}
      {jobList}
    </main>
  </div>
);
}

export default App;