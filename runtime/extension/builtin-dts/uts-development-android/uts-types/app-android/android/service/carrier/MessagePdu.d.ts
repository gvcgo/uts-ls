import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class MessagePdu implements Parcelable {
    public static class: Class<MessagePdu>;
    public static CREATOR: Creator<any>;
    public constructor(param0: List<any>);
    public getPdus(): List<any>;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
