package com.smartstock.warehouse;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface WarehouseRepository extends JpaRepository<Warehouse, Long> {
    boolean existsByCodeIgnoreCase(String code);

    boolean existsByCodeIgnoreCaseAndIdNot(String code, Long id);

    @Query("""
            select w from Warehouse w
            where lower(w.name)  like lower(concat('%', :q, '%'))
               or lower(w.code)  like lower(concat('%', :q, '%'))
               or lower(w.city)  like lower(concat('%', :q, '%'))
               or lower(coalesce(w.state, '')) like lower(concat('%', :q, '%'))
            """)
    Page<Warehouse> search(@Param("q") String q, Pageable pageable);
}
