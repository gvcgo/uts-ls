import PhoneAccountHandle from '../../android/telecom/PhoneAccountHandle';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class VisualVoicemailSms implements Parcelable {
    public static class: Class<VisualVoicemailSms>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getMessageBody(): string;
    public getFields(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPrefix(): string;
    public getPhoneAccountHandle(): PhoneAccountHandle;
    public describeContents(): number;
}
