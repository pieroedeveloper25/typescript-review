type UpperCaseLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N' | 'O' | 'P' | 'Q' | 'R' | 'S' | 'T' | 'U' | 'V' | 'W' | 'X' | 'Y' | 'Z';

// Nota: TypeScript tiene problemas procesando +17,000 combinaciones.
// Una alternativa es usar un string genérico o validar en el constructor.
export type CurrencyCode = string;
//aaaaaa
export class Currency {
    private readonly _code: CurrencyCode;

    constructor(code: CurrencyCode) {
        // Validación opcional en tiempo de ejecución
        if (!/^[A-Z]{3}$/.test(code)) {
            throw new Error("Invalid currency code format. Must be 3 uppercase letters.");
        }
        this._code = code;
    }

    get code(): string {
        return this._code;
    }

    // Corregido: 'locate' -> 'locale'
    public formatAmount = (amount: number, locale: string = 'en-US'): string => {
        return amount.toLocaleString(locale, {
            style: 'currency',
            currency: this._code,
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });
    }

    public toString = (): string => this.code;
}