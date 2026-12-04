import ByteVector from '../../../../com/alibaba/fastjson/asm/ByteVector';
import ClassWriter from '../../../../com/alibaba/fastjson/asm/ClassWriter';
import Class from '../../../../java/lang/Class';
export default class FieldWriter {
    public static class: Class<FieldWriter>;
    public next: FieldWriter;
    public constructor(param0: ClassWriter, param1: number, param2: string, param3: string);
    public getSize(): number;
    public visitEnd(): void;
    public put(param0: ByteVector): void;
}
