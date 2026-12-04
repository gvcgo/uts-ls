import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import Parcel from '../../android/os/Parcel';
export default class AbsSavedState implements Parcelable {
    public static class: Class<AbsSavedState>;
    public static EMPTY_STATE: AbsSavedState;
    public static CREATOR: Creator<any>;
    protected constructor(param0: Parcelable);
    protected constructor(param0: Parcel);
    protected constructor(param0: Parcel, param1: ClassLoader);
    public writeToParcel(param0: Parcel, param1: number): void;
    public getSuperState(): Parcelable;
    public describeContents(): number;
}
