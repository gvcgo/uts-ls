import ReadFileOptions from '../../../../uts/sdk/modules/DCloudUniFileManager/ReadFileOptions';
import WriteFileOptions from '../../../../uts/sdk/modules/DCloudUniFileManager/WriteFileOptions';
import Class from '../../../../java/lang/Class';
export default interface FileSystemManager {
    writeFile(param0: WriteFileOptions): void;
    readFile(param0: ReadFileOptions): void;
}
