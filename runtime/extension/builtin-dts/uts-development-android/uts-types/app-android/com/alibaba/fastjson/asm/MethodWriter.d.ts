import ClassWriter from '../../../../com/alibaba/fastjson/asm/ClassWriter';
import ByteVector from '../../../../com/alibaba/fastjson/asm/ByteVector';
import Label from '../../../../com/alibaba/fastjson/asm/Label';
import MethodVisitor from '../../../../com/alibaba/fastjson/asm/MethodVisitor';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class MethodWriter implements MethodVisitor {
    public static class: Class<MethodWriter>;
    public exceptions: number[];
    public cw: ClassWriter;
    public exceptionCount: number;
    public next: MethodWriter;
    public constructor(param0: ClassWriter, param1: number, param2: string, param3: string, param4: string, param5: string[]);
    public visitIntInsn(param0: number, param1: number): void;
    public visitLdcInsn(param0: Object): void;
    public visitFieldInsn(param0: number, param1: string, param2: string, param3: string): void;
    public visitMaxs(param0: number, param1: number): void;
    public getSize(): number;
    public visitIincInsn(param0: number, param1: number): void;
    public visitMethodInsn(param0: number, param1: string, param2: string, param3: string): void;
    public visitEnd(): void;
    public visitTypeInsn(param0: number, param1: string): void;
    public put(param0: ByteVector): void;
    public visitInsn(param0: number): void;
    public visitVarInsn(param0: number, param1: number): void;
    public visitJumpInsn(param0: number, param1: Label): void;
    public visitLabel(param0: Label): void;
}
