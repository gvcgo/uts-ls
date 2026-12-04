import CombinedVibration from '../../android/os/CombinedVibration';
import Class from '../../java/lang/Class';
import Vibrator from '../../android/os/Vibrator';
import VibrationAttributes from '../../android/os/VibrationAttributes';
export default class VibratorManager {
    public static class: Class<VibratorManager>;
    public constructor();
    public getDefaultVibrator(): Vibrator;
    public getVibratorIds(): number[];
    public getVibrator(param0: number): Vibrator;
    public vibrate(param0: CombinedVibration, param1: VibrationAttributes): void;
    public vibrate(param0: CombinedVibration): void;
    public cancel(): void;
}
