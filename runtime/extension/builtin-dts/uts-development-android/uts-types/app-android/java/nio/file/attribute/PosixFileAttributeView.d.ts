import PosixFileAttributes from '../../../../java/nio/file/attribute/PosixFileAttributes';
import BasicFileAttributeView from '../../../../java/nio/file/attribute/BasicFileAttributeView';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
import GroupPrincipal from '../../../../java/nio/file/attribute/GroupPrincipal';
import BasicFileAttributes from '../../../../java/nio/file/attribute/BasicFileAttributes';
import FileOwnerAttributeView from '../../../../java/nio/file/attribute/FileOwnerAttributeView';
export default interface PosixFileAttributeView extends BasicFileAttributeView, FileOwnerAttributeView {
    setPermissions(param0: Set<any>): void;
    readAttributes(): PosixFileAttributes;
    setGroup(param0: GroupPrincipal): void;
    name(): string;
    readAttributes(): BasicFileAttributes;
}
