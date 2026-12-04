import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import UUID from '../../java/util/UUID';
import Parcel from '../../android/os/Parcel';
export default class ParcelUuid implements Parcelable {
    public static class: Class<ParcelUuid>;
    public static CREATOR: Creator<any>;
    public constructor(param0: UUID);
    public toString(): string;
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getUuid(): UUID;
    public describeContents(): number;
    public hashCode(): number;
    public static fromString(param0: string): ParcelUuid;
}
