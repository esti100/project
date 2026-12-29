import React, { useEffect, useState, useCallback } from "react";

const API_BASE = "http://localhost:8000";

function MenuPage() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDishes = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_BASE}/api/dishes`);
      if (!response.ok) {
        throw new Error(`שגיאת שרת (${response.status})`);
      }
      const data = await response.json();
      setDishes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setError("לא ניתן לטעון את רשימת המנות מהשרת.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDishes();
  }, [fetchDishes]);

  return (
    <div dir="rtl" style={{ maxWidth: "900px", margin: "24px auto", padding: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
        }}
      >
        <h2>ניהול תפריט</h2>
        <button type="button" onClick={fetchDishes} disabled={loading}>
          רענן רשימה
        </button>
      </div>

      {loading && <p>טוען מנות...</p>}
      {!loading && error && <p style={{ color: "crimson" }}>{error}</p>}
      {!loading && !error && dishes.length === 0 && (
        <p>אין מנות בתפריט כרגע.</p>
      )}

      {!loading && !error && dishes.length > 0 && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "16px",
          }}
        >
          {dishes.map((dish) => (
            <div
              key={dish.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "12px",
                backgroundColor: "#fff",
              }}
            >
              {dish.image_url && (
                <img
                  src={dish.image_url}
                  alt={dish.name}
                  style={{
                    width: "100%",
                    height: "150px",
                    objectFit: "cover",
                    borderRadius: "6px",
                    marginBottom: "8px",
                  }}
                />
              )}
              <h3 style={{ margin: "4px 0" }}>{dish.name}</h3>
              <p style={{ margin: "4px 0", color: "#555" }}>
                קטגוריה: {dish.category}
              </p>
              <p style={{ margin: "4px 0", fontWeight: "bold" }}>
                מחיר: ₪{Number(dish.price).toFixed(2)}
              </p>
              {dish.description && (
                <p style={{ margin: "8px 0 0" }}>{dish.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MenuPage;