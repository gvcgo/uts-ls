import VibrationEffect from '../../android/os/VibrationEffect';
import AudioAttributes from '../../android/media/AudioAttributes';
import Class from '../../java/lang/Class';
export default class Vibrator {
    public static class: Class<Vibrator>;
    public static VIBRATION_EFFECT_SUPPORT_UNKNOWN: number;
    public static VIBRATION_EFFECT_SUPPORT_NO: number;
    public static VIBRATION_EFFECT_SUPPORT_YES: number;
    public constructor();
    public vibrate(param0: number[], param1: number): void;
    public vibrate(param0: number, param1: AudioAttributes): void;
    public vibrate(param0: VibrationEffect, param1: AudioAttributes): void;
    public hasAmplitudeControl(): boolean;
    public arePrimitivesSupported(param0: number[]): boolean[];
    public vibrate(param0: number[], param1: number, param2: AudioAttributes): void;
    public areEffectsSupported(param0: number[]): number[];
    public areAllPrimitivesSupported(param0: number[]): boolean;
    public getId(): number;
    public getPrimitiveDurations(param0: number[]): number[];
    public areAllEffectsSupported(param0: number[]): number;
    public hasVibrator(): boolean;
    public cancel(): void;
    public vibrate(param0: number): void;
    public vibrate(param0: VibrationEffect): void;
}
