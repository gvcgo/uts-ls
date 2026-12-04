import Parcelable from '../../../android/os/Parcelable';
import Object from '../../../java/lang/Object';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import LocusId from '../../../android/content/LocusId';
import Parcel from '../../../android/os/Parcel';
export default class ContentCaptureCondition implements Parcelable {
    public static class: Class<ContentCaptureCondition>;
    public static CREATOR: Creator<any>;
    public static FLAG_IS_REGEX: number;
    public constructor(param0: LocusId, param1: number);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getLocusId(): LocusId;
    public getFlags(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
    public hashCode(): number;
}
