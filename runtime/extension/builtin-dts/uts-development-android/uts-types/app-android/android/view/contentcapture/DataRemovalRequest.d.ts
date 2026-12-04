import List from '../../../java/util/List';
import Parcelable from '../../../android/os/Parcelable';
import Builder from '../../../android/view/contentcapture/DataRemovalRequest/Builder';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class DataRemovalRequest implements Parcelable {
    public static class: Class<DataRemovalRequest>;
    public static CREATOR: Creator<any>;
    public static FLAG_IS_PREFIX: number;
    static Builder: typeof Builder;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getLocusIdRequests(): List<any>;
    public isForEverything(): boolean;
    public describeContents(): number;
    public getPackageName(): string;
}
