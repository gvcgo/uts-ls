import Parcelable from '../../../../android/os/Parcelable';
import Object from '../../../../java/lang/Object';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import Parcel from '../../../../android/os/Parcel';
export default class SecurityEvent implements Parcelable {
    public static class: Class<SecurityEvent>;
    public static CREATOR: Creator<any>;
    public constructor();
    public getLogLevel(): number;
    public equals(param0: Object): boolean;
    public getData(): Object;
    public getId(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTag(): number;
    public getTimeNanos(): number;
    public describeContents(): number;
    public hashCode(): number;
}
