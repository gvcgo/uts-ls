import Class from '../../../../java/lang/Class';
import TypeCollector from '../../../../com/alibaba/fastjson/asm/TypeCollector';
import InputStream from '../../../../java/io/InputStream';
export default class ClassReader {
    public static class: Class<ClassReader>;
    public header: number;
    public b: number[];
    public constructor(param0: InputStream, param1: boolean);
    public accept(param0: TypeCollector): void;
}
