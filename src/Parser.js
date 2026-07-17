class Parser {
    parse(input) {
        if (input === "hello") { 
            return { command: "hello" 
            }; 
        } 
        
        if (input.startsWith("remember ")) {
            const rest = input.slice(9);
            const parts = rest.split(" is ");

            return {
                command: "remember",
                key: parts[0],
                value: parts[1]
            };
        }

        if (input.startsWith("forget ")) {
                return {
                    command: "forget",
                    key: input.slice(7)
                };
        }

        if (input.startsWith("what is my ")) {
            return {
                command: "recall",
                key: input.slice(11)
            };
        }
    }
}

module.exports = Parser;