import FileAttributeView from '../../../java/nio/file/attribute/FileAttributeView';
import Set from '../../../java/util/Set';
import FileAttribute from '../../../java/nio/file/attribute/FileAttribute';
import SeekableByteChannel from '../../../java/nio/channels/SeekableByteChannel';
import { LinkOption } from '../../../java/nio/file/LinkOption';
import DirectoryStream from '../../../java/nio/file/DirectoryStream';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface SecureDirectoryStream<T> extends DirectoryStream {
    newByteChannel(param0: Object, param1: Set<any>, param2: FileAttribute<any>[]): SeekableByteChannel;
    deleteFile(param0: Object): void;
    getFileAttributeView<V>(param0: Class<any>): FileAttributeView;
    newDirectoryStream(param0: Object, param1: LinkOption[]): SecureDirectoryStream<any>;
    deleteDirectory(param0: Object): void;
    move(param0: Object, param1: SecureDirectoryStream<any>, param2: Object): void;
    getFileAttributeView<V>(param0: Object, param1: Class<any>, param2: LinkOption[]): FileAttributeView;
}
