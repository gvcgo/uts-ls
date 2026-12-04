import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AsyncNotedAppOp implements Parcelable {
    public static class: Class<AsyncNotedAppOp>;
    public static CREATOR: Creator<any>;
    public constructor();
    public equals(param0: Object): boolean;
    public getOp(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAttributionTag(): string;
    public getTime(): number;
    public getMessage(): string;
    public describeContents(): number;
    public getNotingUid(): number;
    public hashCode(): number;
}
