// blueprint - шаблон
// завод з виробництва

class StandartPitate {
  constructor(name, weapon, inventory = []) {
    this.name = name;
    this.weapon = weapon;
    this.inventory = inventory;
  }

  stealItem(item) {
    this.inventory.push(item);
  }
}

console.log(new StandartPitate("newPirate", "sword"));

console.log(new StandartPitate("newPirate2", "dagger"));

class CaptainPirate extends StandartPitate {
  constructor(name, weapon, inventory = ["map"], animal) {
    super(name, weapon, inventory);
    this.animal = animal;
  }

  readMap() {
    console.log(this.inventory[0]);
  }
}

const Djel = new CaptainPirate("Djel", "gun", ["map"], "parrot");

Djel.stealItem("money");

Djel.readMap();
console.log(Djel);
