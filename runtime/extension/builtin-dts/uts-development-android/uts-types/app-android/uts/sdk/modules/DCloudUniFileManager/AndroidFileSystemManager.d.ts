import ReadFileOptions from '../../../../uts/sdk/modules/DCloudUniFileManager/ReadFileOptions';
import WriteFileOptions from '../../../../uts/sdk/modules/DCloudUniFileManager/WriteFileOptions';
import Class from '../../../../java/lang/Class';
import FileSystemManager from '../../../../uts/sdk/modules/DCloudUniFileManager/FileSystemManager';
export default class AndroidFileSystemManager implements FileSystemManager {
    public static class: Class<AndroidFileSystemManager>;
    public constructor();
    public writeFile(param0: WriteFileOptions): void;
    public readFile(param0: ReadFileOptions): void;
}
