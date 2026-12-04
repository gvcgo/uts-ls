import EntityConfig from '../../../../android/view/textclassifier/TextClassifier/EntityConfig';
import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import ZonedDateTime from '../../../../java/time/ZonedDateTime';
import Creator from '../../../../android/os/Parcelable/Creator';
import Builder from '../../../../android/view/textclassifier/TextLinks/Request/Builder';
import LocaleList from '../../../../android/os/LocaleList';
import Parcel from '../../../../android/os/Parcel';
import Class from '../../../../java/lang/Class';
export default class Request implements Parcelable {
    public static class: Class<Request>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getText(): CharSequence;
    public getDefaultLocales(): LocaleList;
    public getReferenceTime(): ZonedDateTime;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getEntityConfig(): EntityConfig;
    public getCallingPackageName(): string;
    public describeContents(): number;
}
