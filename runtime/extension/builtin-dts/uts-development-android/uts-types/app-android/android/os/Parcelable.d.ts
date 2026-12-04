import ClassLoaderCreator from '../../android/os/Parcelable/ClassLoaderCreator';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Parcel from '../../android/os/Parcel';
export default interface Parcelable {
    static CONTENTS_FILE_DESCRIPTOR: number;
    static PARCELABLE_WRITE_RETURN_VALUE: number;
    static ClassLoaderCreator: typeof ClassLoaderCreator;
    static Creator: typeof Creator;
    writeToParcel(param0: Parcel, param1: number): void;
    describeContents(): number;
}
