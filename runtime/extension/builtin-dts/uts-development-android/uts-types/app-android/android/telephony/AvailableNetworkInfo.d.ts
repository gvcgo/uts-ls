import List from '../../java/util/List';
import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default class AvailableNetworkInfo implements Parcelable {
    public static class: Class<AvailableNetworkInfo>;
    public static CREATOR: Creator<any>;
    public static PRIORITY_HIGH: number;
    public static PRIORITY_MED: number;
    public static PRIORITY_LOW: number;
    public constructor(param0: number, param1: number, param2: List<any>, param3: List<any>);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getMccMncs(): List<any>;
    public getBands(): List<any>;
    public getPriority(): number;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSubId(): number;
    public hashCode(): number;
}
