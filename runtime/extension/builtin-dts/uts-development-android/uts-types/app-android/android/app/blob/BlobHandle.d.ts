import Parcelable from '../../../android/os/Parcelable';
import CharSequence from '../../../java/lang/CharSequence';
import Creator from '../../../android/os/Parcelable/Creator';
import Parcel from '../../../android/os/Parcel';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class BlobHandle implements Parcelable {
    public static class: Class<BlobHandle>;
    public static CREATOR: Creator<any>;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getExpiryTimeMillis(): number;
    public getLabel(): CharSequence;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getTag(): string;
    public getSha256Digest(): number[];
    public describeContents(): number;
    public hashCode(): number;
    public static createWithSha256(param0: number[], param1: CharSequence, param2: number, param3: string): BlobHandle;
}
