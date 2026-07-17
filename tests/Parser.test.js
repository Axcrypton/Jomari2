const Parser = require("../src/Parser");

describe("Parser", () => {
    test("recognize hello command", () => {
        const parser = new Parser();

        expect(parser.parse("hello")).toEqual({
            command: "hello"
        });
    });

    test("recognize remember command", () => {
        const parser = new Parser();

        expect(parser.parse("remember favorite game is Terraria")).toEqual({
            command: "remember",
            key: "favorite game",
            value: "Terraria"
        });
    });

    test("Parses a recall command", () => {
        const parser = new Parser();

        expect(parser.parse("what is my name")).toEqual({
            command: "recall",
            key: "name"
        });
    });

    test("Parses a forget command", () => {
        const parser = new Parser();

        expect(parser.parse("forget name")).toEqual({
            command: "forget",
            key: "name"
        });
    });
});