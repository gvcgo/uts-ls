import Class from '../../../java/lang/Class';
import SurfaceHolder from '../../../android/view/SurfaceHolder';
import Runnable from '../../../java/lang/Runnable';
import Callback from '../../../android/view/SurfaceHolder/Callback';
export default interface Callback2 extends Callback {
    surfaceRedrawNeededAsync(param0: SurfaceHolder, param1: Runnable): void;
    surfaceRedrawNeeded(param0: SurfaceHolder): void;
}
