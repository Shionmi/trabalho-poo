/**
 * Classe que representa TVs
 */
public class Tvs extends Eletronicos {
    private int tamanho;
    
    /**
     * Construtor da classe Tvs
     */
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
    
    // Getters e Setters
    public int getTamanho() {
        return tamanho;
    }
    
    public void setTamanho(int tamanho) {
        this.tamanho = tamanho;
    }
}
