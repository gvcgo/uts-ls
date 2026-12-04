import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class LoudnessEnhancer extends AudioEffect {
    public static class: Class<LoudnessEnhancer>;
    public static PARAM_TARGET_GAIN_MB: number;
    public constructor(param0: number);
    public setTargetGain(param0: number): void;
    public getTargetGain(): number;
}
