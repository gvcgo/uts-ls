import CombinedVibration from '../../../android/os/CombinedVibration';
import VibrationEffect from '../../../android/os/VibrationEffect';
import Class from '../../../java/lang/Class';
export default class ParallelCombination {
    public static class: Class<ParallelCombination>;
    public constructor();
    public combine(): CombinedVibration;
    public addVibrator(param0: number, param1: VibrationEffect): ParallelCombination;
}
