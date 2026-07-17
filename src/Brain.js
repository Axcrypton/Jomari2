const Parser = require("../src/Parser");
const Memory = require("../src/Memory");

class Brain {
    constructor() {
        this.parser = new Parser();
        this.memory = new Memory();
    }

    process(input) {
        const result = this.parser.parse(input);

        if (!result) {
            return "I didn't understand that.";
        }

        if (result.command === "hello") {
            return "Hello!";
        }

        if (result.command === "remember") {
            this.memory.save(result.key, result.value);
            return "Okay, I'll remember that.";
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
            return "Forgot it.";
        }

        return "I didn't understand that.";
    }
}
module.exports = Brain;