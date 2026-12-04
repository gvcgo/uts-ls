import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class OrdinalBuilder extends SemioticClassBuilder {
    public static class: Class<OrdinalBuilder>;
    public constructor();
    public constructor(param0: number);
    public constructor(param0: string);
    public setNumber(param0: number): OrdinalBuilder;
    public setNumber(param0: string): OrdinalBuilder;
}
