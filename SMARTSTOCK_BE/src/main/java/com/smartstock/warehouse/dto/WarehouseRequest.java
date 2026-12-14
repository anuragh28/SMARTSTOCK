package com.smartstock.warehouse.dto;

import com.smartstock.warehouse.WarehouseStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record WarehouseRequest(
        @NotBlank(message = "Code is required") @Size(max = 20, message = "Code must be at most 20 characters") String code,

        @NotBlank(message = "Name is required") @Size(max = 120, message = "Name must be at most 120 characters") String name,

        @NotBlank(message = "City is required") @Size(max = 80, message = "City must be at most 80 characters") String city,

        @Size(max = 80, message = "State must be at most 80 characters") String state,

        @Size(max = 120, message = "Manager name must be at most 120 characters") String managerName,

        @NotNull(message = "Capacity is required") @PositiveOrZero(message = "Capacity cannot be negative") Integer capacityUnits,

        @PositiveOrZero(message = "Used units cannot be negative") Integer usedUnits,

        WarehouseStatus status) {
}