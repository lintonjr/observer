type Sale = {
  id: string;
  customerEmail: string;
  total: number;
};

// Observer = função que reage ao evento
type SaleObserver = (sale: Sale) => void;

// Subject = quem dispara e notifica observers
class SaleService {
  private observers: SaleObserver[] = [];

  subscribe(observer: SaleObserver) {
    this.observers.push(observer);
  }

  unsubscribe(observer: SaleObserver) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  createSale(customerEmail: string, total: number) {
    const sale: Sale = {
      id: crypto.randomUUID(),
      customerEmail,
      total,
    };

    // "mudança de estado" -> notifica todo mundo
    this.notify(sale);

    return sale;
  }

  private notify(sale: Sale) {
    for (const observer of this.observers) {
      observer(sale);
    }
  }
}

// ====== Uso (observers) ======

const saleService = new SaleService();

const logObserver: SaleObserver = (sale) => {
  console.log(`[LOG] Venda criada: ${sale.id} | Total: R$ ${sale.total.toFixed(2)}`);
};

const emailObserver: SaleObserver = (sale) => {
  console.log(`[EMAIL] Enviado para ${sale.customerEmail} confirmando a compra.`);
};

const loyaltyObserver: SaleObserver = (sale) => {
  const points = Math.floor(sale.total / 10);
  console.log(`[FIDELIDADE] +${points} pontos para ${sale.customerEmail}`);
};

// Inscreve observers
saleService.subscribe(logObserver);
saleService.subscribe(emailObserver);
saleService.subscribe(loyaltyObserver);

// Dispara evento
saleService.createSale("cliente@mercadia.com", 58);

// Remove um observer e dispara de novo
saleService.unsubscribe(emailObserver);
saleService.createSale("outro@mercadia.com", 120);
