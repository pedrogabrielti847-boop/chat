
package com.csgef.servidor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "*") // Permite que o seu HTML acesse o servidor
public class RegistroVisitaController {

    // Lista em memória simulando um banco de dados de acessos
    private static final List<VisitaLog> registroGlobal = new ArrayList<>();

    public static void main(String[] args) {
        SpringApplication.run(RegistroVisitaController.class, args);
        System.out.println("=== SERVIDOR C.S.G.E.F. JAVA ATIVO NA PORTA 8080 ===");
    }

    // Endpoint que o JavaScript do site vai chamar
    @PostMapping("/api/registrar")
    public VisitaResposta registrarAcesso(HttpServletRequest request) {
        String ipVisitante = request.getRemoteAddr();
        String userAgent = request.getHeader("User-Agent");
        LocalDateTime agora = LocalDateTime.now();

        VisitaLog novaVisita = new VisitaLog(ipVisitante, userAgent, agora);
        registroGlobal.add(novaVisita);

        System.out.println("[REGISTRO] Novo acesso de IP: " + ipVisitante + " | Total no servidor: " + registroGlobal.size());

        // Retorna o total de visitantes reais para o site
        return new VisitaResposta(registroGlobal.size());
    }

    // Endpoint para consultar o total de visitas a qualquer momento
    @GetMapping("/api/total")
    public VisitaResposta obterTotal() {
        return new VisitaResposta(registroGlobal.size());
    }
}

// Classes auxiliares de dados
class VisitaLog {
    String ip;
    String navegador;
    LocalDateTime horario;

    public VisitaLog(String ip, String navegador, LocalDateTime horario) {
        this.ip = ip;
        this.navegador = navegador;
        this.horario = horario;
    }
}

class VisitaResposta {
    public int totalVisitas;

    public VisitaResposta(int totalVisitas) {
        this.totalVisitas = totalVisitas;
    }
}