/* ============================================================
   VALIDAÇÃO DO FORMULÁRIO DE CONTATO
   ============================================================ */

// Espera o documento carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona o formulário pelo ID
    const formulario = document.getElementById('formulario');

    // Adiciona um evento de "submit" ao formulário
    formulario.addEventListener('submit', function(evento) {
        
        // Mantém o comportamento padrão de envio do formulário
        evento.preventDefault();

        // Manda os dados do formulário para as variáveis e remove os espaços em branco
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // 1. Validação Simples: Verifica os campos obrigatórios
        if (nome === '' || email === '' || mensagem === '') {
            alert('Por favor, preencha todos os campos antes de enviar.');
            return; // Para a execução aqui se houver erro
        }

        // 2. Validação de E-mail: Verifica se o email foi escrito corretamente
        if (!validarEmail(email)) {
            alert('Por favor, insira um e-mail válido.');
            return;
        }

        // 3. Simulação de Envio Sucesso
        // Se chegou até aqui, os dados estão corretos!
        alert('Obrigada, ' + nome + '! Sua mensagem foi enviada com sucesso. (Simulação)');
        
        // Limpa o formulário após o envio
        formulario.reset();
    });

    /**
     * Função secundária de validação
     */
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});
