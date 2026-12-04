import Service from '../../../android/app/Service';
import Class from '../../../java/lang/Class';
import StopForegroundFlags from '../../../androidx/core/app/ServiceCompat/StopForegroundFlags';
export default class ServiceCompat {
    public static class: Class<ServiceCompat>;
    public static START_STICKY: number;
    public static STOP_FOREGROUND_DETACH: number;
    public static STOP_FOREGROUND_REMOVE: number;
    static StopForegroundFlags: typeof StopForegroundFlags;
    public static stopForeground(param0: Service, param1: number): void;
}
