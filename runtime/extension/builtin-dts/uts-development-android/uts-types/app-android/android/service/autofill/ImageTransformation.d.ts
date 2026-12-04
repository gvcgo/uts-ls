import Builder from '../../../android/service/autofill/ImageTransformation/Builder';
import Transformation from '../../../android/service/autofill/Transformation';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class ImageTransformation implements Transformation, Parcelable {
    public static class: Class<ImageTransformation>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
