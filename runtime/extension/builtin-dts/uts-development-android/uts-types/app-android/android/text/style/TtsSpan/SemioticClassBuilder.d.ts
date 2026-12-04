import Class from '../../../../java/lang/Class';
import Builder from '../../../../android/text/style/TtsSpan/Builder';
export default class SemioticClassBuilder<C> extends Builder {
    public static class: Class<SemioticClassBuilder<any>>;
    public constructor(param0: string);
    public setCase(param0: string): SemioticClassBuilder<any>;
    public setAnimacy(param0: string): SemioticClassBuilder<any>;
    public setGender(param0: string): SemioticClassBuilder<any>;
    public setMultiplicity(param0: string): SemioticClassBuilder<any>;
}
