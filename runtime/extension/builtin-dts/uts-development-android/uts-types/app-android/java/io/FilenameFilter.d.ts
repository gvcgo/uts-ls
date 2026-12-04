import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default interface FilenameFilter {
    accept(param0: File, param1: string): boolean;
}
