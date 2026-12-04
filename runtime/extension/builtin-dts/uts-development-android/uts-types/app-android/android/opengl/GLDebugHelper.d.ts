import GL from '../../javax/microedition/khronos/opengles/GL';
import EGL from '../../javax/microedition/khronos/egl/EGL';
import Writer from '../../java/io/Writer';
import Class from '../../java/lang/Class';
export default class GLDebugHelper {
    public static class: Class<GLDebugHelper>;
    public static CONFIG_CHECK_THREAD: number;
    public static ERROR_WRONG_THREAD: number;
    public static CONFIG_CHECK_GL_ERROR: number;
    public static CONFIG_LOG_ARGUMENT_NAMES: number;
    public constructor();
    public static wrap(param0: GL, param1: number, param2: Writer): GL;
    public static wrap(param0: EGL, param1: number, param2: Writer): EGL;
}
