import Request from '../../../../../android/view/textclassifier/TextSelection/Request';
import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
import LocaleList from '../../../../../android/os/LocaleList';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: CharSequence, param1: number, param2: number);
    public setIncludeTextClassification(param0: boolean): Builder;
    public setDefaultLocales(param0: LocaleList): Builder;
    public setExtras(param0: Bundle): Builder;
    public build(): Request;
}
