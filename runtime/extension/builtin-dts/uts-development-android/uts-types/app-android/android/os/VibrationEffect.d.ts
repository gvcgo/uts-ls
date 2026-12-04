import Parcelable from '../../android/os/Parcelable';
import Creator from '../../android/os/Parcelable/Creator';
import Class from '../../java/lang/Class';
import Composition from '../../android/os/VibrationEffect/Composition';
export default class VibrationEffect implements Parcelable {
    public static class: Class<VibrationEffect>;
    public static CREATOR: Creator<any>;
    public static EFFECT_TICK: number;
    public static EFFECT_CLICK: number;
    public static EFFECT_DOUBLE_CLICK: number;
    public static EFFECT_HEAVY_CLICK: number;
    public static DEFAULT_AMPLITUDE: number;
    static Composition: typeof Composition;
    public constructor();
    public describeContents(): number;
    public static createWaveform(param0: number[], param1: number[], param2: number): VibrationEffect;
    public static createWaveform(param0: number[], param1: number): VibrationEffect;
    public static startComposition(): Composition;
    public static createOneShot(param0: number, param1: number): VibrationEffect;
    public static createPredefined(param0: number): VibrationEffect;
}
