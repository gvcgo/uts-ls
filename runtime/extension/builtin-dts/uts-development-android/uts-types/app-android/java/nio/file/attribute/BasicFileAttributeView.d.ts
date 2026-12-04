import FileAttributeView from '../../../../java/nio/file/attribute/FileAttributeView';
import FileTime from '../../../../java/nio/file/attribute/FileTime';
import Class from '../../../../java/lang/Class';
import BasicFileAttributes from '../../../../java/nio/file/attribute/BasicFileAttributes';
export default interface BasicFileAttributeView extends FileAttributeView {
    setTimes(param0: FileTime, param1: FileTime, param2: FileTime): void;
    name(): string;
    readAttributes(): BasicFileAttributes;
}
