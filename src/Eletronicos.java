/**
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
}
