/**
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
}
