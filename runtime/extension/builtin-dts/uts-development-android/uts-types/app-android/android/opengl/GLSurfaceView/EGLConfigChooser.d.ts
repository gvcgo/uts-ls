import EGL10 from '../../../javax/microedition/khronos/egl/EGL10';
import EGLConfig from '../../../javax/microedition/khronos/egl/EGLConfig';
import EGLDisplay from '../../../javax/microedition/khronos/egl/EGLDisplay';
import Class from '../../../java/lang/Class';
export default interface EGLConfigChooser {
    chooseConfig(param0: EGL10, param1: EGLDisplay): EGLConfig;
}
