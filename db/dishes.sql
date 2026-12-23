CREATE TABLE dishes (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category VARCHAR(50) NOT NULL,
  price NUMERIC(6,2) NOT NULL CHECK (price > 0),
  description TEXT,
  image_url TEXT
);

INSERT INTO dishes (name, category, price, description) VALUES
('סלט ירוק', 'ראשונות', 38, 'עלים טריים ורוטב לימון'),
('מרק עדשים', 'ראשונות', 32, 'מרק ביתי חם'),
('פסטה עגבניות', 'עיקריות', 56, 'רוטב עגבניות ובזיליקום'),
('עוגת שוקולד', 'קינוחים', 34, 'חמה עם קצפת'),
('לימונדה', 'שתייה', 14, 'סחוטה טרי');