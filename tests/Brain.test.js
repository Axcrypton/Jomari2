const Brain = require("../src/Brain");

describe("Brain", () => {
    test("remembers information from a command", () => {
        const brain = new Brain();

        brain.process("remember favorite game is Terraria");

        expect(brain.memory.get("favorite game")).toBe("Terraria");
    });

    test("Brain recalls remembered information", () => {
        const brain = new Brain();

        brain.process("remember name is Mike");

        expect(brain.process("what is my name")).toBe("Mike");
    });

    test("Brain returns a friendly message for unknown memories", () => {
        const brain = new Brain();
       
        expect(brain.process("what is my age")).toBe("I don't know that yet.");
    });

    test("Brain forgets remembered information", () => {
        const brain = new Brain();

        brain.process("remember name is Mike");
        brain.process("forget name");

        expect(brain.process("what is my name")).toBe("I don't know that yet.");
    });

    test("Brain updates an existing memory", () => {
        const brain = new Brain();

        brain.process("remember city is Tarlac");
        brain.process("remember city is Manila");

        expect(brain.process("what is my city")).toBe("Manila");
    });

    test("Brain responds to hello", () => {
        const brain = new Brain();

        expect(brain.process("hello")).toBe("Hello!");
    });

    test("Brain confirms remembered information", () => {
        const brain = new Brain();

        expect(brain.process("remember name is Mike")).toBe("Okay, I'll remember that.");
    });
});