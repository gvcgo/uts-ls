import Transformation from '../../../android/service/autofill/Transformation';
import Builder from '../../../android/service/autofill/CharSequenceTransformation/Builder';
import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class CharSequenceTransformation implements Transformation, Parcelable {
    public static class: Class<CharSequenceTransformation>;
    public static CREATOR: Creator<any>;
    static Builder: typeof Builder;
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
