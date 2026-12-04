import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class FractionBuilder extends SemioticClassBuilder {
    public static class: Class<FractionBuilder>;
    public constructor();
    public constructor(param0: number, param1: number, param2: number);
    public setIntegerPart(param0: number): FractionBuilder;
    public setDenominator(param0: string): FractionBuilder;
    public setNumerator(param0: number): FractionBuilder;
    public setNumerator(param0: string): FractionBuilder;
    public setDenominator(param0: number): FractionBuilder;
    public setIntegerPart(param0: string): FractionBuilder;
}
