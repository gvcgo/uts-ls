import Class from '../../../java/lang/Class';
import IOException from '../../../java/io/IOException';
export default class FileSystemException extends IOException {
    public static class: Class<FileSystemException>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string, param2: string);
    public getOtherFile(): string;
    public getReason(): string;
    public getMessage(): string;
    public getFile(): string;
}
