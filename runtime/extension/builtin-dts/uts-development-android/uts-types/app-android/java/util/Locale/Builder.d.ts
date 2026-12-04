import Locale from '../../../java/util/Locale';
import Class from '../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setLocale(param0: Locale): Builder;
    public clearExtensions(): Builder;
    public clear(): Builder;
    public setExtension(param0: string, param1: string): Builder;
    public addUnicodeLocaleAttribute(param0: string): Builder;
    public setRegion(param0: string): Builder;
    public build(): Locale;
    public setUnicodeLocaleKeyword(param0: string, param1: string): Builder;
    public setVariant(param0: string): Builder;
    public setLanguage(param0: string): Builder;
    public setLanguageTag(param0: string): Builder;
    public removeUnicodeLocaleAttribute(param0: string): Builder;
    public setScript(param0: string): Builder;
}
