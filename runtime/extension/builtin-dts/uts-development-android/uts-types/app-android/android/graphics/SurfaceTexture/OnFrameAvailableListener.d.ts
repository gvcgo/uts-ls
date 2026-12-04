import SurfaceTexture from '../../../android/graphics/SurfaceTexture';
import Class from '../../../java/lang/Class';
export default interface OnFrameAvailableListener {
    onFrameAvailable(param0: SurfaceTexture): void;
}
