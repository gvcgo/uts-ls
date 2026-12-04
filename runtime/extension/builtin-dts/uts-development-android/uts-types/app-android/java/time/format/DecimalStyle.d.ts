import Locale from '../../../java/util/Locale';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class DecimalStyle {
    public static class: Class<DecimalStyle>;
    public static STANDARD: DecimalStyle;
    public withNegativeSign(param0: string): DecimalStyle;
    public toString(): string;
    public getZeroDigit(): string;
    public equals(param0: Object): boolean;
    public getDecimalSeparator(): string;
    public getPositiveSign(): string;
    public getNegativeSign(): string;
    public withPositiveSign(param0: string): DecimalStyle;
    public withZeroDigit(param0: string): DecimalStyle;
    public withDecimalSeparator(param0: string): DecimalStyle;
    public hashCode(): number;
    public static of(param0: Locale): DecimalStyle;
    public static ofDefaultLocale(): DecimalStyle;
    public static getAvailableLocales(): Set<any>;
}
