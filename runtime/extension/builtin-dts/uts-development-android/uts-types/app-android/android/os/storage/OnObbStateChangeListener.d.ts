import Class from '../../../java/lang/Class';
export default class OnObbStateChangeListener {
    public static class: Class<OnObbStateChangeListener>;
    public static ERROR_NOT_MOUNTED: number;
    public static ERROR_COULD_NOT_UNMOUNT: number;
    public static ERROR_PERMISSION_DENIED: number;
    public static UNMOUNTED: number;
    public static ERROR_ALREADY_MOUNTED: number;
    public static ERROR_COULD_NOT_MOUNT: number;
    public static ERROR_INTERNAL: number;
    public static MOUNTED: number;
    public constructor();
    public onObbStateChange(param0: string, param1: number): void;
}
