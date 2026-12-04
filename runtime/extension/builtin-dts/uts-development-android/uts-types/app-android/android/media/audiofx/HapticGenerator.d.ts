import AudioEffect from '../../../android/media/audiofx/AudioEffect';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class HapticGenerator extends AudioEffect implements AutoCloseable {
    public static class: Class<HapticGenerator>;
    public setEnabled(param0: boolean): number;
    public release(): void;
    public close(): void;
    public static create(param0: number): HapticGenerator;
    public static isAvailable(): boolean;
}
