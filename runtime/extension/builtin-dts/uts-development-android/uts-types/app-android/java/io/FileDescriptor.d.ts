import Class from '../../java/lang/Class';
export default class FileDescriptor {
    public static class: Class<FileDescriptor>;
    public static out: FileDescriptor;
    public static err: FileDescriptor;
    public static in: FileDescriptor;
    public constructor();
    public sync(): void;
    public valid(): boolean;
}
