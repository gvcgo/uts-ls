import Parcelable from '../../android/os/Parcelable';
import VibrationEffect from '../../android/os/VibrationEffect';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import ParallelCombination from '../../android/os/CombinedVibration/ParallelCombination';
export default class CombinedVibration implements Parcelable {
    public static class: Class<CombinedVibration>;
    public static CREATOR: Creator<any>;
    static ParallelCombination: typeof ParallelCombination;
    public constructor();
    public describeContents(): number;
    public static createParallel(param0: VibrationEffect): CombinedVibration;
    public static startParallel(): ParallelCombination;
}
