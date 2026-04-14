export class DataTime {
    // Cambiado a _date para coincidir con el uso en los métodos
    private readonly _date: Date;

    constructor(value?: Date | string | number) {
        const now = new Date();

        if (value) {
            // Error corregido: Debes pasar 'value' al constructor de Date
            const parsedDate = new Date(value);

            if (isNaN(parsedDate.getTime())) {
                throw new Error(`Invalid date provided: ${value}`);
            }

            if (parsedDate > now) {
                throw new Error(`Date cannot be in the future: ${parsedDate}`);
            }
            this._date = parsedDate;
        } else {
            this._date = now;
        }
    }


    public get value(): Date {
        return this._date;
    }

    public format(locale: string = 'en-US'): string {
        return this._date.toLocaleDateString(locale, {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }

    public toString(): string {
        return this._date.toISOString();
    }
}