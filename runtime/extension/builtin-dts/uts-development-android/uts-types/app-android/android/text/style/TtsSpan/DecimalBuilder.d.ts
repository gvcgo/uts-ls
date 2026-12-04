import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class DecimalBuilder extends SemioticClassBuilder {
    public static class: Class<DecimalBuilder>;
    public constructor();
    public constructor(param0: number, param1: number, param2: number);
    public constructor(param0: string, param1: string);
    public setFractionalPart(param0: string): DecimalBuilder;
    public setIntegerPart(param0: number): DecimalBuilder;
    public setArgumentsFromDouble(param0: number, param1: number, param2: number): DecimalBuilder;
    public setIntegerPart(param0: string): DecimalBuilder;
}
