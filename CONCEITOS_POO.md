# Conceitos de POO no Projeto - Cadastro de Eletrodomésticos

## 1. ✅ Abstração
**Onde está:** Classe `Produto.java` (linha 1)
```java
public abstract class Produto {
```
**O que faz:** A classe Produto é abstrata, ou seja, não pode ser instanciada diretamente. Ela representa uma ideia abstrata de "produto" que serve como modelo para produtos específicos (TV, Computador, Rádio). Isso força que todo produto tenha suas características básicas (código, nome, marca, valor).

---

## 2. ✅ Encapsulamento
**Onde está:** Em todas as classes, nos atributos privados
- **Produto.java** (linhas 7-10):
```java
protected int codigo;
protected String nome;
protected String marca;
protected double valor;
```
- **Cliente.java** (linhas 6-8):
```java
private int id;
private String nome;
private String telefone;
```

**O que faz:** Os atributos são declarados como `private` ou `protected`, impedindo acesso direto de fora da classe. O acesso é controlado por métodos getters e setters, protegendo os dados e permitindo validações.

---

## 3. ✅ Herança
**Onde está:** 
- **Eletronicos.java** (linha 4):
```java
public class Eletronicos extends Produto {
```
- **Tvs.java** (linha 4):
```java
public class Tvs extends Eletronicos {
```
- **Computadores.java** (linha 4):
```java
public class Computadores extends Eletronicos {
```
- **Radios.java** (linha 4):
```java
public class Radios extends Eletronicos {
```

**O que faz:** As classes "filhas" herdam características da classe "pai". Por exemplo, Tvs herda de Eletronicos, que herda de Produto. Assim, uma TV automaticamente tem código, nome, marca e valor (de Produto) e tipo (de Eletronicos), sem precisar reescrever esse código.

**Hierarquia:**
```
Produto (abstrata)
    └── Eletronicos
            ├── Tvs
            ├── Computadores
            └── Radios
```

---

## 4. ✅ Polimorfismo
**Onde está:** Método `imprimeFichaProduto()` sobrescrito em cada classe
- **Produto.java** (linha 18):
```java
public void imprimeFichaProduto() {
    System.out.println("=== PRODUTO ===");
    // ... código base
}
```
- **Eletronicos.java** (linha 13):
```java
@Override
public void imprimeFichaProduto() {
    super.imprimeFichaProduto();
    System.out.println("Tipo: " + tipo);
}
```
- **Tvs.java** (linha 13):
```java
@Override
public void imprimeFichaProduto() {
    super.imprimeFichaProduto();
    System.out.println("Tamanho: " + tamanho + " polegadas");
}
```

**O que faz:** Cada classe pode ter sua própria versão do mesmo método. Quando você chama `produto.imprimeFichaProduto()`, o Java executa a versão correta dependendo se é uma TV, Computador ou Rádio. Isso permite que objetos diferentes respondam de forma diferente ao mesmo comando.

---

## 5. ✅ Composição/Agregação
**Onde está:** **Pedido.java** (linha 10):
```java
private Cliente cliente;
private ArrayList<Produto> produtos;
```

**O que faz:** 
- **Agregação:** A classe Pedido "tem um" Cliente. O pedido está associado a um cliente.
- **Composição:** A classe Pedido "tem vários" Produtos em uma lista. O pedido é composto por produtos.
Isso representa relacionamentos "tem um" ou "tem vários" entre objetos.

---

## 6. ✅ Uso de Classes
**Onde está:** Em todos os arquivos `.java`
- `Produto.java`, `Eletronicos.java`, `Tvs.java`, `Computadores.java`, `Radios.java`
- `Cliente.java`, `Pedido.java`, `App.java`

**O que faz:** Classes são moldes para criar objetos. Por exemplo, a classe `Cliente` define como um cliente deve ser (tem id, nome, telefone). Quando você cria `new Cliente(1, "João", "1234")`, está criando um objeto do tipo Cliente usando esse molde.

---

## 7. ✅ Uso de Classe Abstrata
**Onde está:** **Produto.java** (linha 4):
```java
public abstract class Produto {
```

**O que faz:** Uma classe abstrata é um modelo que não pode ser usado diretamente. Você não pode fazer `new Produto()`, mas pode criar classes filhas como `new Tvs()`. Isso garante que só existam produtos específicos (TV, Computador, Rádio), nunca um "produto genérico".

**Diferença de Interface:** Classe abstrata pode ter métodos implementados (como `alteraValorProduto()`), enquanto interface só define contratos.

---

## 8. ✅ Atributo Protegido
**Onde está:** **Produto.java** (linhas 7-10):
```java
protected int codigo;
protected String nome;
protected String marca;
protected double valor;
```

**O que faz:** Atributos `protected` podem ser acessados pela própria classe e por classes filhas (Eletronicos, Tvs, etc.), mas não por classes externas. É mais restrito que `public` (qualquer um acessa) e menos restrito que `private` (só a própria classe acessa).

**Exemplo prático:** A classe Tvs pode usar `this.codigo` diretamente porque `codigo` é protected em Produto.

---

## 9. ❌ Método Protegido
**Status:** NÃO IMPLEMENTADO no projeto atual

**Como adicionar:** Pode criar um método helper em Produto, por exemplo:
```java
protected void validarValor(double valor) {
    if (valor < 0) {
        throw new IllegalArgumentException("Valor não pode ser negativo");
    }
}
```

**O que faria:** Um método protected funcionaria igual aos atributos protected - classes filhas podem usar, mas classes externas não.

---

## 10. ✅ Sobrescrita de Método (Override)
**Onde está:** Em todas as classes que herdam de Produto/Eletronicos
- **Eletronicos.java** (linha 13):
```java
@Override
public void imprimeFichaProduto() {
    super.imprimeFichaProduto();  // Chama o método da classe pai
    System.out.println("Tipo: " + tipo);  // Adiciona informação nova
}
```
- **Tvs.java**, **Computadores.java**, **Radios.java** (todos têm @Override)

**O que faz:** A anotação `@Override` indica que você está substituindo um método da classe pai por uma nova versão. O `super.imprimeFichaProduto()` chama primeiro a versão do pai, depois adiciona informações específicas da classe filha.

**Vantagem:** Cada tipo de produto imprime suas informações específicas, mas mantém as informações básicas.

---

## 11. ❌ Tratamento de Exceção
**Status:** IMPLEMENTAÇÃO BÁSICA em App.java

**Onde está:** **App.java** (linha 6):
```java
public static void main(String[] args) throws Exception {
```

**O que faz atualmente:** Apenas declara que o método pode lançar exceções, mas não trata.

**Como melhorar - Adicionar try-catch:**
```java
try {
    opcao = scanner.nextInt();
    scanner.nextLine();
} catch (Exception e) {
    System.out.println("Erro: Digite um número válido!");
    scanner.nextLine();
    opcao = -1;
}
```

**O que faria:** Tratamento de exceção captura erros (como digitar texto quando espera número) e permite que o programa continue rodando sem travar, mostrando uma mensagem amigável ao usuário.

---

## Resumo do Projeto

### ✅ Implementados (9/11):
1. ✅ Abstração
2. ✅ Encapsulamento
3. ✅ Herança
4. ✅ Polimorfismo
5. ✅ Composição/Agregação
6. ✅ Uso de Classes
7. ✅ Uso de Classe Abstrata
8. ✅ Atributo Protegido
9. ✅ Sobrescrita de Método

### ⚠️ Podem ser melhorados (2/11):
10. ❌ Método Protegido - Não implementado (mas fácil de adicionar)
11. ⚠️ Tratamento de Exceção - Básico (pode melhorar)

---

## Para a Apresentação

**Pontos fortes para explicar:**
1. **Herança em 3 níveis:** Produto → Eletronicos → (Tvs/Computadores/Radios)
2. **Polimorfismo claro:** Mesmo método (`imprimeFichaProduto`) funciona diferente para cada produto
3. **Encapsulamento completo:** Todos os atributos protegidos com getters/setters
4. **Classe abstrata:** Produto não pode ser instanciado diretamente
5. **Composição:** Pedido contém Cliente e lista de Produtos
