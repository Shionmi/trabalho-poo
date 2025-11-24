// ==================== SCROLL TO TOP ON LOAD ====================
window.addEventListener('load', () => {
    // Força o scroll para o topo quando a página carregar
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
});

// ==================== PROGRESS BAR ====================
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    document.getElementById('progressBar').style.width = scrolled + '%';
    
    // Hide scroll indicator after scrolling
    const indicator = document.getElementById('scrollIndicator');
    if (window.scrollY > 100) {
        indicator.classList.add('hidden');
    } else {
        indicator.classList.remove('hidden');
    }
});

// ==================== SCROLL ANIMATIONS ====================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// ==================== TERMINAL SIMULATOR ====================
const terminalBody = document.getElementById('terminalBody');
const terminalInput = document.getElementById('terminalInput');

let appRunning = false;
let menuState = 'menu';
let tempData = {};
let produtos = [];
let clientes = [];

// Simulação de arquivos Java
const arquivosJava = [
    'App.java',
    'Produto.java',
    'Eletronicos.java',
    'Tvs.java',
    'Computadores.java',
    'Radios.java',
    'Cliente.java',
    'Pedido.java'
];

function addTerminalLine(content, type = 'normal') {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    
    if (type === 'input') {
        line.innerHTML = `<span style="color: #4fc3f7;">PS C:\\...\\src></span> <span style="color: #fff; font-weight: bold;">${content}</span>`;
    } else if (type === 'success') {
        line.innerHTML = `<span style="color: #66bb6a;">${content}</span>`;
    } else if (type === 'error') {
        line.innerHTML = `<span style="color: #ef5350;">${content}</span>`;
    } else if (type === 'warning') {
        line.innerHTML = `<span style="color: #ffa726;">${content}</span>`;
    } else {
        line.innerHTML = content;
    }
    
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
}

function limparTerminal() {
    terminalBody.innerHTML = `<div class="terminal-line welcome">
╔══════════════════════════════════════════════════════════════╗
║  🏪 SISTEMA DE CADASTRO DE ELETRODOMÉSTICOS                  ║
║  📚 Execute comandos Java para interagir com o sistema       ║
╚══════════════════════════════════════════════════════════════╝

<span style="color: #66bb6a;">✓ Terminal pronto!</span> Digite <span style="color: #ffa726;">help</span> para ver os comandos disponíveis.

    </div>`;
    appRunning = false;
    menuState = 'menu';
}

function executeCommand(command) {
    const cmd = command.trim().toLowerCase();
    
    addTerminalLine(command, 'input');
    
    // Se o app está rodando, processa input do menu
    if (appRunning) {
        processAppInput(command.trim());
        return;
    }
    
    // Comandos do terminal
    if (cmd === 'help') {
        addTerminalLine(`
<span style="color: #4fc3f7;">╔════════════════════════════════════════════════╗
║          COMANDOS DISPONÍVEIS                  ║
╚════════════════════════════════════════════════╝</span>

  <span style="color: #ffa726;">javac *.java</span>   - Compilar todos os arquivos .java
  <span style="color: #ffa726;">java App</span>       - Executar o sistema principal
  <span style="color: #ffa726;">dir / ls</span>       - Listar arquivos do diretório
  <span style="color: #ffa726;">help</span>           - Mostrar esta mensagem
  <span style="color: #ffa726;">clear</span>          - Limpar o terminal
  <span style="color: #ffa726;">exit</span>           - Sair do programa (se executando)
`);
    }
    else if (cmd === 'javac *.java' || cmd === 'javac') {
        addTerminalLine('Compilando arquivos Java...', 'warning');
        setTimeout(() => {
            arquivosJava.forEach(file => {
                addTerminalLine(`  ✓ ${file}`, 'success');
            });
            addTerminalLine('', 'normal');
            addTerminalLine('Compilação concluída com sucesso!', 'success');
            addTerminalLine(`${arquivosJava.length} arquivo(s) compilado(s).`, 'normal');
        }, 500);
    }
    else if (cmd === 'java app' || cmd === 'java') {
        setTimeout(() => {
            startApp();
        }, 300);
    }
    else if (cmd === 'dir' || cmd === 'ls') {
        addTerminalLine('', 'normal');
        addTerminalLine('  Diretório: C:\\...\\Eletrodomesticos\\src', 'normal');
        addTerminalLine('', 'normal');
        arquivosJava.forEach(file => {
            addTerminalLine(`  📄 ${file}`, 'normal');
        });
        addTerminalLine('', 'normal');
        addTerminalLine(`  ${arquivosJava.length} arquivo(s)`, 'normal');
    }
    else if (cmd === 'clear' || cmd === 'cls') {
        limparTerminal();
    }
    else if (cmd === 'exit') {
        addTerminalLine('Use Ctrl+C para sair ou feche o terminal.', 'warning');
    }
    else if (cmd === '') {
        // Linha vazia, não faz nada
    }
    else {
        addTerminalLine(`'${command}' não é reconhecido como comando. Digite 'help' para ver comandos disponíveis.`, 'error');
    }
}

function startApp() {
    appRunning = true;
    menuState = 'menu';
    
    addTerminalLine(`
<span style="color: #4fc3f7;">====================================
  LOJA DE ELETRODOMÉSTICOS
====================================</span>

`);
    
    showMenu();
}

function showMenu() {
    menuState = 'menu';
    addTerminalLine(`
<span style="color: #ffa726;">===== MENU =====</span>
1 - Cadastrar Produto
2 - Listar Produtos
3 - Cadastrar Cliente
4 - Listar Clientes
5 - Alterar Valor de Produto
0 - Sair
<span style="color: #ffa726;">================</span>
<span style="color: #66bb6a;">Escolha uma opção:</span> `, 'normal');
}

function processAppInput(input) {
    const value = input.trim();
    
    if (menuState === 'menu') {
        if (value === '1') {
            menuState = 'cadastrar_produto_tipo';
            addTerminalLine('', 'normal');
            addTerminalLine('=== CADASTRAR PRODUTO ===', 'warning');
            addTerminalLine('Escolha o tipo:', 'normal');
            addTerminalLine('1 - TV', 'normal');
            addTerminalLine('2 - Computador', 'normal');
            addTerminalLine('3 - Rádio', 'normal');
            addTerminalLine('Tipo: ', 'normal');
        }
        else if (value === '2') {
            listarProdutos();
            showMenu();
        }
        else if (value === '3') {
            menuState = 'cadastrar_cliente_nome';
            addTerminalLine('', 'normal');
            addTerminalLine('=== CADASTRAR CLIENTE ===', 'warning');
            addTerminalLine('Nome: ', 'normal');
            tempData = {};
        }
        else if (value === '4') {
            listarClientes();
            showMenu();
        }
        else if (value === '5') {
            menuState = 'alterar_valor_codigo';
            addTerminalLine('', 'normal');
            addTerminalLine('=== ALTERAR VALOR DO PRODUTO ===', 'warning');
            addTerminalLine('Código do produto: ', 'normal');
        }
        else if (value === '0') {
            addTerminalLine('', 'normal');
            addTerminalLine('Sistema encerrado!', 'success');
            addTerminalLine('', 'normal');
            appRunning = false;
        }
        else {
            addTerminalLine('Opção inválida!', 'error');
            showMenu();
        }
    }
    else if (menuState === 'cadastrar_produto_tipo') {
        if (value === '1') {
            tempData.tipo = 'TV';
            menuState = 'produto_codigo';
            addTerminalLine('Código: ', 'normal');
        }
        else if (value === '2') {
            tempData.tipo = 'Computador';
            menuState = 'produto_codigo';
            addTerminalLine('Código: ', 'normal');
        }
        else if (value === '3') {
            tempData.tipo = 'Rádio';
            menuState = 'produto_codigo';
            addTerminalLine('Código: ', 'normal');
        }
        else {
            addTerminalLine('Tipo inválido!', 'error');
            showMenu();
        }
    }
    else if (menuState === 'produto_codigo') {
        tempData.codigo = value;
        menuState = 'produto_nome';
        addTerminalLine('Nome: ', 'normal');
    }
    else if (menuState === 'produto_nome') {
        tempData.nome = value;
        menuState = 'produto_marca';
        addTerminalLine('Marca: ', 'normal');
    }
    else if (menuState === 'produto_marca') {
        tempData.marca = value;
        menuState = 'produto_valor';
        addTerminalLine('Valor (R$): ', 'normal');
    }
    else if (menuState === 'produto_valor') {
        tempData.valor = parseFloat(value);
        
        if (tempData.tipo === 'TV') {
            menuState = 'produto_especifico';
            addTerminalLine('Tamanho (polegadas): ', 'normal');
        }
        else if (tempData.tipo === 'Computador') {
            menuState = 'produto_especifico';
            addTerminalLine('Memória RAM (GB): ', 'normal');
        }
        else if (tempData.tipo === 'Rádio') {
            menuState = 'produto_especifico';
            addTerminalLine('Potência (W): ', 'normal');
        }
    }
    else if (menuState === 'produto_especifico') {
        if (tempData.tipo === 'TV') {
            tempData.especifico = value + '"';
        }
        else if (tempData.tipo === 'Computador') {
            tempData.especifico = value + ' GB';
        }
        else if (tempData.tipo === 'Rádio') {
            tempData.especifico = value + ' W';
        }
        
        produtos.push({...tempData});
        addTerminalLine('', 'normal');
        addTerminalLine('✓ Produto cadastrado com sucesso!', 'success');
        addTerminalLine('', 'normal');
        tempData = {};
        showMenu();
    }
    else if (menuState === 'cadastrar_cliente_nome') {
        tempData.nome = value;
        menuState = 'cadastrar_cliente_telefone';
        addTerminalLine('Telefone: ', 'normal');
    }
    else if (menuState === 'cadastrar_cliente_telefone') {
        tempData.telefone = value;
        clientes.push({...tempData});
        addTerminalLine('', 'normal');
        addTerminalLine('✓ Cliente cadastrado com sucesso!', 'success');
        addTerminalLine('', 'normal');
        tempData = {};
        showMenu();
    }
    else if (menuState === 'alterar_valor_codigo') {
        const codigo = value;
        const produto = produtos.find(p => p.codigo === codigo);
        
        if (!produto) {
            addTerminalLine('Produto não encontrado!', 'error');
            addTerminalLine('', 'normal');
            showMenu();
        } else {
            tempData.produto = produto;
            menuState = 'alterar_valor_novo';
            addTerminalLine('Novo valor: R$ ', 'normal');
        }
    }
    else if (menuState === 'alterar_valor_novo') {
        const novoValor = parseFloat(value);
        
        if (novoValor <= 0) {
            addTerminalLine('Erro ao alterar valor: Erro: O valor deve ser positivo!', 'error');
            addTerminalLine('', 'normal');
            showMenu();
        } else {
            tempData.produto.valor = novoValor;
            addTerminalLine(`Valor alterado para R$ ${novoValor.toFixed(2)}`, 'success');
            addTerminalLine('Valor alterado com sucesso!', 'success');
            addTerminalLine('', 'normal');
            tempData = {};
            showMenu();
        }
    }
    else if (menuState === 'cadastrar_cliente_telefone_OLD') {
        tempData.telefone = value;
        tempData.id = clientes.length + 1;
        clientes.push({...tempData});
        addTerminalLine('', 'normal');
        addTerminalLine(`✓ Cliente cadastrado com sucesso! ID: ${tempData.id}`, 'success');
        addTerminalLine('', 'normal');
        tempData = {};
        showMenu();
    }
}

function listarProdutos() {
    addTerminalLine('', 'normal');
    addTerminalLine('=== PRODUTOS CADASTRADOS ===', 'warning');
    
    if (produtos.length === 0) {
        addTerminalLine('Nenhum produto cadastrado.', 'normal');
    } else {
        produtos.forEach((p, i) => {
            addTerminalLine('=== PRODUTO ===', 'normal');
            addTerminalLine(`Código: ${p.codigo}`, 'normal');
            addTerminalLine(`Nome: ${p.nome}`, 'normal');
            addTerminalLine(`Marca: ${p.marca}`, 'normal');
            addTerminalLine(`Valor: R$ ${p.valor.toFixed(2)}`, 'normal');
            addTerminalLine(`Tipo: ${p.tipo}`, 'normal');
            if (p.tipo === 'TV') {
                addTerminalLine(`Tamanho: ${p.especifico.replace('"', '')} polegadas`, 'normal');
            } else if (p.tipo === 'Computador') {
                addTerminalLine(`Memória RAM: ${p.especifico}`, 'normal');
            } else if (p.tipo === 'Rádio') {
                addTerminalLine(`Potência: ${p.especifico}`, 'normal');
            }
            addTerminalLine('===============', 'normal');
            addTerminalLine('', 'normal');
        });
    }
}

function listarClientes() {
    addTerminalLine('', 'normal');
    addTerminalLine('=== CLIENTES CADASTRADOS ===', 'warning');
    
    if (clientes.length === 0) {
        addTerminalLine('Nenhum cliente cadastrado.', 'normal');
    } else {
        clientes.forEach((c, i) => {
            addTerminalLine('=== CLIENTE ===', 'normal');
            addTerminalLine(`ID: ${i + 1}`, 'normal');
            addTerminalLine(`Nome: ${c.nome}`, 'normal');
            addTerminalLine(`Telefone: ${c.telefone}`, 'normal');
            addTerminalLine('===============', 'normal');
        });
    }
}

// Event listener para o input do terminal
terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const command = terminalInput.value;
        if (command.trim()) {
            executeCommand(command);
            terminalInput.value = '';
        }
    }
});

// Auto-focus no input quando clicar no terminal
document.getElementById('terminal').addEventListener('click', () => {
    terminalInput.focus();
});

// Inicialização
console.log('✓ Sistema de apresentação carregado!');
console.log('✓ Terminal interativo pronto');
console.log('✓ Scroll com animações ativado');
console.log('');
console.log('💡 Role a página para ver todo o conteúdo');
console.log('💡 Interaja com o terminal para testar o sistema Java');

// ==================== FILE VIEWER MODAL ====================
const fileData = {
    'App': {
        title: '📄 App.java',
        description: 'Classe principal do sistema com menu interativo',
        code: `import java.util.Scanner;

/**
 * Sistema de Cadastro de Eletrodomésticos
 * Projeto de POO - Faculdade
 */
public class App {
    // Arrays nativos do Java - tamanho fixo
    private static Produto[] listaProdutos = new Produto[100];  // Máximo 100 produtos
    private static Cliente[] listaClientes = new Cliente[50];   // Máximo 50 clientes
    private static int totalProdutos = 0;  // Contador de produtos cadastrados
    private static int totalClientes = 0;  // Contador de clientes cadastrados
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
                case 5:
                    alterarValorProduto();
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
        System.out.println("\\n===== MENU =====");
        System.out.println("1 - Cadastrar Produto");
        System.out.println("2 - Listar Produtos");
        System.out.println("3 - Cadastrar Cliente");
        System.out.println("4 - Listar Clientes");
        System.out.println("5 - Alterar Valor de Produto");
        System.out.println("0 - Sair");
        System.out.println("================");
    }
    
    private static void cadastrarProduto() {
        System.out.println("\\n=== CADASTRAR PRODUTO ===");
        System.out.println("1 - TV");
        System.out.println("2 - Computador");
        System.out.println("3 - Rádio");
        System.out.print("Tipo: ");
        int tipo = scanner.nextInt();
        scanner.nextLine();
        
        System.out.print("Nome: ");
        String nome = scanner.nextLine();
        
        System.out.print("Marca: ");
        String marca = scanner.nextLine();
        
        System.out.print("Valor: R$ ");
        double valor = scanner.nextDouble();
        scanner.nextLine();
        
        Produto produto = null;
        
        if (tipo == 1) {
            System.out.print("Tamanho (polegadas): ");
            int tamanho = scanner.nextInt();
            scanner.nextLine();
            
            produto = new Tvs(contadorCodigo++, nome, marca, valor, tamanho);
                             
        } else if (tipo == 2) {
            System.out.print("RAM (GB): ");
            int ram = scanner.nextInt();
            scanner.nextLine();
            
            produto = new Computadores(contadorCodigo++, nome, marca, valor, ram);
                                      
        } else if (tipo == 3) {
            System.out.print("Potência (W): ");
            int potencia = scanner.nextInt();
            scanner.nextLine();
            
            produto = new Radios(contadorCodigo++, nome, marca, valor, potencia);
        }
        
        if (produto != null) {
            if (totalProdutos < 100) {
                listaProdutos[totalProdutos] = produto;
                totalProdutos++;
                System.out.println("\\nProduto cadastrado! Código: " + produto.getCodigo());
            } else {
                System.out.println("\\nLimite de produtos atingido! (Máximo: 100)");
            }
        }
    }
    
    private static void listarProdutos() {
        System.out.println("\\n=== PRODUTOS CADASTRADOS ===");
        if (totalProdutos == 0) {
            System.out.println("Nenhum produto cadastrado.");
        } else {
            for (int i = 0; i < totalProdutos; i++) {
                listaProdutos[i].imprimeFichaProduto();
                System.out.println();
            }
        }
    }
    
    private static void alterarValorProduto() {
        System.out.println("\\n=== ALTERAR VALOR DO PRODUTO ===");
        System.out.print("Código do produto: ");
        int codigo = scanner.nextInt();
        scanner.nextLine();
        
        Produto produtoEncontrado = null;
        for (int i = 0; i < totalProdutos; i++) {
            if (listaProdutos[i].getCodigo() == codigo) {
                produtoEncontrado = listaProdutos[i];
                break;
            }
        }
        
        if (produtoEncontrado == null) {
            System.out.println("Produto não encontrado!");
            return;
        }
        
        System.out.print("Novo valor: R$ ");
        double novoValor = scanner.nextDouble();
        scanner.nextLine();
        
        try {
            produtoEncontrado.alteraValorProduto(novoValor);
            System.out.println("Valor alterado com sucesso!");
        } catch (Exception e) {
            System.out.println("Erro ao alterar valor: " + e.getMessage());
        }
    }
    
    private static void cadastrarCliente() {
        System.out.println("\\n=== CADASTRAR CLIENTE ===");
        
        if (totalClientes >= 50) {
            System.out.println("Limite de clientes atingido! (Máximo: 50)");
            return;
        }
        
        System.out.print("Nome: ");
        String nome = scanner.nextLine();
        
        System.out.print("Telefone: ");
        String telefone = scanner.nextLine();
        
        Cliente cliente = new Cliente(totalClientes + 1, nome, telefone);
        listaClientes[totalClientes] = cliente;
        totalClientes++;
        
        System.out.println("\\nCliente cadastrado! ID: " + cliente.getId());
    }
    
    private static void listarClientes() {
        System.out.println("\\n=== CLIENTES CADASTRADOS ===");
        if (totalClientes == 0) {
            System.out.println("Nenhum cliente cadastrado.");
        } else {
            for (int i = 0; i < totalClientes; i++) {
                listaClientes[i].imprimeDadosCliente();
            }
        }
    }
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '🎯 Responsabilidade',
                    content: 'O App.java é o coração do sistema! Ele gerencia toda a interface com o usuário através de um menu em loop, coordenando operações de cadastro, listagem e alteração de produtos e clientes.'
                },
                {
                    subtitle: '💾 Estruturas de Dados',
                    content: `<ul>
                        <li><code>Produto[] listaProdutos</code> - Array de 100 posições para produtos</li>
                        <li><code>Cliente[] listaClientes</code> - Array de 50 posições para clientes</li>
                        <li><code>totalProdutos/totalClientes</code> - Contadores para rastrear quantidade</li>
                        <li>Usa arrays NATIVOS do Java (não ArrayList) conforme requisito acadêmico</li>
                    </ul>`
                },
                {
                    subtitle: '⚡ Palavra-chave static',
                    content: 'Todos os atributos e métodos são <code>static</code> porque são acessados pelo método <code>main()</code>, que também é static. Isso permite acesso direto sem criar instância de App.'
                },
                {
                    subtitle: '🔄 Fluxo de Execução',
                    content: `<ol>
                        <li>Inicializa scanner e arrays</li>
                        <li>Exibe menu em loop (do-while)</li>
                        <li>Processa escolha do usuário via switch</li>
                        <li>Executa operação correspondente</li>
                        <li>Repete até usuário escolher sair (0)</li>
                    </ol>`
                }
            ]
        }
    },
    'Produto': {
        title: '📄 Produto.java',
        description: 'Classe abstrata base - fundação da hierarquia de produtos',
        code: `/**
 * Classe abstrata base para todos os produtos da loja
 */
public abstract class Produto {
    protected int codigo;
    protected String nome;
    protected String marca;
    protected double valor;
    
    /**
     * Construtor da classe Produto
     */
    public Produto(int codigo, String nome, String marca, double valor) {
        this.codigo = codigo;
        this.nome = nome;
        this.marca = marca;
        this.valor = valor;
    }
    
    /**
     * Imprime a ficha completa do produto
     */
    public void imprimeFichaProduto() {
        System.out.println("=== PRODUTO ===");
        System.out.println("Código: " + codigo);
        System.out.println("Nome: " + nome);
        System.out.println("Marca: " + marca);
        System.out.println("Valor: R$ " + String.format("%.2f", valor));
    }
    
    /**
     * Altera o valor do produto com validação
     * @throws Exception se o valor for negativo ou zero
     */
    public void alteraValorProduto(double novoValor) throws Exception {
        if (novoValor <= 0) {
            throw new Exception("Erro: O valor deve ser positivo!");
        }
        this.valor = novoValor;
        System.out.println("Valor alterado para R$ " + String.format("%.2f", novoValor));
    }
    
    /**
     * Método protegido para calcular desconto
     * Pode ser usado pelas classes filhas
     */
    protected double calculaDesconto(double percentual) {
        return valor * (percentual / 100.0);
    }
    
    /**
     * Calcula o parcelamento do produto
     */
    public void calculaParcelamento(int numeroParcelas) {
        double valorParcela = valor / numeroParcelas;
        System.out.println(numeroParcelas + "x de R$ " + String.format("%.2f", valorParcela));
    }
    
    // Getters e Setters
    public int getCodigo() {
        return codigo;
    }
    
    public void setCodigo(int codigo) {
        this.codigo = codigo;
    }
    
    public String getNome() {
        return nome;
    }
    
    public void setNome(String nome) {
        this.nome = nome;
    }
    
    public String getMarca() {
        return marca;
    }
    
    public void setMarca(String marca) {
        this.marca = marca;
    }
    
    public double getValor() {
        return valor;
    }
    
    public void setValor(double valor) {
        this.valor = valor;
    }
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '🎯 Por que Abstrata?',
                    content: 'Produto é abstrata porque representa um conceito genérico. Não faz sentido ter um "produto" sem especificação - sempre será uma TV, Computador ou Rádio. É como um molde que define o que TODO produto deve ter.'
                },
                {
                    subtitle: '🔒 Atributos Protected',
                    content: `<div class="highlight-box">
                        <code>protected</code> permite que subclasses (Eletronicos, Tvs, etc.) acessem diretamente os atributos, mas outras classes (Cliente, App) NÃO podem. É um meio-termo entre private e public!
                    </div>`
                },
                {
                    subtitle: '⚠️ Tratamento de Exceção',
                    content: 'O método <code>alteraValorProduto()</code> valida se o valor é positivo. Se não for, lança uma Exception que deve ser capturada com try-catch no App.java. Isso evita dados inválidos!'
                },
                {
                    subtitle: '🛡️ Método Protegido',
                    content: '<code>calculaDesconto()</code> é protected - apenas classes filhas podem usar. É uma "ferramenta interna da família" de produtos para cálculos de desconto.'
                }
            ]
        }
    },
    'Eletronicos': {
        title: '📄 Eletronicos.java',
        description: 'Classe intermediária - agrupa todos os eletrônicos',
        code: `/**
 * Classe que representa eletrônicos em geral
 */
public class Eletronicos extends Produto {
    private String tipo;
    
    /**
     * Construtor da classe Eletronicos
     */
    public Eletronicos(int codigo, String nome, String marca, double valor, String tipo) {
        super(codigo, nome, marca, valor);
        this.tipo = tipo;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Tipo: " + tipo);
        System.out.println("===============");
    }
    
    /**
     * Aplica desconto no produto usando método protegido da classe pai
     */
    public void aplicarDesconto(double percentual) {
        double valorDesconto = calculaDesconto(percentual);
        System.out.println("Desconto de " + percentual + "%: R$ " + String.format("%.2f", valorDesconto));
        System.out.println("Valor final: R$ " + String.format("%.2f", (valor - valorDesconto)));
    }
    
    // Getters e Setters
    public String getTipo() {
        return tipo;
    }
    
    public void setTipo(String tipo) {
        this.tipo = tipo;
    }
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '🔗 Herança',
                    content: '<code>extends Produto</code> - Eletronicos herda todos os atributos e métodos de Produto. É como uma "extensão" que adiciona o conceito de "tipo" (TV, Computador, Rádio).'
                },
                {
                    subtitle: '🔧 Construtor com super()',
                    content: `<div class="highlight-box">
                        <code>super(codigo, nome, marca, valor)</code> chama o construtor da classe pai (Produto) para inicializar os atributos herdados. SEMPRE deve ser a primeira linha do construtor!
                    </div>`
                },
                {
                    subtitle: '🔄 Sobrescrita (@Override)',
                    content: 'O método <code>imprimeFichaProduto()</code> é sobrescrito para adicionar a impressão do tipo. Primeiro chama <code>super.imprimeFichaProduto()</code> para imprimir os dados básicos, depois adiciona o tipo.'
                },
                {
                    subtitle: '💰 Uso de Método Protegido',
                    content: '<code>aplicarDesconto()</code> usa o método protected <code>calculaDesconto()</code> da classe pai. Demonstra como métodos protegidos são compartilhados na hierarquia!'
                }
            ]
        }
    },
    'Tvs': {
        title: '📄 Tvs.java',
        description: 'Especialização - representa TVs com tamanho em polegadas',
        code: `/**
 * Classe que representa TVs
 */
public class Tvs extends Eletronicos {
    private int tamanho;
    
    public Tvs(int codigo, String nome, String marca, double valor, int tamanho) {
        super(codigo, nome, marca, valor, "TV");
        this.tamanho = tamanho;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Tamanho: " + tamanho + " polegadas");
        System.out.println("===============");
    }
    
    // Getters e Setters...
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '📺 Especialização',
                    content: 'Tvs é uma especialização de Eletronicos. Adiciona o atributo específico <code>tamanho</code> (em polegadas) que só TVs possuem.'
                },
                {
                    subtitle: '🔗 Cadeia de Herança',
                    content: `<div class="highlight-box">
                        Tvs → Eletronicos → Produto<br>
                        O construtor chama <code>super(..., "TV")</code> passando "TV" como tipo para Eletronicos, que por sua vez chama o construtor de Produto.
                    </div>`
                },
                {
                    subtitle: '🎨 Polimorfismo',
                    content: 'Uma TV pode ser tratada como Eletronicos ou Produto graças ao polimorfismo. Array <code>Produto[]</code> pode armazenar TVs, Computadores e Rádios!'
                }
            ]
        }
    },
    'Computadores': {
        title: '📄 Computadores.java',
        description: 'Especialização - representa computadores com memória RAM',
        code: `/**
 * Classe que representa Computadores
 */
public class Computadores extends Eletronicos {
    private int memoriaRAM;
    
    public Computadores(int codigo, String nome, String marca, double valor, int memoriaRAM) {
        super(codigo, nome, marca, valor, "Computador");
        this.memoriaRAM = memoriaRAM;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Memória RAM: " + memoriaRAM + "GB");
        System.out.println("===============");
    }
    
    // Getters e Setters...
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '💻 Característica Específica',
                    content: 'Computadores possui o atributo <code>memoriaRAM</code> (em GB) que é exclusivo desta classe. TVs têm tamanho, Computadores têm RAM, Rádios têm potência.'
                },
                {
                    subtitle: '🔄 Padrão de Sobrescrita',
                    content: 'Segue o mesmo padrão de Tvs: sobrescreve <code>imprimeFichaProduto()</code>, chama <code>super.imprimeFichaProduto()</code> primeiro, depois adiciona informação específica (RAM).'
                },
                {
                    subtitle: '🎯 Encapsulamento',
                    content: '<code>memoriaRAM</code> é private - só pode ser acessado via getters/setters. Isso protege o dado de modificações indevidas.'
                }
            ]
        }
    },
    'Radios': {
        title: '📄 Radios.java',
        description: 'Especialização - representa rádios com potência em Watts',
        code: `/**
 * Classe que representa Rádios
 */
public class Radios extends Eletronicos {
    private int potencia;
    
    public Radios(int codigo, String nome, String marca, double valor, int potencia) {
        super(codigo, nome, marca, valor, "Rádio");
        this.potencia = potencia;
    }
    
    @Override
    public void imprimeFichaProduto() {
        super.imprimeFichaProduto();
        System.out.println("Potência: " + potencia + "W");
        System.out.println("===============");
    }
    
    // Getters e Setters...
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '📻 Atributo Único',
                    content: 'Rádios possui <code>potencia</code> (em Watts) como característica distintiva. Cada especialização adiciona um atributo relevante ao tipo de produto.'
                },
                {
                    subtitle: '🏗️ Consistência na Hierarquia',
                    content: 'Tvs, Computadores e Radios seguem a mesma estrutura: herdam de Eletronicos, adicionam 1 atributo específico, sobrescrevem <code>imprimeFichaProduto()</code>. Isso torna o código previsível e fácil de manter!'
                },
                {
                    subtitle: '✨ Extensibilidade',
                    content: '<div class="highlight-box">Para adicionar um novo tipo de produto (ex: Geladeira), basta criar uma classe que extends Eletronicos e seguir o mesmo padrão. A hierarquia facilita expansão!</div>'
                }
            ]
        }
    },
    'Cliente': {
        title: '📄 Cliente.java',
        description: 'Entidade independente - representa clientes da loja',
        code: `/**
 * Classe que representa um Cliente da loja
 */
public class Cliente {
    private int id;
    private String nome;
    private String telefone;
    
    /**
     * Construtor da classe Cliente
     */
    public Cliente(int id, String nome, String telefone) {
        this.id = id;
        this.nome = nome;
        this.telefone = telefone;
    }
    
    /**
     * Imprime os dados do cliente
     */
    public void imprimeDadosCliente() {
        System.out.println("=== CLIENTE ===");
        System.out.println("ID: " + id);
        System.out.println("Nome: " + nome);
        System.out.println("Telefone: " + telefone);
        System.out.println("===============");
    }
    
    // Getters e Setters
    public int getId() {
        return id;
    }
    
    public void setId(int id) {
        this.id = id;
    }
    
    public String getNome() {
        return nome;
    }
    
    public void setNome(String nome) {
        this.nome = nome;
    }
    
    public String getTelefone() {
        return telefone;
    }
    
    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '👤 Classe Independente',
                    content: 'Cliente NÃO faz parte da hierarquia de Produto. É uma entidade completamente separada que representa pessoas que compram na loja.'
                },
                {
                    subtitle: '🔒 Encapsulamento Total',
                    content: `<ul>
                        <li>Todos os atributos são <code>private</code></li>
                        <li>Acesso APENAS via getters e setters públicos</li>
                        <li>Isso protege os dados e permite validação futura</li>
                        <li>Exemplo de encapsulamento bem implementado!</li>
                    </ul>`
                },
                {
                    subtitle: '📋 Métodos Públicos',
                    content: '<code>imprimeDadosCliente()</code> é public para que App.java possa chamar e exibir informações do cliente formatadas no console.'
                }
            ]
        }
    },
    'Pedido': {
        title: '📄 Pedido.java',
        description: 'Composição - relaciona Cliente com múltiplos Produtos',
        code: `import java.util.ArrayList;
import java.util.Date;

/**
 * Classe que representa um Pedido de compra
 */
public class Pedido {
    private int numeroPedido;
    private Cliente cliente;
    private ArrayList<Produto> produtos;
    private Date dataPedido;
    private String statusPedido; // Ex: Pendente, Aprovado, Entregue
    private double valorTotal;
    
    /**
     * Construtor da classe Pedido
     */
    public Pedido(int numeroPedido, Cliente cliente) {
        this.numeroPedido = numeroPedido;
        this.cliente = cliente;
        this.produtos = new ArrayList<>();
        this.dataPedido = new Date();
        this.statusPedido = "Pendente";
        this.valorTotal = 0.0;
    }
    
    /**
     * Adiciona um produto ao pedido
     */
    public void adicionaProduto(Produto produto) {
        produtos.add(produto);
        calculaValorTotal();
        System.out.println("Produto " + produto.getNome() + " adicionado ao pedido.");
    }
    
    /**
     * Remove um produto do pedido
     */
    public void removeProduto(Produto produto) {
        if (produtos.remove(produto)) {
            calculaValorTotal();
            System.out.println("Produto " + produto.getNome() + " removido do pedido.");
        } else {
            System.out.println("Produto não encontrado no pedido.");
        }
    }
    
    /**
     * Calcula o valor total do pedido
     */
    private void calculaValorTotal() {
        valorTotal = 0.0;
        for (Produto produto : produtos) {
            valorTotal += produto.getValor();
        }
    }
    
    /**
     * Calcula o parcelamento do pedido
     */
    public void calculaParcelamento(int numeroParcelas) {
        if (numeroParcelas > 0 && numeroParcelas <= 12) {
            double valorParcela = valorTotal / numeroParcelas;
            System.out.println("\\n=== PARCELAMENTO ===");
            System.out.println("Valor Total: R$ " + String.format("%.2f", valorTotal));
            System.out.println("Parcelas: " + numeroParcelas + "x de R$ " + String.format("%.2f", valorParcela));
            System.out.println("====================\\n");
        } else {
            System.out.println("Erro: Número de parcelas inválido (1-12).");
        }
    }
    
    /**
     * Imprime o resumo do pedido
     */
    public void imprimePedido() {
        System.out.println("\\n========== PEDIDO #" + numeroPedido + " ==========");
        System.out.println("Data: " + dataPedido);
        System.out.println("Status: " + statusPedido);
        System.out.println("\\n--- CLIENTE ---");
        cliente.imprimeDadosCliente();
        
        System.out.println("\\n--- PRODUTOS ---");
        for (int i = 0; i < produtos.size(); i++) {
            System.out.println("\\nProduto " + (i + 1) + ":");
            produtos.get(i).imprimeFichaProduto();
        }
        
        System.out.println("\\n--- RESUMO ---");
        System.out.println("Quantidade de produtos: " + produtos.size());
        System.out.println("Valor Total: R$ " + String.format("%.2f", valorTotal));
        System.out.println("========================================\\n");
    }
    
    /**
     * Altera o status do pedido
     */
    public void alteraStatus(String novoStatus) {
        this.statusPedido = novoStatus;
        System.out.println("Status do pedido alterado para: " + novoStatus);
    }
    
    // Getters e Setters
    public int getNumeroPedido() {
        return numeroPedido;
    }
    
    public void setNumeroPedido(int numeroPedido) {
        this.numeroPedido = numeroPedido;
    }
    
    public Cliente getCliente() {
        return cliente;
    }
    
    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }
    
    public ArrayList<Produto> getProdutos() {
        return produtos;
    }
    
    public Date getDataPedido() {
        return dataPedido;
    }
    
    public String getStatusPedido() {
        return statusPedido;
    }
    
    public void setStatusPedido(String statusPedido) {
        this.statusPedido = statusPedido;
    }
    
    public double getValorTotal() {
        return valorTotal;
    }
}`,
        explanation: {
            title: '📖 Explicação Detalhada',
            sections: [
                {
                    subtitle: '🔗 Composição',
                    content: `<div class="highlight-box">
                        Pedido <strong>TEM UM</strong> Cliente e <strong>TEM VÁRIOS</strong> Produtos. Isso é composição - objetos complexos compostos por outros objetos!<br><br>
                        <code>private Cliente cliente;</code> - Agregação<br>
                        <code>private ArrayList&lt;Produto&gt; produtos;</code> - Composição de múltiplos
                    </div>`
                },
                {
                    subtitle: '📦 Uso de ArrayList',
                    content: 'Aqui usa ArrayList porque um pedido pode ter quantidade variável de produtos. É diferente de App.java que usa array nativo por requisito acadêmico.'
                },
                {
                    subtitle: '💰 Cálculo Automático',
                    content: 'Toda vez que adiciona/remove produto, <code>calculaValorTotal()</code> recalcula automaticamente o total. Método private garante que só a própria classe controla o cálculo.'
                },
                {
                    subtitle: '🎯 POO na Prática',
                    content: 'Pedido demonstra múltiplos conceitos:<br>• Composição (Cliente + Produtos)<br>• Encapsulamento (métodos private)<br>• Polimorfismo (ArrayList de Produto aceita Tvs, Computadores, Radios)<br>• Responsabilidade única (gerencia pedidos)'
                }
            ]
        }
    }
};

function openFileViewer(fileName) {
    const modal = document.getElementById('fileViewerModal');
    const data = fileData[fileName];
    
    if (!data) return;
    
    // Set modal content
    document.getElementById('modalFileName').textContent = data.title;
    
    // Description
    document.getElementById('modalFileDescription').innerHTML = `
        <h3>📋 Descrição</h3>
        <p>${data.description}</p>
    `;
    
    // Code with syntax highlighting
    document.getElementById('modalFileCode').innerHTML = `
        <pre><code class="language-java">${highlightJavaCode(data.code)}</code></pre>
    `;
    
    // Explanation
    let explanationHTML = `<h3>${data.explanation.title}</h3>`;
    data.explanation.sections.forEach(section => {
        explanationHTML += `
            <div class="explanation-section">
                <h4>${section.subtitle}</h4>
                <p>${section.content}</p>
            </div>
        `;
    });
    document.getElementById('modalFileExplanation').innerHTML = explanationHTML;
    
    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeFileViewer() {
    const modal = document.getElementById('fileViewerModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function highlightJavaCode(code) {
    // Escapar HTML primeiro
    code = escapeHtml(code);
    
    // Keywords Java
    const keywords = ['public', 'private', 'protected', 'static', 'void', 'class', 'abstract', 'extends', 
                     'implements', 'new', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 
                     'case', 'break', 'continue', 'this', 'super', 'throws', 'throw', 'try', 'catch',
                     'finally', 'import', 'package', 'interface', 'enum', 'final', 'const'];
    
    // Types Java
    const types = ['int', 'double', 'float', 'long', 'short', 'byte', 'char', 'boolean', 
                  'String', 'Integer', 'Double', 'Float', 'Long', 'Boolean', 'Character',
                  'ArrayList', 'List', 'Map', 'Set', 'Date', 'Scanner', 'Exception', 'Object'];
    
    // Annotations
    code = code.replace(/(@\w+)/g, '<span class="annotation">$1</span>');
    
    // Comments
    code = code.replace(/(\/\*\*[\s\S]*?\*\/)/g, '<span class="comment">$1</span>');
    code = code.replace(/(\/\/.*$)/gm, '<span class="comment">$1</span>');
    
    // Strings
    code = code.replace(/(".*?"|'.*?')/g, '<span class="string">$1</span>');
    
    // Numbers
    code = code.replace(/\b(\d+\.?\d*)\b/g, '<span class="number">$1</span>');
    
    // Keywords
    keywords.forEach(keyword => {
        const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
        code = code.replace(regex, '<span class="keyword">$1</span>');
    });
    
    // Types
    types.forEach(type => {
        const regex = new RegExp(`\\b(${type})\\b`, 'g');
        code = code.replace(regex, '<span class="type">$1</span>');
    });
    
    // Class names (palavras iniciadas com maiúscula que não sejam tipos conhecidos)
    code = code.replace(/\b([A-Z][a-zA-Z0-9]*)\b(?!<\/span>)/g, (match) => {
        if (!types.includes(match)) {
            return `<span class="class-name">${match}</span>`;
        }
        return match;
    });
    
    // Method names (palavras seguidas de parênteses)
    code = code.replace(/\b([a-z][a-zA-Z0-9]*)\s*(?=\()/g, '<span class="method">$1</span>');
    
    return code;
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFileViewer();
    }
});

// Close modal on outside click
document.getElementById('fileViewerModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'fileViewerModal') {
        closeFileViewer();
    }
});

// Apply syntax highlighting to all code blocks on page load
document.addEventListener('DOMContentLoaded', () => {
    // Force scroll to top
    setTimeout(() => {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
    }, 0);
    
    const codeBlocks = document.querySelectorAll('.code-card code, .file-code-container code');
    
    codeBlocks.forEach(block => {
        // Skip if already highlighted (has spans)
        if (block.querySelector('span')) return;
        
        const code = block.textContent;
        block.innerHTML = highlightJavaCode(code);
    });
});