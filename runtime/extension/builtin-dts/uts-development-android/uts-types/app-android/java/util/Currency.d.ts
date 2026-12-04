import Locale from '../../java/util/Locale';
import Set from '../../java/util/Set';
import Class from '../../java/lang/Class';
import Serializable from '../../java/io/Serializable';
export default class Currency implements Serializable {
    public static class: Class<Currency>;
    public getNumericCode(): number;
    public toString(): string;
    public getCurrencyCode(): string;
    public getSymbol(): string;
    public getDefaultFractionDigits(): number;
    public getDisplayName(param0: Locale): string;
    public getSymbol(param0: Locale): string;
    public getDisplayName(): string;
    public static getInstance(param0: Locale): Currency;
    public static getAvailableCurrencies(): Set<any>;
    public static getInstance(param0: string): Currency;
}
