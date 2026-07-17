class Memory {
    constructor() {
        this.memories = {};
    }
    
    save(key, value) {
        this.memories[key] = value;
    }

    get(key) {
        return this.memories[key];
    }

    recall(key) {
        return this.get(key);
    }

    delete(key) {
        delete this.memories[key];
    }
}

module.exports = Memory;