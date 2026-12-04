import Class from '../../../../java/lang/Class';
import File from '../../../../java/io/File';
export default interface ExcludeFileFilter {
    isExcluded(param0: File): boolean;
}
