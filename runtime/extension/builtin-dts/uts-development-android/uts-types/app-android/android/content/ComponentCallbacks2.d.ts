import ComponentCallbacks from '../../android/content/ComponentCallbacks';
import Class from '../../java/lang/Class';
export default interface ComponentCallbacks2 extends ComponentCallbacks {
    static TRIM_MEMORY_RUNNING_LOW: number;
    static TRIM_MEMORY_BACKGROUND: number;
    static TRIM_MEMORY_MODERATE: number;
    static TRIM_MEMORY_COMPLETE: number;
    static TRIM_MEMORY_RUNNING_MODERATE: number;
    static TRIM_MEMORY_RUNNING_CRITICAL: number;
    static TRIM_MEMORY_UI_HIDDEN: number;
    onTrimMemory(param0: number): void;
}
