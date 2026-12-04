import OnThreadViolationListener from '../../android/os/StrictMode/OnThreadViolationListener';
import ThreadPolicy from '../../android/os/StrictMode/ThreadPolicy';
import Class from '../../java/lang/Class';
import VmPolicy from '../../android/os/StrictMode/VmPolicy';
import OnVmViolationListener from '../../android/os/StrictMode/OnVmViolationListener';
export default class StrictMode {
    public static class: Class<StrictMode>;
    static OnThreadViolationListener: typeof OnThreadViolationListener;
    static ThreadPolicy: typeof ThreadPolicy;
    static VmPolicy: typeof VmPolicy;
    static OnVmViolationListener: typeof OnVmViolationListener;
    public static getVmPolicy(): VmPolicy;
    public static allowThreadDiskWrites(): ThreadPolicy;
    public static allowThreadDiskReads(): ThreadPolicy;
    public static getThreadPolicy(): ThreadPolicy;
    public static enableDefaults(): void;
    public static setVmPolicy(param0: VmPolicy): void;
    public static setThreadPolicy(param0: ThreadPolicy): void;
    public static noteSlowCall(param0: string): void;
}
