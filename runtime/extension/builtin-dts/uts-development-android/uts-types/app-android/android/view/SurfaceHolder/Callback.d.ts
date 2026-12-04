import Class from '../../../java/lang/Class';
import SurfaceHolder from '../../../android/view/SurfaceHolder';
export default interface Callback {
    surfaceDestroyed(param0: SurfaceHolder): void;
    surfaceCreated(param0: SurfaceHolder): void;
    surfaceChanged(param0: SurfaceHolder, param1: number, param2: number, param3: number): void;
}
