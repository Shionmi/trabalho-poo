import java.util.Scanner;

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
        System.out.println("====================================\n");
        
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
                    System.out.println("\nSistema encerrado!");
                    break;
                default:
                    System.out.println("\nOpção inválida!\n");
            }
            
        } while (opcao != 0);
        
        scanner.close();
    }
    
    private static void exibirMenu() {
        System.out.println("\n===== MENU =====");
        System.out.println("1 - Cadastrar Produto");
        System.out.println("2 - Listar Produtos");
        System.out.println("3 - Cadastrar Cliente");
        System.out.println("4 - Listar Clientes");
        System.out.println("5 - Alterar Valor de Produto");
        System.out.println("0 - Sair");
        System.out.println("================");
    }
    
    private static void cadastrarProduto() {
        System.out.println("\n=== CADASTRAR PRODUTO ===");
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
                System.out.println("\nProduto cadastrado! Código: " + produto.getCodigo());
            } else {
                System.out.println("\nLimite de produtos atingido! (Máximo: 100)");
            }
        }
    }
    
    private static void listarProdutos() {
        System.out.println("\n=== PRODUTOS CADASTRADOS ===");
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
        System.out.println("\n=== ALTERAR VALOR DO PRODUTO ===");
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
        System.out.println("\n=== CADASTRAR CLIENTE ===");
        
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
        
        System.out.println("\nCliente cadastrado! ID: " + cliente.getId());
    }
    
    private static void listarClientes() {
        System.out.println("\n=== CLIENTES CADASTRADOS ===");
        if (totalClientes == 0) {
            System.out.println("Nenhum cliente cadastrado.");
        } else {
            for (int i = 0; i < totalClientes; i++) {
                listaClientes[i].imprimeDadosCliente();
            }
        }
    }
}
