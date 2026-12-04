import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
import Parcel from '../../../../android/os/Parcel';
export default class SavedState extends androidx.customview.view.AbsSavedState {
    public static class: Class<SavedState>;
    public position: number;
    public loader: ClassLoader;
    public adapterState: Parcelable;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcelable);
    public constructor(param0: Parcel, param1: ClassLoader);
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
}
