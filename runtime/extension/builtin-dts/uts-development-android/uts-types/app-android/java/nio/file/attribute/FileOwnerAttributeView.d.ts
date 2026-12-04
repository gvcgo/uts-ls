import UserPrincipal from '../../../../java/nio/file/attribute/UserPrincipal';
import FileAttributeView from '../../../../java/nio/file/attribute/FileAttributeView';
import Class from '../../../../java/lang/Class';
export default interface FileOwnerAttributeView extends FileAttributeView {
    getOwner(): UserPrincipal;
    name(): string;
    setOwner(param0: UserPrincipal): void;
}
