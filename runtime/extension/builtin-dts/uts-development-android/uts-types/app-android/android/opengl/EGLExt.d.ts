import EGLSurface from '../../android/opengl/EGLSurface';
import EGLDisplay from '../../android/opengl/EGLDisplay';
import Class from '../../java/lang/Class';
export default class EGLExt {
    public static class: Class<EGLExt>;
    public static EGL_OPENGL_ES3_BIT_KHR: number;
    public static EGL_CONTEXT_MAJOR_VERSION_KHR: number;
    public static EGL_RECORDABLE_ANDROID: number;
    public static EGL_CONTEXT_FLAGS_KHR: number;
    public static EGL_CONTEXT_MINOR_VERSION_KHR: number;
    public constructor();
    public static eglPresentationTimeANDROID(param0: EGLDisplay, param1: EGLSurface, param2: number): boolean;
}
