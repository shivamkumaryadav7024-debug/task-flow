CREATE TABLE IF NOT EXISTS "Users"(
    "ID" serial PRIMARY KEY,
    email varchar(255) UNIQUE NOT NULL,
    full_name varchar(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS "Tasks"(
    id serial PRIMARY KEY,
    user_id int NOT NULL REFERENCES "Users"("ID") ON DELETE CASCADE,
    title varchar(255) NOT NULL,
    description text,
    status varchar(20) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'IN_PROGRESS', 'DONE')),
    created_at timestamp NOT NULL DEFAULT NOW()
);

