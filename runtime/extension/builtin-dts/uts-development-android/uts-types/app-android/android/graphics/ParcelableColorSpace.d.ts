import Parcelable from '../../android/os/Parcelable';
import Object from '../../java/lang/Object';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ColorSpace from '../../android/graphics/ColorSpace';
import Parcel from '../../android/os/Parcel';
export default class ParcelableColorSpace implements Parcelable {
    public static class: Class<ParcelableColorSpace>;
    public static CREATOR: Creator<any>;
    public constructor(param0: ColorSpace);
    public equals(param0: Object): boolean;
    public writeToParcel(param0: Parcel, param1: number): void;
    public getColorSpace(): ColorSpace;
    public describeContents(): number;
    public hashCode(): number;
    public static isParcelable(param0: ColorSpace): boolean;
}
