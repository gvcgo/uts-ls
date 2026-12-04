import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class MoneyBuilder extends SemioticClassBuilder {
    public static class: Class<MoneyBuilder>;
    public constructor();
    public setQuantity(param0: string): MoneyBuilder;
    public setFractionalPart(param0: string): MoneyBuilder;
    public setIntegerPart(param0: string): MoneyBuilder;
    public setCurrency(param0: string): MoneyBuilder;
    public setIntegerPart(param0: number): MoneyBuilder;
}
