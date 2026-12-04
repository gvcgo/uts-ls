import EntityConfig from '../../../../../android/view/textclassifier/TextClassifier/EntityConfig';
import Bundle from '../../../../../android/os/Bundle';
import CharSequence from '../../../../../java/lang/CharSequence';
import ZonedDateTime from '../../../../../java/time/ZonedDateTime';
import Class from '../../../../../java/lang/Class';
import Request from '../../../../../android/view/textclassifier/TextLinks/Request';
import LocaleList from '../../../../../android/os/LocaleList';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: CharSequence);
    public setDefaultLocales(param0: LocaleList): Builder;
    public setExtras(param0: Bundle): Builder;
    public build(): Request;
    public setEntityConfig(param0: EntityConfig): Builder;
    public setReferenceTime(param0: ZonedDateTime): Builder;
}
