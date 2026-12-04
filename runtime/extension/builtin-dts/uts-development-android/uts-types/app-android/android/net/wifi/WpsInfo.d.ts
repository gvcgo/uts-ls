import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class WpsInfo implements Parcelable {
    public static class: Class<WpsInfo>;
    public setup: number;
    public pin: string;
    public BSSID: string;
    public static INVALID: number;
    public static DISPLAY: number;
    public static CREATOR: Creator<any>;
    public static PBC: number;
    public static LABEL: number;
    public static KEYPAD: number;
    public constructor(param0: WpsInfo);
    public constructor();
    public toString(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
