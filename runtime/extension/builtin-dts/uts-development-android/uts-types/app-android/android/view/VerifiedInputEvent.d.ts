import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class VerifiedInputEvent implements Parcelable {
    public static class: Class<VerifiedInputEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getDisplayId(): number;
    public getSource(): number;
    public getEventTimeNanos(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getDeviceId(): number;
    public describeContents(): number;
}
