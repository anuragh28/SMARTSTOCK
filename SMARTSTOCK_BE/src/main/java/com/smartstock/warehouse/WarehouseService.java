package com.smartstock.warehouse;

import com.smartstock.common.ApiException;
import com.smartstock.common.PageResponse;
import com.smartstock.warehouse.dto.WarehouseRequest;
import com.smartstock.warehouse.dto.WarehouseResponse;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class WarehouseService {

    private static final int MAX_PAGE_SIZE = 100;

    private final WarehouseRepository repository;

    public WarehouseService(WarehouseRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public PageResponse<WarehouseResponse> list(String q, int page, int size) {
        Pageable pageable = PageRequest.of(
                Math.max(page, 0),
                Math.min(Math.max(size, 1), MAX_PAGE_SIZE),
                Sort.by("name").ascending());

        Page<Warehouse> result = (q == null || q.isBlank())
                ? repository.findAll(pageable)
                : repository.search(q.trim(), pageable);

        return PageResponse.from(result.map(WarehouseResponse::from));
    }

    @Transactional(readOnly = true)
    public WarehouseResponse get(Long id) {
        return WarehouseResponse.from(find(id));
    }

    @Transactional
    public WarehouseResponse create(WarehouseRequest request) {
        String code = normalizedCode(request);
        if (repository.existsByCodeIgnoreCase(code)) {
            throw new ApiException(HttpStatus.CONFLICT, "Warehouse code already exists: " + code);
        }

        Warehouse warehouse = new Warehouse();
        apply(warehouse, request, code, true);
        return WarehouseResponse.from(repository.save(warehouse));
    }

    @Transactional
    public WarehouseResponse update(Long id, WarehouseRequest request) {
        Warehouse warehouse = find(id);
        String code = normalizedCode(request);
        if (repository.existsByCodeIgnoreCaseAndIdNot(code, id)) {
            throw new ApiException(HttpStatus.CONFLICT, "Warehouse code already exists: " + code);
        }

        apply(warehouse, request, code, false);
        return WarehouseResponse.from(repository.save(warehouse));
    }

    @Transactional
    public void delete(Long id) {
        Warehouse warehouse = find(id);
        try {
            repository.delete(warehouse);
            repository.flush();
        } catch (DataIntegrityViolationException ex) {
            throw new ApiException(HttpStatus.CONFLICT,
                    "Warehouse is still referenced by stock, orders or purchase orders");
        }
    }

    private Warehouse find(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Warehouse not found: " + id));
    }

    private String normalizedCode(WarehouseRequest request) {
        return request.code().trim().toUpperCase();
    }

    private void apply(Warehouse warehouse, WarehouseRequest request, String code, boolean creating) {
        warehouse.setCode(code);
        warehouse.setName(request.name().trim());
        warehouse.setCity(request.city().trim());
        warehouse.setState(trimToNull(request.state()));
        warehouse.setManagerName(trimToNull(request.managerName()));
        warehouse.setCapacityUnits(request.capacityUnits());
        warehouse.setStatus(request.status() == null ? WarehouseStatus.ACTIVE : request.status());

        // usedUnits is maintained by inventory later; only set it when the caller sends
        // it.
        if (request.usedUnits() != null) {
            warehouse.setUsedUnits(request.usedUnits());
        } else if (creating) {
            warehouse.setUsedUnits(0);
        }
    }

    private String trimToNull(String value) {
        if (value == null)
            return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}