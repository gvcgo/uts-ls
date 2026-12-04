import Label from '../../../../com/alibaba/fastjson/asm/Label';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface MethodVisitor {
    visitMaxs(param0: number, param1: number): void;
    visitIntInsn(param0: number, param1: number): void;
    visitVarInsn(param0: number, param1: number): void;
    visitIincInsn(param0: number, param1: number): void;
    visitMethodInsn(param0: number, param1: string, param2: string, param3: string): void;
    visitEnd(): void;
    visitTypeInsn(param0: number, param1: string): void;
    visitJumpInsn(param0: number, param1: Label): void;
    visitLdcInsn(param0: Object): void;
    visitFieldInsn(param0: number, param1: string, param2: string, param3: string): void;
    visitLabel(param0: Label): void;
    visitInsn(param0: number): void;
}
