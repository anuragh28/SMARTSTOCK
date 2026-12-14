package com.smartstock.warehouse.dto;

import com.smartstock.warehouse.Warehouse;

import java.time.Instant;

public record WarehouseResponse(
        Long id,
        String code,
        String name,
        String city,
        String state,
        String managerName,
        Integer capacityUnits,
        Integer usedUnits,
        double utilizationPct,
        String status,
        Instant createdAt) {
    public static WarehouseResponse from(Warehouse warehouse) {
        int capacity = warehouse.getCapacityUnits() == null ? 0 : warehouse.getCapacityUnits();
        int used = warehouse.getUsedUnits() == null ? 0 : warehouse.getUsedUnits();
        double pct = capacity == 0 ? 0 : Math.round(used * 1000.0 / capacity) / 10.0;

        return new WarehouseResponse(
                warehouse.getId(),
                warehouse.getCode(),
                warehouse.getName(),
                warehouse.getCity(),
                warehouse.getState(),
                warehouse.getManagerName(),
                capacity,
                used,
                pct,
                warehouse.getStatus().name(),
                warehouse.getCreatedAt());
    }
}