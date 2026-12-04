import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import LocusId from '../../../android/content/LocusId';
import Parcel from '../../../android/os/Parcel';
export default class DataShareRequest implements Parcelable {
    public static class: Class<DataShareRequest>;
    public static CREATOR: Creator<any>;
    public constructor(param0: LocusId, param1: string);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getLocusId(): LocusId;
    public getMimeType(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public getPackageName(): string;
    public hashCode(): number;
}
