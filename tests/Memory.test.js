const Memory = require("../src/Memory");

describe("Memory", () => {
    test("stores a memory", () => {
        const memory = new Memory();

        memory.save("favorite game", "Terraria");

        expect(memory.get("favorite game")).toBe("Terraria");
    });

    test("recalls a stored value", () => {
        const memory = new Memory();

        memory.save("name", "Mike");

        expect(memory.recall("name")).toBe("Mike");
    });

    test("deletes a stored value", () => {
        const memory = new Memory();

        memory.save("name", "Mike");
        memory.delete("name");

        expect(memory.get("name")).toBeUndefined();
    });
});