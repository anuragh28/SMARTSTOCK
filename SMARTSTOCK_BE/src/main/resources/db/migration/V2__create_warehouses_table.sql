CREATE TABLE warehouses (
     id             BIGSERIAL PRIMARY KEY,
    code           VARCHAR(20)  NOT NULL,
    name           VARCHAR(120) NOT NULL,
    city           VARCHAR(80)  NOT NULL,
    state          VARCHAR(80),
    manager_name   VARCHAR(120),
    capacity_units INTEGER      NOT NULL DEFAULT 0,
    used_units     INTEGER      NOT NULL DEFAULT 0,
    status         VARCHAR(20)  NOT NULL DEFAULT 'ACTIVE',
    created_at     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at     TIMESTAMPTZ  NOT NULL DEFAULT now(),
    CONSTRAINT uk_warehouses_code UNIQUE (code),
    CONSTRAINT ck_warehouses_capacity CHECK (capacity_units >= 0),
    CONSTRAINT ck_warehouses_used CHECK (used_units >= 0)
);

CREATE INDEX idx_warehouses_city ON warehouses (city);
CREATE INDEX idx_warehouses_status ON warehouses (status);
