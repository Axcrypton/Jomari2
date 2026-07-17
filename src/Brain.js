const Parser = require("../src/Parser");
const Memory = require("../src/Memory");

class Brain {
    constructor() {
        this.parser = new Parser();
        this.memory = new Memory();
    }

    process(input) {
        const result = this.parser.parse(input);

        if (result.command === "remember") {
            this.memory.save(result.key, result.value);
        }

        if (result.command === "recall") {
            const value = this.memory.get(result.key);

            if (value === undefined) {
                return "I don't know that yet.";
            }

            return value;
        }

        if (result.command === "forget") {
            this.memory.delete(result.key);
        }
    }
}
module.exports = Brain;