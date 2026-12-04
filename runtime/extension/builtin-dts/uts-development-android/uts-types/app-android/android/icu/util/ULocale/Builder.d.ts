import Class from '../../../../java/lang/Class';
import ULocale from '../../../../android/icu/util/ULocale';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public setRegion(param0: string): Builder;
    public setLocale(param0: ULocale): Builder;
    public setUnicodeLocaleKeyword(param0: string, param1: string): Builder;
    public setVariant(param0: string): Builder;
    public removeUnicodeLocaleAttribute(param0: string): Builder;
    public clear(): Builder;
    public setScript(param0: string): Builder;
    public addUnicodeLocaleAttribute(param0: string): Builder;
    public clearExtensions(): Builder;
    public build(): ULocale;
    public setLanguageTag(param0: string): Builder;
    public setLanguage(param0: string): Builder;
    public setExtension(param0: string, param1: string): Builder;
}
