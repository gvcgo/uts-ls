import Class from '../../java/lang/Class';
import Sensor from '../../android/hardware/Sensor';
import Channel from '../../java/nio/channels/Channel';
export default class SensorDirectChannel implements Channel {
    public static class: Class<SensorDirectChannel>;
    public static TYPE_MEMORY_FILE: number;
    public static RATE_VERY_FAST: number;
    public static RATE_FAST: number;
    public static RATE_NORMAL: number;
    public static TYPE_HARDWARE_BUFFER: number;
    public static RATE_STOP: number;
    public constructor();
    public isOpen(): boolean;
    protected finalize(): void;
    public configure(param0: Sensor, param1: number): number;
    public close(): void;
}
