import FileSystemException from '../../../java/nio/file/FileSystemException';
import Class from '../../../java/lang/Class';
export default class FileAlreadyExistsException extends FileSystemException {
    public static class: Class<FileAlreadyExistsException>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: string);
}
