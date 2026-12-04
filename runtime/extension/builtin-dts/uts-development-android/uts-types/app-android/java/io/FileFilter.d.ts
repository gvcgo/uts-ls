import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default interface FileFilter {
    accept(param0: File): boolean;
}
