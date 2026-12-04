import Class from '../../../java/lang/Class';
import Object from '../../../java/lang/Object';
import FileStoreAttributeView from '../../../java/nio/file/attribute/FileStoreAttributeView';
export default class FileStore {
    public static class: Class<FileStore>;
    protected constructor();
    public isReadOnly(): boolean;
    public supportsFileAttributeView(param0: Class<any>): boolean;
    public name(): string;
    public getUnallocatedSpace(): number;
    public type(): string;
    public getTotalSpace(): number;
    public getFileStoreAttributeView<V>(param0: Class<any>): FileStoreAttributeView;
    public getAttribute(param0: string): Object;
    public getUsableSpace(): number;
    public supportsFileAttributeView(param0: string): boolean;
}
