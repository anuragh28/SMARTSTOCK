CREATE TABLE users (
    id            BIGSERIAL PRIMARY KEY,
    full_name     VARCHAR(120),
    email         VARCHAR(255)   NOT NULL,
    password_hash VARCHAR(100)   NOT NULL,
    company_name  VARCHAR(150)   NOT NULL,
    role          VARCHAR(30)    NOT NULL DEFAULT 'INVENTORY_MANAGER',
    status        VARCHAR(20)    NOT NULL DEFAULT 'ACTIVE',
    created_at    TIMESTAMPTZ    NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ    NOT NULL DEFAULT now(),
    last_login_at TIMESTAMPTZ,
    CONSTRAINT uk_users_email UNIQUE (email)
);

CREATE INDEX idx_users_role ON users (role);
CREATE INDEX idx_users_status ON users (status);
