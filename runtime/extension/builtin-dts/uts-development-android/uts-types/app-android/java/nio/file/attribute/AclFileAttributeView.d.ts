import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import FileOwnerAttributeView from '../../../../java/nio/file/attribute/FileOwnerAttributeView';
export default interface AclFileAttributeView extends FileOwnerAttributeView {
    name(): string;
    setAcl(param0: List<any>): void;
    getAcl(): List<any>;
}
