import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
export default class NoiseSuppressor extends AudioEffect {
    public static class: Class<NoiseSuppressor>;
    public static create(param0: number): NoiseSuppressor;
    public static isAvailable(): boolean;
}
