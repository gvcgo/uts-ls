import Bundle from '../../../../android/os/Bundle';
import Class from '../../../../java/lang/Class';
import TextLanguage from '../../../../android/view/textclassifier/TextLanguage';
import ULocale from '../../../../android/icu/util/ULocale';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public putLocale(param0: ULocale, param1: number): Builder;
    public setExtras(param0: Bundle): Builder;
    public build(): TextLanguage;
    public setId(param0: string): Builder;
}
