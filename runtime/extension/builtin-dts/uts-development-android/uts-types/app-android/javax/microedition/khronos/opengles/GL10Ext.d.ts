import GL from '../../../../javax/microedition/khronos/opengles/GL';
import IntBuffer from '../../../../java/nio/IntBuffer';
import Class from '../../../../java/lang/Class';
export default interface GL10Ext extends GL {
    glQueryMatrixxOES(param0: IntBuffer, param1: IntBuffer): number;
    glQueryMatrixxOES(param0: number[], param1: number, param2: number[], param3: number): number;
}
