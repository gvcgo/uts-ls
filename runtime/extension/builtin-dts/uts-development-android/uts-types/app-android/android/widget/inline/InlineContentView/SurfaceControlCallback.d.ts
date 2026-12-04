import SurfaceControl from '../../../../android/view/SurfaceControl';
import Class from '../../../../java/lang/Class';
export default interface SurfaceControlCallback {
    onCreated(param0: SurfaceControl): void;
    onDestroyed(param0: SurfaceControl): void;
}
