import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

function App() {
  // Inventory data received from backend
  const [inventory, setInventory] = useState([]);

  // Search box
  const [search, setSearch] = useState("");

  // Reorder success message
  const [message, setMessage] = useState("");

  // Loading state
  const [loading, setLoading] = useState(true);

  // Error state
  const [error, setError] = useState("");


  // ==========================================
  // FETCH INVENTORY FROM NODE.JS BACKEND
  // ==========================================

  useEffect(() => {
    axios
      .get("https://bright-motors.onrender.com/api/inventory")
      .then((response) => {
        setInventory(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching inventory:", error);

        setError(
          "Unable to connect to the backend. Make sure Node.js server is running."
        );

        setLoading(false);
      });
  }, []);


  // ==========================================
  // CALCULATE REORDER QUANTITY
  // Formula:
  // Reorder Qty = (ROP × 1.2) - Current Qty
  // ==========================================

  const getReorderQty = (rop, qty) => {
    if (qty >= rop) {
      return 0;
    }

    return Math.ceil((rop * 1.2) - qty);
  };


  // ==========================================
  // MOCK REORDER
  // ==========================================

  const handleReorder = (item) => {
    const reorderQty = getReorderQty(
      item.rop,
      item.qty
    );

    setMessage(
      `Reorder placed for ${item.sku}: ${reorderQty} pads`
    );

    // Remove message after 4 seconds
    setTimeout(() => {
      setMessage("");
    }, 4000);
  };


  // ==========================================
  // SEARCH
  // ==========================================

  const filteredInventory = inventory.filter((item) => {
    const searchText = search.toLowerCase();

    return (
      item.sku.toLowerCase().includes(searchText) ||
      item.description.toLowerCase().includes(searchText)
    );
  });


  // ==========================================
  // LOW STOCK ITEMS
  // ==========================================

  const lowStock = inventory.filter(
    (item) => item.qty < item.rop
  );


  // ==========================================
  // HEALTHY STOCK ITEMS
  // ==========================================

  const healthyStock = inventory.filter(
    (item) => item.qty >= item.rop
  );


  // ==========================================
  // LOADING SCREEN
  // ==========================================

  if (loading) {
    return (
      <div className="loading-screen">
        <h2>Loading Inventory...</h2>
        <p>Connecting to Bright Motors backend</p>
      </div>
    );
  }


  // ==========================================
  // MAIN UI
  // ==========================================

  return (
    <div className="app">


      {/* =====================================
          HEADER
      ====================================== */}

      <header className="header">

        <div>

          <p className="label">
            SAP PLAN-TO-FULFIL
          </p>

          <h1>
            Reorder Planning
          </h1>

          <p>
            Bright Motors • Brake Pad Inventory
          </p>

        </div>


        <div className="live">
          ● Live Inventory
        </div>

      </header>



      {/* =====================================
          ERROR MESSAGE
      ====================================== */}

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}



      {/* =====================================
          DASHBOARD CARDS
      ====================================== */}

      <section className="cards">


        {/* TOTAL */}

        <div className="card">

          <p>
            Total SKUs
          </p>

          <h2>
            {inventory.length}
          </h2>

        </div>


        {/* LOW STOCK */}

        <div className="card danger">

          <p>
            Low Stock
          </p>

          <h2>
            {lowStock.length}
          </h2>

        </div>


        {/* HEALTHY */}

        <div className="card">

          <p>
            Healthy Stock
          </p>

          <h2>
            {healthyStock.length}
          </h2>

        </div>

      </section>



      {/* =====================================
          SEARCH
      ====================================== */}

      <section className="search">

        <input
          type="text"
          placeholder="Search SKU or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </section>



      {/* =====================================
          REORDER SUCCESS MESSAGE
      ====================================== */}

      {message && (

        <div className="message">

          ✓ {message}

        </div>

      )}



      {/* =====================================
          INVENTORY TABLE
      ====================================== */}

      <section className="table-box">


        {/* TABLE TITLE */}

        <div className="table-title">

          <h2>
            Brake Pad Inventory
          </h2>

          <p>
            Items below ROP require replenishment
          </p>

        </div>



        {/* TABLE */}

        <div className="table-scroll">

          <table>

            <thead>

              <tr>

                <th>
                  SKU
                </th>

                <th>
                  Description
                </th>

                <th>
                  ROP
                </th>

                <th>
                  Current Qty
                </th>

                <th>
                  Reorder Qty
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredInventory.map((item) => {


                // Check whether stock is low

                const isLow =
                  item.qty < item.rop;


                // Calculate reorder quantity

                const reorderQty =
                  getReorderQty(
                    item.rop,
                    item.qty
                  );


                return (

                  <tr
                    key={item.sku}
                    className={
                      isLow
                        ? "low-row"
                        : ""
                    }
                  >


                    {/* SKU */}

                    <td>

                      <strong>
                        {item.sku}
                      </strong>

                    </td>


                    {/* DESCRIPTION */}

                    <td>
                      {item.description}
                    </td>


                    {/* ROP */}

                    <td>
                      {item.rop}
                    </td>


                    {/* CURRENT QUANTITY */}

                    <td>

                      <strong>
                        {item.qty}
                      </strong>

                    </td>


                    {/* REORDER QUANTITY */}

                    <td>

                      {isLow ? (

                        <strong className="reorder-number">
                          {reorderQty}
                        </strong>

                      ) : (

                        <span>
                          -
                        </span>

                      )}

                    </td>


                    {/* STATUS */}

                    <td>

                      {isLow ? (

                        <span className="low-badge">
                          LOW STOCK
                        </span>

                      ) : (

                        <span className="healthy-badge">
                          HEALTHY
                        </span>

                      )}

                    </td>


                    {/* ACTION */}

                    <td>

                      {isLow && (

                        <button
                          onClick={() =>
                            handleReorder(item)
                          }
                        >
                          Reorder
                        </button>

                      )}

                    </td>

                  </tr>

                );

              })}


              {/* NO RESULTS */}

              {filteredInventory.length === 0 && (

                <tr>

                  <td
                    colSpan="7"
                    className="no-results"
                  >
                    No inventory items found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>



      {/* =====================================
          AI RECOMMENDATIONS
      ====================================== */}

      <section className="ai">


        <h2>
          ✦ AI Reorder Recommendations
        </h2>


        <p>
          Data-grounded replenishment suggestions
        </p>



        {lowStock.length === 0 ? (

          <div className="all-good">

            ✓ All brake pads are above the
            reorder point.

          </div>

        ) : (

          lowStock.map((item) => {


            const reorderQty =
              getReorderQty(
                item.rop,
                item.qty
              );


            return (

              <div
                className="recommendation"
                key={item.sku}
              >


                <div>

                  <strong>
                    {item.sku}
                  </strong>

                  <p>
                    {item.description}
                  </p>

                </div>


                <div>

                  <span>

                    Order{" "}

                    <strong>
                      {reorderQty}
                    </strong>

                    {" "}pads to restore
                    the 20% safety buffer.

                  </span>

                </div>


                <span className="ai-badge">
                  AI TIP
                </span>


              </div>

            );

          })

        )}

      </section>



      {/* =====================================
          BUSINESS LOGIC INFORMATION
      ====================================== */}

      <section className="formula">

        <h3>
          Reorder Calculation
        </h3>

        <p>
          Reorder Qty = (ROP × 1.2) − Current Qty
        </p>

        <p>
          The 1.2 multiplier adds a 20% safety
          buffer to the reorder point.
        </p>

      </section>



      {/* =====================================
          FOOTER
      ====================================== */}

      <footer>

        <span>
          Bright Motors
        </span>

        <span>
          SAP Plan-to-Fulfil • Automated Replenishment
        </span>

      </footer>


    </div>
  );
}

export default App;