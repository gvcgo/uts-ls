import Bundle from '../../../../android/os/Bundle';
import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
import Parcel from '../../../../android/os/Parcel';
export default class SavedState implements Parcelable {
    public static class: Class<SavedState>;
    public mState: Bundle;
    public static CREATOR: Creator<any>;
    public constructor(param0: Bundle);
    public constructor(param0: Parcel, param1: ClassLoader);
    public writeToParcel(param0: Parcel, param1: number): void;
    public describeContents(): number;
}
