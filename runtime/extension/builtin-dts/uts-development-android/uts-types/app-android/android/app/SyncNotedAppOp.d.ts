import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class SyncNotedAppOp implements Parcelable {
    public static class: Class<SyncNotedAppOp>;
    public static CREATOR: Creator<any>;
    public constructor(param0: number, param1: string);
    public equals(param0: Object): boolean;
    public getOp(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getAttributionTag(): string;
    public describeContents(): number;
    public hashCode(): number;
}
