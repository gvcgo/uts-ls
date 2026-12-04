import BasicFileAttributeView from '../../../../java/nio/file/attribute/BasicFileAttributeView';
import DosFileAttributes from '../../../../java/nio/file/attribute/DosFileAttributes';
import Class from '../../../../java/lang/Class';
import BasicFileAttributes from '../../../../java/nio/file/attribute/BasicFileAttributes';
export default interface DosFileAttributeView extends BasicFileAttributeView {
    readAttributes(): DosFileAttributes;
    setArchive(param0: boolean): void;
    name(): string;
    readAttributes(): BasicFileAttributes;
    setHidden(param0: boolean): void;
    setSystem(param0: boolean): void;
    setReadOnly(param0: boolean): void;
}
