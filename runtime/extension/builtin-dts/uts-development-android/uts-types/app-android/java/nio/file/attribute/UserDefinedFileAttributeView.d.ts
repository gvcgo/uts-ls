import List from '../../../../java/util/List';
import FileAttributeView from '../../../../java/nio/file/attribute/FileAttributeView';
import Class from '../../../../java/lang/Class';
import ByteBuffer from '../../../../java/nio/ByteBuffer';
export default interface UserDefinedFileAttributeView extends FileAttributeView {
    size(param0: string): number;
    read(param0: string, param1: ByteBuffer): number;
    name(): string;
    delete(param0: string): void;
    list(): List<any>;
    write(param0: string, param1: ByteBuffer): number;
}
