import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class NeighboringCellInfo implements Parcelable {
    public static class: Class<NeighboringCellInfo>;
    public static CREATOR: Creator<any>;
    public static UNKNOWN_RSSI: number;
    public static UNKNOWN_CID: number;
    public constructor(param0: number, param1: number);
    public constructor(param0: Parcel);
    public constructor(param0: number, param1: string, param2: number);
    public constructor();
    public getNetworkType(): number;
    public toString(): string;
    public getPsc(): number;
    public setRssi(param0: number): void;
    public getRssi(): number;
    public describeContents(): number;
    public getLac(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public setCid(param0: number): void;
    public getCid(): number;
}
