import BaseSavedState from '../../../android/view/View/BaseSavedState';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class SavedState extends BaseSavedState {
    public static class: Class<SavedState>;
    public static CREATOR: Creator<any>;
    public constructor();
    public toString(): string;
    public writeToParcel(param0: Parcel, param1: number): void;
}
