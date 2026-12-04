import Context from '../../android/content/Context';
import SurfacePackage from '../../android/view/SurfaceControlViewHost/SurfacePackage';
import Display from '../../android/view/Display';
import View from '../../android/view/View';
import Class from '../../java/lang/Class';
import IBinder from '../../android/os/IBinder';
export default class SurfaceControlViewHost {
    public static class: Class<SurfaceControlViewHost>;
    static SurfacePackage: typeof SurfacePackage;
    public constructor(param0: Context, param1: Display, param2: IBinder);
    public getView(): View;
    public setView(param0: View, param1: number, param2: number): void;
    protected finalize(): void;
    public relayout(param0: number, param1: number): void;
    public getSurfacePackage(): SurfacePackage;
    public release(): void;
}
