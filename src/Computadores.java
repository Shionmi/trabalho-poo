/**
 * Classe que representa Computadores
 */
public class Computadores extends Eletronicos {
    private int memoriaRAM;
    
    /**
     * Construtor da classe Computadores
     */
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
    
    // Getters e Setters
    public int getMemoriaRAM() {
        return memoriaRAM;
    }
    
    public void setMemoriaRAM(int memoriaRAM) {
        this.memoriaRAM = memoriaRAM;
    }
}
