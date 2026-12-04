import EGL10 from '../../../javax/microedition/khronos/egl/EGL10';
import EGLConfig from '../../../javax/microedition/khronos/egl/EGLConfig';
import EGLDisplay from '../../../javax/microedition/khronos/egl/EGLDisplay';
import Class from '../../../java/lang/Class';
import EGLContext from '../../../javax/microedition/khronos/egl/EGLContext';
export default interface EGLContextFactory {
    destroyContext(param0: EGL10, param1: EGLDisplay, param2: EGLContext): void;
    createContext(param0: EGL10, param1: EGLDisplay, param2: EGLConfig): EGLContext;
}
