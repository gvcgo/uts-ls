import FileSystemException from '../../kotlin/io/FileSystemException';
import DefaultConstructorMarker from '../../kotlin/jvm/internal/DefaultConstructorMarker';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class AccessDeniedException extends FileSystemException {
    public static class: Class<AccessDeniedException>;
    public constructor(param0: File, param1: File | undefined, param2: string);
    public constructor(param0: File, param1: File, param2: string, param3: number, param4: DefaultConstructorMarker);
}
