import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class CardinalBuilder extends SemioticClassBuilder {
    public static class: Class<CardinalBuilder>;
    public constructor();
    public constructor(param0: number);
    public constructor(param0: string);
    public setNumber(param0: number): CardinalBuilder;
    public setNumber(param0: string): CardinalBuilder;
}
