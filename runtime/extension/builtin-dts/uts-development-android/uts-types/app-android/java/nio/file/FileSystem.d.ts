import Set from '../../../java/util/Set';
import FileSystemProvider from '../../../java/nio/file/spi/FileSystemProvider';
import Iterable from '../../../java/lang/Iterable';
import WatchService from '../../../java/nio/file/WatchService';
import Closeable from '../../../java/io/Closeable';
import PathMatcher from '../../../java/nio/file/PathMatcher';
import UserPrincipalLookupService from '../../../java/nio/file/attribute/UserPrincipalLookupService';
import Class from '../../../java/lang/Class';
import Path from '../../../java/nio/file/Path';
export default class FileSystem implements Closeable {
    public static class: Class<FileSystem>;
    protected constructor();
    public isReadOnly(): boolean;
    public getFileStores(): Iterable<any>;
    public getUserPrincipalLookupService(): UserPrincipalLookupService;
    public getPathMatcher(param0: string): PathMatcher;
    public close(): void;
    public supportedFileAttributeViews(): Set<any>;
    public getSeparator(): string;
    public isOpen(): boolean;
    public getRootDirectories(): Iterable<any>;
    public getPath(param0: string, param1: string[]): Path;
    public newWatchService(): WatchService;
    public provider(): FileSystemProvider;
}
