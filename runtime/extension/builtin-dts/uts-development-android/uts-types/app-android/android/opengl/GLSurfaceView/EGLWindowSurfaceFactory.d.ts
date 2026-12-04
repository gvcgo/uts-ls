import EGLSurface from '../../../javax/microedition/khronos/egl/EGLSurface';
import EGL10 from '../../../javax/microedition/khronos/egl/EGL10';
import EGLConfig from '../../../javax/microedition/khronos/egl/EGLConfig';
import EGLDisplay from '../../../javax/microedition/khronos/egl/EGLDisplay';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface EGLWindowSurfaceFactory {
    destroySurface(param0: EGL10, param1: EGLDisplay, param2: EGLSurface): void;
    createWindowSurface(param0: EGL10, param1: EGLDisplay, param2: EGLConfig, param3: Object): EGLSurface;
}
