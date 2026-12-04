import Builder from '../../android/app/DirectAction/Builder';
import Bundle from '../../android/os/Bundle';
import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Parcel from '../../android/os/Parcel';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import LocusId from '../../android/content/LocusId';
export default class DirectAction implements Parcelable {
    public static class: Class<DirectAction>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public constructor();
    public getId(): string;
    public equals(param0: Object): boolean;
    public getLocusId(): LocusId;
    public getExtras(): Bundle;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
