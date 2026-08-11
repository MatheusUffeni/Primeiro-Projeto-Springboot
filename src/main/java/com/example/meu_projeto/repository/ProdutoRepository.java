package com.example.meu_projeto.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.meu_projeto.model.Produto;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {
    
}
