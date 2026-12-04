import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import ZonedDateTime from '../../../../../java/time/ZonedDateTime';
import Request from '../../../../../android/view/textclassifier/TextClassification/Request';
import Class from '../../../../../java/lang/Class';
import LocaleList from '../../../../../android/os/LocaleList';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: CharSequence, param1: number, param2: number);
    public build(): Request;
    public setExtras(param0: Bundle): Builder;
    public setReferenceTime(param0: ZonedDateTime): Builder;
    public setDefaultLocales(param0: LocaleList): Builder;
}
