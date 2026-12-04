import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
import InputStreamReader from '../../java/io/InputStreamReader';
import File from '../../java/io/File';
export default class FileReader extends InputStreamReader {
    public static class: Class<FileReader>;
    public constructor(param0: FileDescriptor);
    public constructor(param0: File);
    public constructor(param0: string);
}
