package com.example.meu_projeto.service;

import com.example.meu_projeto.model.Usuario;
import com.example.meu_projeto.repository.UsuarioRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class UsuarioServiceTest {

    private UsuarioRepository usuarioRepository;
    private UsuarioService usuarioService;

    @BeforeEach
    void setUp() {
        usuarioRepository = mock(UsuarioRepository.class);
        usuarioService = new UsuarioService(usuarioRepository);
    }

    @Test
    void senhaConfereAceitaSenhaEmTextoQuandoHashBcryptEstaSalvo() {
        String senha = "segredo";
        Usuario usuario = new Usuario("ana", new BCryptPasswordEncoder().encode(senha));

        assertTrue(usuarioService.senhaConfere(usuario, senha));
        assertFalse(usuarioService.senhaConfere(usuario, "outra-senha"));
    }

    @Test
    void loginNaoComparaHashComEquals() {
        String senha = "segredo";
        Usuario usuario = new Usuario("ana", new BCryptPasswordEncoder().encode(senha));
        when(usuarioRepository.findByUsername("ana")).thenReturn(Optional.of(usuario));

        Optional<Usuario> encontrado = usuarioService.buscarPorUsername("ana");

        assertTrue(encontrado.isPresent());
        assertFalse(encontrado.get().getPassword().equals(senha));
        assertTrue(usuarioService.senhaConfere(encontrado.get(), senha));
    }
}
