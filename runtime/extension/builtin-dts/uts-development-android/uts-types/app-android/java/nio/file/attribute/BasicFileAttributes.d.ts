import FileTime from '../../../../java/nio/file/attribute/FileTime';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default interface BasicFileAttributes {
    lastModifiedTime(): FileTime;
    lastAccessTime(): FileTime;
    size(): number;
    isRegularFile(): boolean;
    fileKey(): Object;
    isDirectory(): boolean;
    isSymbolicLink(): boolean;
    isOther(): boolean;
    creationTime(): FileTime;
}
