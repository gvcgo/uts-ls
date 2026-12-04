import Configuration from '../../android/media/VolumeShaper/Configuration';
import Class from '../../java/lang/Class';
import AutoCloseable from '../../java/lang/AutoCloseable';
import Operation from '../../android/media/VolumeShaper/Operation';
export default class VolumeShaper implements AutoCloseable {
    public static class: Class<VolumeShaper>;
    static Configuration: typeof Configuration;
    static Operation: typeof Operation;
    public constructor();
    public apply(param0: Operation): void;
    protected finalize(): void;
    public replace(param0: Configuration, param1: Operation, param2: boolean): void;
    public getVolume(): number;
    public close(): void;
}
