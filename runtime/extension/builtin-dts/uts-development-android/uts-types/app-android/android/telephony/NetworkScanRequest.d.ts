import RadioAccessSpecifier from '../../android/telephony/RadioAccessSpecifier';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
import ArrayList from '../../java/util/ArrayList';
export default class NetworkScanRequest implements Parcelable {
    public static class: Class<NetworkScanRequest>;
    public static CREATOR: Creator<any>;
    public static SCAN_TYPE_ONE_SHOT: number;
    public static SCAN_TYPE_PERIODIC: number;
    public constructor(param0: number, param1: RadioAccessSpecifier[], param2: number, param3: number, param4: boolean, param5: number, param6: ArrayList<any>);
    public getIncrementalResultsPeriodicity(): number;
    public equals(param0: Object): boolean;
    public getSearchPeriodicity(): number;
    public getScanType(): number;
    public getSpecifiers(): RadioAccessSpecifier[];
    public describeContents(): number;
    public getMaxSearchTime(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getPlmns(): ArrayList<any>;
    public getIncrementalResults(): boolean;
    public hashCode(): number;
}
