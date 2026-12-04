import Parcelable from '../../../android/os/Parcelable';
import Creator from '../../../android/os/Parcelable/Creator';
import Class from '../../../java/lang/Class';
import Parcel from '../../../android/os/Parcel';
import ArrayList from '../../../java/util/ArrayList';
import BackStackState from '../../../androidx/fragment/app/BackStackState';
export default class FragmentManagerState implements Parcelable {
    public static class: Class<FragmentManagerState>;
    public mActive: ArrayList<any>;
    public mResults: ArrayList<any>;
    public mAdded: ArrayList<any>;
    public mResultKeys: ArrayList<any>;
    public mBackStackIndex: number;
    public mBackStack: BackStackState[];
    public mPrimaryNavActiveWho: string;
    public mLaunchedFragments: ArrayList<any>;
    public static CREATOR: Creator<any>;
    public constructor(param0: Parcel);
    public constructor();
    public describeContents(): number;
    public writeToParcel(param0: Parcel, param1: number): void;
}
