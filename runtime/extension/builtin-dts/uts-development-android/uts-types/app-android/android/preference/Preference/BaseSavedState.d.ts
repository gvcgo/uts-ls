import Parcelable from '../../../android/os/Parcelable';
import AbsSavedState from '../../../android/view/AbsSavedState';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class BaseSavedState extends AbsSavedState {
    public static class: Class<BaseSavedState>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcelable);
    public constructor(param0: Parcel);
}
