class Settings {

    constructor() {

        this.config = {

            enabled: true,

            rtl: true,

            readerMode: true,

            fontSize: 18,

            lineHeight: 2,

            maxWidth: 900

        };

    }

    get(key) {

        return this.config[key];

    }

    set(key, value) {

        this.config[key] = value;

    }

}

const settings = new Settings();

export default settings;