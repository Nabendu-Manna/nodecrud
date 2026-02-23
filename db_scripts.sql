CREATE TYPE note_category AS ENUM ('work', 'personal', 'study', 'other');

CREATE TABLE notes (
    id VARCHAR(128) PRIMARY KEY,
    title VARCHAR(128) NOT NULL,
    content TEXT,
    category note_category,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

