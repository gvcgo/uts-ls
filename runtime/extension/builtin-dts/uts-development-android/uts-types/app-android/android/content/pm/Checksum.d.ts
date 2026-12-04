import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class Checksum implements Parcelable {
    public static class: Class<Checksum>;
    public static TYPE_WHOLE_SHA1: number;
    public static CREATOR: Creator<any>;
    public static TYPE_PARTIAL_MERKLE_ROOT_1M_SHA512: number;
    public static TYPE_PARTIAL_MERKLE_ROOT_1M_SHA256: number;
    public static TYPE_WHOLE_SHA256: number;
    public static TYPE_WHOLE_SHA512: number;
    public static TYPE_WHOLE_MERKLE_ROOT_4K_SHA256: number;
    public static TYPE_WHOLE_MD5: number;
    public constructor(param0: number, param1: number[]);
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getType(): number;
    public getValue(): number[];
}
