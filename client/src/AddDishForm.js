import React, { useState } from 'react';

function AddDishForm({ styles }) {
  // ניהול הערכים של 5 השדות
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  // ניהול הודעות שגיאה לכל שדה בנפרד והודעת הצלחה
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const handleSave = (e) => {
    e.preventDefault();
    setSuccessMessage('');
    const newErrors = {};

    // 1. בדיקת שם המנה (חובה)
    if (!name.trim()) {
      newErrors.name = 'נא להזין שם מנה';
    }

    // 2. בדיקת קטגוריה (חובה)
    if (!category) {
      newErrors.category = 'נא לבחור קטגוריה';
    }

    // 3. בדיקת מחיר (חובה וגדול מ-0)
    const numericPrice = Number(price);
    if (!price || isNaN(numericPrice) || numericPrice <= 0) {
      newErrors.price = 'נא להזין מחיר חיובי גדול מ-0';
    }

    // אם יש שגיאות – מציגים אותן ועוצרים
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // מבנה המנה המוסכם (מוכן לעתיד כשיתחבר לשרת)
    const newDish = {
      name: name.trim(),
      category,
      price: numericPrice,
      description: description.trim(),
      image_url: imageUrl.trim(),
    };
    console.log('Dish ready:', newDish);

    // איפוס שגיאות, הצגת הודעת הצלחה וניקוי הטופס
    setErrors({});
    setSuccessMessage('המנה נשמרה');
    setName('');
    setCategory('');
    setPrice('');
    setDescription('');
    setImageUrl('');
  };

  const errorTextStyle = {
    color: 'red',
    fontSize: '13px',
    marginTop: '-8px',
    marginBottom: '4px',
    textAlign: 'right',
  };

  return (
    <div style={{ marginTop: '20px', borderTop: '1px solid #eee', paddingTop: '16px' }}>
      <h2 style={{ ...styles.title, fontSize: '20px' }}>🍽️ הוספת מנה חדשה</h2>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* שם המנה */}
        <input
          style={styles.input}
          type="text"
          placeholder="שם המנה *"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span style={errorTextStyle}>{errors.name}</span>}

        {/* קטגוריה */}
        <select
          style={styles.input}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">בחר קטגוריה *</option>
          <option value="ראשונות">ראשונות</option>
          <option value="עיקריות">עיקריות</option>
          <option value="קינוחים">קינוחים</option>
          <option value="שתייה">שתייה</option>
        </select>
        {errors.category && <span style={errorTextStyle}>{errors.category}</span>}

        {/* מחיר */}
        <input
          style={styles.input}
          type="number"
          placeholder="מחיר (₪) *"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        {errors.price && <span style={errorTextStyle}>{errors.price}</span>}

        {/* תיאור */}
        <textarea
          style={{ ...styles.input, resize: 'vertical', minHeight: '60px' }}
          placeholder="תיאור המנה"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* קישור לתמונה */}
        <input
          style={styles.input}
          type="text"
          placeholder="קישור לתמונה (URL)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <button type="submit" style={styles.button}>
          שמור
        </button>

        {successMessage && (
          <p style={{ color: 'green', textAlign: 'center', fontWeight: 'bold', marginTop: '8px' }}>
            {successMessage}
          </p>
        )}
      </form>
    </div>
  );
}

export default AddDishForm;