import Class from '../../../../java/lang/Class';
import SemioticClassBuilder from '../../../../android/text/style/TtsSpan/SemioticClassBuilder';
export default class TelephoneBuilder extends SemioticClassBuilder {
    public static class: Class<TelephoneBuilder>;
    public constructor();
    public constructor(param0: string);
    public setExtension(param0: string): TelephoneBuilder;
    public setCountryCode(param0: string): TelephoneBuilder;
    public setNumberParts(param0: string): TelephoneBuilder;
}
