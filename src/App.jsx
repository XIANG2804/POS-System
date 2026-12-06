import "./App.css";
import Sidebar from "./components/Sidebar";
import Checkout from "./components/Checkout";
import Stock from "./components/Stock";
import { useState } from "react";

function App() {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);

  function handleCreateOrder(newOrder) {
    setOrders((previousOrders) => {
      return [
        ...previousOrders,
        newOrder,
      ];
    });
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
      </main>
    </div>
  );
}

export default App;