// Armazenamento de dados
let produtos = [];
let clientes = [];
let contadorProduto = 1;
let contadorCliente = 1;
let arquivoAtual = 'app';

// Explicações detalhadas de cada arquivo
const explicacoes = {
    app: `<strong>Classe Principal (Main):</strong>
<ul>
    <li><strong>Atributos estáticos:</strong> listaProdutos, listaClientes, scanner - Compartilhados por toda aplicação</li>
    <li><strong>Método main:</strong> Ponto de entrada do programa</li>
    <li><strong>Loop do-while:</strong> Mantém o menu ativo até usuário sair (opção 0)</li>
    <li><strong>Switch-case:</strong> Direciona para função correta baseado na escolha</li>
    <li><strong>Scanner:</strong> Captura entrada do usuário via teclado</li>
</ul>
<strong>Conceitos POO:</strong> Uso de ArrayList (Collection), métodos static, encapsulamento`,
    
    produto: `<strong>Classe Abstrata Base:</strong>
<ul>
    <li><strong>abstract class:</strong> Não pode ser instanciada diretamente</li>
    <li><strong>protected:</strong> Atributos acessíveis pelas classes filhas</li>
    <li><strong>Construtor:</strong> Inicializa atributos básicos de todo produto</li>
    <li><strong>imprimeFichaProduto():</strong> Método que será sobrescrito nas classes filhas</li>
    <li><strong>Getters/Setters:</strong> Controlam acesso aos atributos privados</li>
</ul>
<strong>Conceitos POO:</strong> Abstração, Encapsulamento, Atributos Protegidos`,
    
    eletronicos: `<strong>Primeira Classe Filha:</strong>
<ul>
    <li><strong>extends Produto:</strong> Herda todos atributos e métodos de Produto</li>
    <li><strong>super():</strong> Chama construtor da classe pai</li>
    <li><strong>@Override:</strong> Indica sobrescrita de método</li>
    <li><strong>super.imprimeFichaProduto():</strong> Executa método do pai primeiro</li>
    <li><strong>Atributo adicional:</strong> tipo - específico de eletrônicos</li>
</ul>
<strong>Conceitos POO:</strong> Herança, Polimorfismo, Sobrescrita de Método`,
    
    tvs: `<strong>Classe Específica - TV:</strong>
<ul>
    <li><strong>extends Eletronicos:</strong> Herança em 2 níveis (Produto → Eletronicos → Tvs)</li>
    <li><strong>Atributo tamanho:</strong> Característica específica de TVs</li>
    <li><strong>Construtor:</strong> Passa "TV" automaticamente para tipo</li>
    <li><strong>Sobrescrita dupla:</strong> Sobrescreve método já sobrescrito em Eletronicos</li>
</ul>
<strong>Conceitos POO:</strong> Herança Multinível, Especialização, Polimorfismo`,
    
    computadores: `<strong>Classe Específica - Computador:</strong>
<ul>
    <li><strong>extends Eletronicos:</strong> Mesma estrutura das outras especializações</li>
    <li><strong>Atributo memoriaRAM:</strong> Característica específica</li>
    <li><strong>Tipo "Computador":</strong> Passado automaticamente no construtor</li>
    <li><strong>Padrão consistente:</strong> Todas especializações seguem mesmo modelo</li>
</ul>
<strong>Conceitos POO:</strong> Herança, Consistência de Design, Reutilização`,
    
    radios: `<strong>Classe Específica - Rádio:</strong>
<ul>
    <li><strong>extends Eletronicos:</strong> Terceira especialização</li>
    <li><strong>Atributo potencia:</strong> Medido em Watts (W)</li>
    <li><strong>Tipo "Rádio":</strong> Identificação automática</li>
    <li><strong>Mesma estrutura:</strong> Facilita manutenção e entendimento</li>
</ul>
<strong>Conceitos POO:</strong> Herança, Padrão Template, Coesão`,
    
    cliente: `<strong>Classe Independente:</strong>
<ul>
    <li><strong>Não herda de ninguém:</strong> Entidade independente</li>
    <li><strong>Atributos private:</strong> Máximo encapsulamento</li>
    <li><strong>Construtor simples:</strong> Inicializa 3 atributos básicos</li>
    <li><strong>Método imprimeDadosCliente():</strong> Exibe informações formatadas</li>
    <li><strong>Getters/Setters completos:</strong> Acesso controlado</li>
</ul>
<strong>Conceitos POO:</strong> Encapsulamento, Coesão, Responsabilidade Única`,
    
    pedido: `<strong>Classe de Relacionamento:</strong>
<ul>
    <li><strong>Composição:</strong> Pedido "tem" Cliente e lista de Produtos</li>
    <li><strong>ArrayList&lt;Produto&gt;:</strong> Coleção polimórfica (aceita TV, PC, Rádio)</li>
    <li><strong>Data automática:</strong> new Date() registra momento da criação</li>
    <li><strong>Cálculo de total:</strong> Itera produtos somando valores</li>
    <li><strong>Status do pedido:</strong> Controla estado (Pendente, Aprovado, etc)</li>
</ul>
<strong>Conceitos POO:</strong> Composição, Agregação, Relacionamento entre Classes`,
    
    conceitos: `<strong>Documentação do Projeto:</strong>
<ul>
    <li><strong>Markdown (.md):</strong> Formato de documentação legível</li>
    <li><strong>9 conceitos implementados:</strong> Abstração, Encapsulamento, Herança, etc</li>
    <li><strong>Exemplos práticos:</strong> Mostra onde cada conceito está no código</li>
    <li><strong>Explicações didáticas:</strong> Facilita apresentação do trabalho</li>
    <li><strong>Guia de estudo:</strong> Referência para POO</li>
</ul>
<strong>Propósito:</strong> Documentar e explicar conceitos de Programação Orientada a Objetos`
};

// Código Java das classes
const codigoJava = {
    app: `import java.util.ArrayList;
import java.util.Scanner;

public class App {
    private static ArrayList<Produto> listaProdutos = new ArrayList<>();
    private static ArrayList<Cliente> listaClientes = new ArrayList<>();
    private static Scanner scanner = new Scanner(System.in);
    private static int contadorCodigo = 1;
    
    public static void main(String[] args) throws Exception {
        int opcao = 0;
        
        System.out.println("====================================");
        System.out.println("  LOJA DE ELETRODOMÉSTICOS");
        System.out.println("====================================\\n");
        
        do {
            exibirMenu();
            System.out.print("Escolha uma opção: ");
            opcao = scanner.nextInt();
            scanner.nextLine();
            
            switch (opcao) {
                case 1:
                    cadastrarProduto();
                    break;
                case 2:
                    listarProdutos();
                    break;
                case 3:
                    cadastrarCliente();
                    break;
                case 4:
                    listarClientes();
                    break;
                case 0:
                    System.out.println("\\nSistema encerrado!");
                    break;
                default:
                    System.out.println("\\nOpção inválida!\\n");
            }
            
        } while (opcao != 0);
        
        scanner.close();
    }
    
    private static void exibirMenu() {
        System.out.println("\\n--- MENU ---");
        System.out.println("1. Cadastrar Produto");
        System.out.println("2. Listar Produtos");
        System.out.println("3. Cadastrar Cliente");
        System.out.println("4. Listar Clientes");
        System.out.println("0. Sair");
    }
}`,
    produto: `public abstract class Produto {
    protected int codigo;
    protected String nome;
    protected String marca;
    protected double valor;
    
    public Produto(int codigo, String nome, String marca, double valor) {
        this.codigo = codigo;
        this.nome = nome;
        this.marca = marca;
        this.valor = valor;
    }
    
    public void imprimeFichaProduto() {
        System.out.println("=== PRODUTO ===");
        System.out.println("Código: " + codigo);
        System.out.println("Nome: " + nome);
        System.out.println("Marca: " + marca);
        System.out.println("Valor: R$ " + String.format("%.2f", valor));
    }
    
    public void alteraValorProduto(double novoValor) {
        this.valor = novoValor;
        System.out.println("Valor alterado para R$ " + novoValor);
    }
    
    public void calculaParcelamento(int numeroParcelas) {
        double valorParcela = valor / numeroParcelas;
        System.out.println(numeroParcelas + "x de R$ " + 
                         String.format("%.2f", valorParcela));
    }
    
    // Getters e Setters
    public int getCodigo() { return codigo; }
    public String getNome() { return nome; }
    public String getMarca() { return marca; }
    public double getValor() { return valor; }
    public void setValor(double valor) { this.valor = valor; }
}`,
    eletronicos: `public class Eletronicos extends Produto {
    private String tipo;
    
    public Eletronicos(int codigo, String nome, String marca, 
                       double valor, String tipo) {
        super(codigo, nome, marca, valor);
        this.tipo = tipo;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Tipo: " + tipo);
        System.out.println("===============");
    }
    
    public String getTipo() { return tipo; }
}`,
    tvs: `public class Tvs extends Eletronicos {
    private int tamanho;
    
    public Tvs(int codigo, String nome, String marca, 
               double valor, int tamanho) {
        super(codigo, nome, marca, valor, "TV");
        this.tamanho = tamanho;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Tamanho: " + tamanho + " polegadas");
        System.out.println("===============");
    }
    
    public int getTamanho() { return tamanho; }
}`,
    computadores: `public class Computadores extends Eletronicos {
    private int memoriaRAM;
    
    public Computadores(int codigo, String nome, String marca, 
                        double valor, int memoriaRAM) {
        super(codigo, nome, marca, valor, "Computador");
        this.memoriaRAM = memoriaRAM;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Memória RAM: " + memoriaRAM + "GB");
        System.out.println("===============");
    }
    
    public int getMemoriaRAM() { return memoriaRAM; }
}`,
    radios: `public class Radios extends Eletronicos {
    private int potencia;
    
    public Radios(int codigo, String nome, String marca, 
                  double valor, int potencia) {
        super(codigo, nome, marca, valor, "Rádio");
        this.potencia = potencia;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Potência: " + potencia + "W");
        System.out.println("===============");
    }
    
    public int getPotencia() { return potencia; }
}`,
    cliente: `public class Cliente {
    private int id;
    private String nome;
    private String telefone;
    
    public Cliente(int id, String nome, String telefone) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
    }
    
    public void imprimeDadosCliente() {
        System.out.println("=== CLIENTE ===");
        System.out.println("ID: " + id);
        System.out.println("Nome: " + nome);
        System.out.println("Telefone: " + telefone);
        System.out.println("===============");
    }
    
    // Getters e Setters
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    
    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }
    
    public String getTelefone() { return telefone; }
    public void setTelefone(String telefone) { this.telefone = telefone; }
}`,
    pedido: `import java.util.ArrayList;
import java.util.Date;

public class Pedido {
    private int numeroPedido;
    private Cliente cliente;
    private ArrayList<Produto> produtos;
    private Date dataPedido;
    private String statusPedido;
    private double valorTotal;
    
    public Pedido(int numeroPedido, Cliente cliente) {
        this.numeroPedido = numeroPedido;
        this.cliente = cliente;
        this.produtos = new ArrayList<>();
        this.dataPedido = new Date();
        this.statusPedido = "Pendente";
        this.valorTotal = 0.0;
    }
    
    public void adicionaProduto(Produto produto) {
        produtos.add(produto);
        calculaValorTotal();
    }
    
    private void calculaValorTotal() {
        valorTotal = 0.0;
        for (Produto produto : produtos) {
            valorTotal += produto.getValor();
        }
    }
    
    public void calculaParcelamento(int numeroParcelas) {
        double valorParcela = valorTotal / numeroParcelas;
        System.out.println("Total: R$ " + valorTotal);
        System.out.println(numeroParcelas + "x de R$ " + 
                         String.format("%.2f", valorParcela));
    }
    
    public void imprimePedido() {
        System.out.println("\\n=== PEDIDO #" + numeroPedido + " ===");
        System.out.println("Data: " + dataPedido);
        System.out.println("Status: " + statusPedido);
        cliente.imprimeDadosCliente();
        System.out.println("\\nProdutos:");
        for (Produto p : produtos) {
            p.imprimeFichaProduto();
        }
        System.out.println("\\nValor Total: R$ " + 
                         String.format("%.2f", valorTotal));
    }
    
    // Getters
    public int getNumeroPedido() { return numeroPedido; }
    public Cliente getCliente() { return cliente; }
    public double getValorTotal() { return valorTotal; }
}`,
    conceitos: `# Conceitos de POO no Projeto

## 1. Abstração
**Onde:** Classe Produto (abstract class)
**Como:** Define estrutura base sem permitir instanciação direta
**Exemplo:** Não podemos criar "new Produto()", apenas suas especializações

## 2. Encapsulamento
**Onde:** Todos os atributos private/protected
**Como:** Acesso controlado via getters/setters
**Exemplo:** Cliente.id é private, acesso por getId()

## 3. Herança
**Onde:** Produto → Eletronicos → Tvs/Computadores/Radios
**Como:** Reutilização de código com extends
**Exemplo:** Tvs herda tudo de Eletronicos que herda de Produto

## 4. Polimorfismo
**Onde:** Método imprimeFichaProduto()
**Como:** Sobrescrito em cada classe (@Override)
**Exemplo:** TV, PC e Rádio imprimem de forma diferente

## 5. Composição/Agregação
**Onde:** Pedido contém Cliente e lista de Produtos
**Como:** Usa objetos dentro de outros objetos
**Exemplo:** Pedido "tem um" Cliente e "tem muitos" Produtos

## 6. Classes e Objetos
**Onde:** Todas as classes do projeto
**Como:** Classes são moldes, objetos são instâncias
**Exemplo:** Cliente (classe) → new Cliente(1, "João", "123") (objeto)

## 7. Métodos
**Onde:** Em todas as classes
**Como:** Funções que definem comportamento
**Exemplo:** imprimeFichaProduto(), calculaParcelamento()

## 8. Construtores
**Onde:** Todas as classes possuem
**Como:** Inicializam objetos com valores
**Exemplo:** public Produto(int codigo, String nome, ...)

## 9. ArrayList (Collections)
**Onde:** App.java e Pedido.java
**Como:** Armazenam coleções dinâmicas de objetos
**Exemplo:** ArrayList<Produto> listaProdutos`
};

// Navegação entre seções
function mostrarSecao(secaoId) {
    // Remove active de todas as seções e botões
    document.querySelectorAll('.secao').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.menu-btn').forEach(b => b.classList.remove('active'));
    
    // Adiciona active na seção e botão clicados
    document.getElementById(secaoId).classList.add('active');
    event.target.classList.add('active');
}

// Mostrar campos específicos do produto
function mostrarCamposEspecificos() {
    const tipo = document.getElementById('tipoProduto').value;
    
    // Esconde todos os campos específicos
    document.querySelectorAll('.campo-especifico').forEach(campo => {
        campo.style.display = 'none';
    });
    
    // Mostra o campo específico do tipo selecionado
    if (tipo === 'tv') {
        document.getElementById('campoTV').style.display = 'block';
    } else if (tipo === 'computador') {
        document.getElementById('campoComputador').style.display = 'block';
    } else if (tipo === 'radio') {
        document.getElementById('campoRadio').style.display = 'block';
    }
}

// Cadastrar Produto
function cadastrarProduto(event) {
    event.preventDefault();
    
    const tipo = document.getElementById('tipoProduto').value;
    const nome = document.getElementById('nomeProduto').value;
    const marca = document.getElementById('marcaProduto').value;
    const valor = parseFloat(document.getElementById('valorProduto').value);
    
    let produto = {
        codigo: contadorProduto++,
        tipo: tipo,
        nome: nome,
        marca: marca,
        valor: valor
    };
    
    // Adiciona atributo específico
    if (tipo === 'tv') {
        produto.tamanho = document.getElementById('tamanhoTV').value;
    } else if (tipo === 'computador') {
        produto.ram = document.getElementById('ramComputador').value;
    } else if (tipo === 'radio') {
        produto.potencia = document.getElementById('potenciaRadio').value;
    }
    
    produtos.push(produto);
    
    // Simula saída Java no console
    if (javaPanelVisible) {
        const tipoClasse = tipo === 'tv' ? 'Tvs' : tipo === 'computador' ? 'Computadores' : 'Radios';
        adicionarConsoleOutput(`✅ new ${tipoClasse}(${produto.codigo}, "${nome}", "${marca}", ${valor.toFixed(2)})`);
        adicionarConsoleOutput(`Produto cadastrado! Código: ${produto.codigo}`);
    }
    
    mostrarNotificacao('✅ Produto cadastrado com sucesso!');
    document.getElementById('formProduto').reset();
    mostrarCamposEspecificos();
    atualizarListaProdutos();
}

// Cadastrar Cliente
function cadastrarCliente(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nomeCliente').value;
    const telefone = document.getElementById('telefoneCliente').value;
    
    const cliente = {
        id: contadorCliente++,
        nome: nome,
        telefone: telefone
    };
    
    clientes.push(cliente);
    
    // Simula saída Java no console
    if (javaPanelVisible) {
        adicionarConsoleOutput(`✅ new Cliente(${cliente.id}, "${nome}", "${telefone}")`);
        adicionarConsoleOutput(`Cliente cadastrado! ID: ${cliente.id}`);
    }
    
    mostrarNotificacao('✅ Cliente cadastrado com sucesso!');
    document.getElementById('formCliente').reset();
    atualizarListaClientes();
}

// Atualizar lista de produtos
function atualizarListaProdutos() {
    const container = document.getElementById('listaProdutosContainer');
    
    if (produtos.length === 0) {
        container.innerHTML = '<p class="vazio">Nenhum produto cadastrado ainda.</p>';
        return;
    }
    
    let html = '';
    produtos.forEach(p => {
        const tipoBadge = `tipo-${p.tipo}`;
        const tipoNome = p.tipo === 'tv' ? 'TV' : 
                        p.tipo === 'computador' ? 'Computador' : 'Rádio';
        
        let detalheEspecifico = '';
        if (p.tipo === 'tv') {
            detalheEspecifico = `<p><strong>Tamanho:</strong> ${p.tamanho} polegadas</p>`;
        } else if (p.tipo === 'computador') {
            detalheEspecifico = `<p><strong>RAM:</strong> ${p.ram}GB</p>`;
        } else if (p.tipo === 'radio') {
            detalheEspecifico = `<p><strong>Potência:</strong> ${p.potencia}W</p>`;
        }
        
        html += `
            <div class="card">
                <h3>
                    ${p.nome}
                    <span class="tipo-badge ${tipoBadge}">${tipoNome}</span>
                </h3>
                <div class="card-info">
                    <p><strong>Código:</strong> ${p.codigo}</p>
                    <p><strong>Marca:</strong> ${p.marca}</p>
                    <p><strong>Valor:</strong> R$ ${p.valor.toFixed(2)}</p>
                    ${detalheEspecifico}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Atualizar lista de clientes
function atualizarListaClientes() {
    const container = document.getElementById('listaClientesContainer');
    
    if (clientes.length === 0) {
        container.innerHTML = '<p class="vazio">Nenhum cliente cadastrado ainda.</p>';
        return;
    }
    
    let html = '';
    clientes.forEach(c => {
        html += `
            <div class="card">
                <h3>👤 ${c.nome}</h3>
                <div class="card-info">
                    <p><strong>ID:</strong> ${c.id}</p>
                    <p><strong>Telefone:</strong> ${c.telefone}</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Mostrar notificação
function mostrarNotificacao(mensagem) {
    const notif = document.getElementById('notificacao');
    notif.textContent = mensagem;
    notif.classList.add('mostrar');
    
    setTimeout(() => {
        notif.classList.remove('mostrar');
    }, 3000);
}

// Função para abrir arquivo no explorador
function abrirArquivo(nomeArquivo) {
    arquivoAtual = nomeArquivo;
    
    // Atualiza item ativo na sidebar
    document.querySelectorAll('.file-item').forEach(item => {
        item.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Atualiza breadcrumb
    const extensao = nomeArquivo === 'conceitos' ? '.md' : '.java';
    const nomeCompleto = nomeArquivo.charAt(0).toUpperCase() + nomeArquivo.slice(1) + extensao;
    document.getElementById('currentFile').textContent = nomeCompleto;
    
    // Atualiza tab
    const tabName = document.querySelector('.tab-name');
    const tabIcon = document.querySelector('.tab-icon');
    tabName.textContent = nomeCompleto;
    tabIcon.textContent = extensao === '.md' ? '📄' : '☕';
    
    // Mostra código
    const codigo = codigoJava[nomeArquivo];
    document.getElementById('codeDisplay').textContent = codigo;
    
    // Atualiza números de linha
    const linhas = codigo.split('\n').length;
    document.getElementById('lineInfo').textContent = `Linhas: ${linhas}`;
    
    let numerosLinhas = '';
    for (let i = 1; i <= linhas; i++) {
        numerosLinhas += i + '\n';
    }
    document.getElementById('lineNumbers').textContent = numerosLinhas;
    
    // Aplica syntax highlighting
    aplicarSyntaxHighlightEditor();
    
    // Mostra explicação
    document.getElementById('explanationContent').innerHTML = explicacoes[nomeArquivo];
}

// Syntax highlighting para o editor VS Code
function aplicarSyntaxHighlightEditor() {
    const codeElement = document.getElementById('codeDisplay');
    let code = codeElement.textContent;
    
    // Keywords Java
    const keywords = ['public', 'private', 'protected', 'class', 'abstract', 'extends', 
                     'void', 'return', 'int', 'String', 'double', 'boolean', 'new',
                     'this', 'super', 'static', 'final', 'if', 'else', 'for', 'while',
                     'switch', 'case', 'break', 'do', 'import', 'package', 'ArrayList'];
    
    keywords.forEach(keyword => {
        const regex = new RegExp('\\b' + keyword + '\\b', 'g');
        code = code.replace(regex, `<span class="keyword">${keyword}</span>`);
    });
    
    // Annotations
    code = code.replace(/@Override/g, '<span class="annotation">@Override</span>');
    
    // Strings
    code = code.replace(/"([^"]*)"/g, '<span class="string">"$1"</span>');
    
    // Comments
    code = code.replace(/\/\/(.*)/g, '<span class="comment">//$1</span>');
    code = code.replace(/\/\*([\s\S]*?)\*\//g, '<span class="comment">/*$1*/</span>');
    
    codeElement.innerHTML = code;
}

// Toggle explorador de arquivos
function toggleExplorador() {
    document.getElementById('sidebar').classList.toggle('hidden');
}

// Toggle painel de demonstração
function toggleDemo() {
    document.getElementById('demoPanel').classList.toggle('hidden');
}

// Toggle painel Java (função antiga mantida para compatibilidade)
function toggleJavaPanel() {
    javaPanelVisible = !javaPanelVisible;
    const javaPanel = document.getElementById('javaPanel');
    const interfacePanel = document.getElementById('interfacePanel');
    const toggleIcon = document.getElementById('toggleIcon');
    const toggleText = document.getElementById('toggleText');
    
    if (javaPanelVisible) {
        javaPanel.classList.add('show');
        interfacePanel.classList.add('shrink');
        toggleIcon.textContent = '🙈';
        toggleText.textContent = 'Ocultar Código Java';
        mostrarClasse();
    } else {
        javaPanel.classList.remove('show');
        interfacePanel.classList.remove('shrink');
        toggleIcon.textContent = '👁️';
        toggleText.textContent = 'Mostrar Código Java';
    }
}

// Mostrar classe Java selecionada
function mostrarClasse() {
    const classe = document.getElementById('classeSelect').value;
    const codeElement = document.getElementById('javaCode');
    codeElement.textContent = codigoJava[classe];
    aplicarSyntaxHighlight();
}

// Syntax highlighting básico
function aplicarSyntaxHighlight() {
    const codeElement = document.getElementById('javaCode');
    let code = codeElement.textContent;
    
    // Keywords
    const keywords = ['public', 'private', 'protected', 'class', 'abstract', 'extends', 
                     'void', 'return', 'int', 'String', 'double', 'boolean', 'new',
                     'this', 'super', 'static', 'final', 'if', 'else', 'for', 'while',
                     'switch', 'case', 'break', 'do'];
    
    keywords.forEach(keyword => {
        const regex = new RegExp('\\\\b' + keyword + '\\\\b', 'g');
        code = code.replace(regex, '<span class="keyword">' + keyword + '</span>');
    });
    
    // Annotations
    code = code.replace(/@Override/g, '<span class="annotation">@Override</span>');
    
    codeElement.innerHTML = code;
}

// Adicionar linha no console
function adicionarConsoleOutput(mensagem) {
    const consoleOutput = document.getElementById('consoleOutput');
    const linha = document.createElement('div');
    linha.className = 'console-line';
    linha.textContent = mensagem;
    consoleOutput.appendChild(linha);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sistema VS Code Style carregado!');
    // Abre o arquivo App.java por padrão
    abrirArquivo('app');
});
