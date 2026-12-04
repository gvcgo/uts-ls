import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class MeasureBuilder extends SemioticClassBuilder {
    public static class: Class<MeasureBuilder>;
    public constructor();
    public setNumerator(param0: string): MeasureBuilder;
    public setDenominator(param0: string): MeasureBuilder;
    public setDenominator(param0: number): MeasureBuilder;
    public setNumber(param0: string): MeasureBuilder;
    public setIntegerPart(param0: number): MeasureBuilder;
    public setNumerator(param0: number): MeasureBuilder;
    public setNumber(param0: number): MeasureBuilder;
    public setIntegerPart(param0: string): MeasureBuilder;
    public setFractionalPart(param0: string): MeasureBuilder;
    public setUnit(param0: string): MeasureBuilder;
}
