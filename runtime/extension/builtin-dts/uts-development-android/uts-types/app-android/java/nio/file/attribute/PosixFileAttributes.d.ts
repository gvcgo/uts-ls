import UserPrincipal from '../../../../java/nio/file/attribute/UserPrincipal';
import Set from '../../../../java/util/Set';
import Class from '../../../../java/lang/Class';
import GroupPrincipal from '../../../../java/nio/file/attribute/GroupPrincipal';
import BasicFileAttributes from '../../../../java/nio/file/attribute/BasicFileAttributes';
export default interface PosixFileAttributes extends BasicFileAttributes {
    permissions(): Set<any>;
    group(): GroupPrincipal;
    owner(): UserPrincipal;
}
