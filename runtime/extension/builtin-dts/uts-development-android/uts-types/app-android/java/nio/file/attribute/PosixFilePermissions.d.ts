import Set from '../../../../java/util/Set';
import FileAttribute from '../../../../java/nio/file/attribute/FileAttribute';
import Class from '../../../../java/lang/Class';
export default class PosixFilePermissions {
    public static class: Class<PosixFilePermissions>;
    public static toString(param0: Set<any>): string;
    public static fromString(param0: string): Set<any>;
    public static asFileAttribute(param0: Set<any>): FileAttribute<any>;
}
