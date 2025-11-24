import java.util.ArrayList;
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
            System.out.println("\n=== PARCELAMENTO ===");
            System.out.println("Valor Total: R$ " + String.format("%.2f", valorTotal));
            System.out.println("Parcelas: " + numeroParcelas + "x de R$ " + String.format("%.2f", valorParcela));
            System.out.println("====================\n");
        } else {
            System.out.println("Erro: Número de parcelas inválido (1-12).");
        }
    }
    
    /**
     * Imprime o resumo do pedido
     */
    public void imprimePedido() {
        System.out.println("\n========== PEDIDO #" + numeroPedido + " ==========");
        System.out.println("Data: " + dataPedido);
        System.out.println("Status: " + statusPedido);
        System.out.println("\n--- CLIENTE ---");
        cliente.imprimeDadosCliente();
        
        System.out.println("\n--- PRODUTOS ---");
        for (int i = 0; i < produtos.size(); i++) {
            System.out.println("\nProduto " + (i + 1) + ":");
            produtos.get(i).imprimeFichaProduto();
        }
        
        System.out.println("\n--- RESUMO ---");
        System.out.println("Quantidade de produtos: " + produtos.size());
        System.out.println("Valor Total: R$ " + String.format("%.2f", valorTotal));
        System.out.println("========================================\n");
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
}
