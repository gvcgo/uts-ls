import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import CharSequence from '../../../../java/lang/CharSequence';
import Builder from '../../../../android/view/textclassifier/TextLanguage/Request/Builder';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class Request implements Parcelable {
    public static class: Class<Request>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public getText(): CharSequence;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getCallingPackageName(): string;
    public describeContents(): number;
}
