import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class AcousticEchoCanceler extends AudioEffect {
    public static class: Class<AcousticEchoCanceler>;
    public static create(param0: number): AcousticEchoCanceler;
    public static isAvailable(): boolean;
}
