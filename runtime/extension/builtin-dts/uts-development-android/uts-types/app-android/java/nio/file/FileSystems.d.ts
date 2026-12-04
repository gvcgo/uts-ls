import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
import URI from '../../../java/net/URI';
import ClassLoader from '../../../java/lang/ClassLoader';
import FileSystem from '../../../java/nio/file/FileSystem';
import Path from '../../../java/nio/file/Path';
export default class FileSystems {
    public static class: Class<FileSystems>;
    public static newFileSystem(param0: URI, param1: Map<any, any>, param2: ClassLoader): FileSystem;
    public static getFileSystem(param0: URI): FileSystem;
    public static getDefault(): FileSystem;
    public static newFileSystem(param0: URI, param1: Map<any, any>): FileSystem;
    public static newFileSystem(param0: Path, param1: ClassLoader): FileSystem;
}
