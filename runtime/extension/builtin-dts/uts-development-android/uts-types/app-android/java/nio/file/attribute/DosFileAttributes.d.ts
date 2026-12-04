import Class from '../../../../java/lang/Class';
import BasicFileAttributes from '../../../../java/nio/file/attribute/BasicFileAttributes';
export default interface DosFileAttributes extends BasicFileAttributes {
    isReadOnly(): boolean;
    isHidden(): boolean;
    isArchive(): boolean;
    isSystem(): boolean;
}
