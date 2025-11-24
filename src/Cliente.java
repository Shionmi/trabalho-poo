/**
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
}
