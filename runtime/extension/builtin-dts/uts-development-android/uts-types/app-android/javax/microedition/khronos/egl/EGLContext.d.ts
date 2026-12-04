import GL from '../../../../javax/microedition/khronos/opengles/GL';
import EGL from '../../../../javax/microedition/khronos/egl/EGL';
import Class from '../../../../java/lang/Class';
export default class EGLContext {
    public static class: Class<EGLContext>;
    public constructor();
    public getGL(): GL;
    public static getEGL(): EGL;
}
