import EGLConfig from '../../../javax/microedition/khronos/egl/EGLConfig';
import GL10 from '../../../javax/microedition/khronos/opengles/GL10';
import Class from '../../../java/lang/Class';
export default interface Renderer {
    onDrawFrame(param0: GL10): void;
    onSurfaceCreated(param0: GL10, param1: EGLConfig): void;
    onSurfaceChanged(param0: GL10, param1: number, param2: number): void;
}
