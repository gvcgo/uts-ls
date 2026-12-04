import Class from '../../../../../java/lang/Class';
import File from '../../../../../java/io/File';
export default interface DiscCacheAware {
    get(param0: string): File;
    clear(): void;
    put(param0: string, param1: File): void;
}
