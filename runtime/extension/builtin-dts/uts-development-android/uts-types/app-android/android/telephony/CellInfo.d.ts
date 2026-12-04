import Parcelable from '../../android/os/Parcelable';
import CellIdentity from '../../android/telephony/CellIdentity';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CellSignalStrength from '../../android/telephony/CellSignalStrength';
export default class CellInfo implements Parcelable {
    public static class: Class<CellInfo>;
    public static CREATOR: Creator<any>;
    public static CONNECTION_NONE: number;
    public static CONNECTION_UNKNOWN: number;
    public static CONNECTION_SECONDARY_SERVING: number;
    public static CONNECTION_PRIMARY_SERVING: number;
    public static UNAVAILABLE: number;
    public static UNAVAILABLE_LONG: number;
    public constructor();
    public toString(): string;
    public getTimestampMillis(): number;
    public equals(param0: Object): boolean;
    public getCellConnectionStatus(): number;
    public isRegistered(): boolean;
    public getCellIdentity(): CellIdentity;
    public describeContents(): number;
    public getCellSignalStrength(): CellSignalStrength;
    public getTimeStamp(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public hashCode(): number;
}
