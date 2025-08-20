const varFuncoesEscolares = require('./funcoes-escolares')

test("Verificar se um aluno foi aprovado", function () {
    const aprovado = varFuncoesEscolares.alunoAprovado(8)
    expect(aprovado).toBe(true);
})

test("Verificar se um aluno foi reprovado", function () {
    const reprovado = varFuncoesEscolares.alunoAprovado(5)
    expect(reprovado).toBe(false);
})

test("Verificar se um aluno foi reprovado", function () {
    const reprovado = varFuncoesEscolares.alunoAprovado(5)
    expect(reprovado).toBe(false);
})

test("Encontrar o nome Joana", function() {
    const listaProfessores = varFuncoesEscolares.listaProfessores()
    expect(listaProfessores).toContain("Joana");
})

test("Verficar email correto", function(){
    const emailCorreto = varFuncoesEscolares.validarEmail("teste@email.com")
    expect(emailCorreto).toBe(true)
})

test("Verficar email incorreto", function(){
    const emailIncorreto = varFuncoesEscolares.validarEmail("teste.com")
    expect(emailIncorreto).toBe(false)
})

test("Verficar faltas", function(){
    const porcentagemFaltas = varFuncoesEscolares.calcularFaltas(20, 5)
    expect(porcentagemFaltas).toBe("25.00")
})
    