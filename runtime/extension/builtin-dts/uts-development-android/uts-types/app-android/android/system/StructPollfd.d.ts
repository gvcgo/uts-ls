import FileDescriptor from '../../java/io/FileDescriptor';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class StructPollfd {
    public static class: Class<StructPollfd>;
    public userData: Object;
    public fd: FileDescriptor;
    public events: number;
    public revents: number;
    public constructor();
    public toString(): string;
}
