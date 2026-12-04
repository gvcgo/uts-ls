import FileDescriptor from '../../java/io/FileDescriptor';
import OutputStreamWriter from '../../java/io/OutputStreamWriter';
import Class from '../../java/lang/Class';
import File from '../../java/io/File';
export default class FileWriter extends OutputStreamWriter {
    public static class: Class<FileWriter>;
    public constructor(param0: File, param1: boolean);
    public constructor(param0: FileDescriptor);
    public constructor(param0: File);
    public constructor(param0: string);
    public constructor(param0: string, param1: boolean);
}
