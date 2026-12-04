import IntentSender from '../../../android/content/IntentSender';
import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../androidx/activity/result/IntentSenderRequest/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class IntentSenderRequest implements Parcelable {
    public static class: Class<IntentSenderRequest>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor(param0: Parcel);
    public constructor(param0: IntentSender, param1: Intent, param2: number, param3: number);
    public getFlagsValues(): number;
    public getIntentSender(): IntentSender;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getFillInIntent(): Intent;
    public getFlagsMask(): number;
}
