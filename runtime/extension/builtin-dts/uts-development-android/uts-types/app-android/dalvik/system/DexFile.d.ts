import Enumeration from '../../java/util/Enumeration';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import File from '../../java/io/File';
export default class DexFile {
    public static class: Class<DexFile>;
    public constructor(param0: File);
    public constructor(param0: string);
    public toString(): string;
    protected finalize(): void;
    public entries(): Enumeration<any>;
    public getName(): string;
    public loadClass(param0: string, param1: ClassLoader): Class<any>;
    public close(): void;
    public static isDexOptNeeded(param0: string): boolean;
    public static loadDex(param0: string, param1: string, param2: number): DexFile;
}
