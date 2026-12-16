// En bokning kopplar en tid (timme) till en kund
export class Bokning {
  constructor(timme, kund) {
    this.timme = timme;
    this.kund = kund;
  }
}
