import EGLContext from '../../android/opengl/EGLContext';
import SurfaceTexture from '../../android/graphics/SurfaceTexture';
import OnFrameAvailableListener from '../../android/graphics/SurfaceTexture/OnFrameAvailableListener';
import Surface from '../../android/view/Surface';
import EGLDisplay from '../../android/opengl/EGLDisplay';
import TextureRender from '../../androidtranscoder/engine/TextureRender';
import EGLSurface from '../../android/opengl/EGLSurface';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class OutputSurface implements OnFrameAvailableListener {
    public static class: Class<OutputSurface>;
    public constructor(param0: number, param1: number);
    public constructor();
    public drawImage(): void;
    public release(): void;
    public onFrameAvailable(param0: SurfaceTexture): void;
    public makeCurrent(): void;
    public checkForNewImage(param0: number): boolean;
    public awaitNewImage(): void;
    public getSurface(): Surface;
    public changeFragmentShader(param0: string): void;
}
