import Parcelable from '../../../android/os/Parcelable';
import ClassLoaderCreator from '../../../android/os/Parcelable/ClassLoaderCreator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SavedState implements Parcelable {
    public static class: Class<SavedState>;
    public static CREATOR: ClassLoaderCreator<any>;
    public constructor();
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
