import Bundle from '../../../android/os/Bundle';
import Parcelable from '../../../android/os/Parcelable';
import Fragment from '../../../androidx/fragment/app/Fragment';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
export default class FragmentState implements Parcelable {
    public static class: Class<FragmentState>;
    public mSavedFragmentState: Bundle;
    public mArguments: Bundle;
    public mWho: string;
    public mTag: string;
    public mRemoving: boolean;
    public mMaxLifecycleState: number;
    public mRetainInstance: boolean;
    public mContainerId: number;
    public mDetached: boolean;
    public mFragmentId: number;
    public mClassName: string;
    public mFromLayout: boolean;
    public mHidden: boolean;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor(param0: Fragment);
    public toString(): string;
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
