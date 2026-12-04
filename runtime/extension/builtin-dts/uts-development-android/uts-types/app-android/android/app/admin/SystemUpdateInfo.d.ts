import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SystemUpdateInfo implements Parcelable {
    public static class: Class<SystemUpdateInfo>;
    public static SECURITY_PATCH_STATE_TRUE: number;
    public static CREATOR: Creator<any>;
    public static SECURITY_PATCH_STATE_UNKNOWN: number;
    public static SECURITY_PATCH_STATE_FALSE: number;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getReceivedTime(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSecurityPatchState(): number;
    public describeContents(): number;
    public hashCode(): number;
}
