/**
 * Classe que representa Rádios
 */
public class Radios extends Eletronicos {
    private int potencia;
    
    /**
     * Construtor da classe Radios
     */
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
    
    // Getters e Setters
    public int getPotencia() {
        return potencia;
    }
    
    public void setPotencia(int potencia) {
        this.potencia = potencia;
    }
}
