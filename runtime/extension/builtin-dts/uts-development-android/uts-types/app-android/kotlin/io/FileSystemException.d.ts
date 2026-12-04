import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../java/lang/Class';
import IOException from '../../java/io/IOException';
import File from '../../java/io/File';
export default class FileSystemException extends IOException {
    public static class: Class<FileSystemException>;
    public constructor(param0: File, param1: File | undefined, param2: string);
    public constructor(param0: File, param1: File, param2: string, param3: number, param4: DefaultConstructorMarker);
    public getOther(): File | undefined;
    public getReason(): string;
    public getFile(): File;
}
