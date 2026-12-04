import SurfaceTexture from '../../../android/graphics/SurfaceTexture';
import Class from '../../../java/lang/Class';
export default interface SurfaceTextureListener {
    onSurfaceTextureSizeChanged(param0: SurfaceTexture, param1: number, param2: number): void;
    onSurfaceTextureAvailable(param0: SurfaceTexture, param1: number, param2: number): void;
    onSurfaceTextureUpdated(param0: SurfaceTexture): void;
    onSurfaceTextureDestroyed(param0: SurfaceTexture): boolean;
}
