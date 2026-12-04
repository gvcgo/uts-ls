import Session from '../../android/os/PerformanceHintManager/Session';
import Class from '../../java/lang/Class';
export default class PerformanceHintManager {
    public static class: Class<PerformanceHintManager>;
    static Session: typeof Session;
    public constructor();
    public getPreferredUpdateRateNanos(): number;
    public createHintSession(param0: number[], param1: number): Session;
}
