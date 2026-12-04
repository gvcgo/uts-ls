import Parcelable from '../../../../android/os/Parcelable';
import Creator from '../../../../android/os/Parcelable/Creator';
import Class from '../../../../java/lang/Class';
import ClassLoader from '../../../../java/lang/ClassLoader';
import Parcel from '../../../../android/os/Parcel';
export default class SavedState extends androidx.customview.view.AbsSavedState {
    public static class: Class<SavedState>;
    public isOverflowOpen: boolean;
    public expandedMenuItemId: number;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcelable);
    public constructor(param0: Parcel);
    public constructor(param0: Parcel, param1: ClassLoader);
    public writeToParcel(param0: Parcel, param1: number): void;
}
