import FileDescriptor from '../../../java/io/FileDescriptor';
import Class from '../../../java/lang/Class';
import AutoCloseable from '../../../java/lang/AutoCloseable';
export default class UdpEncapsulationSocket implements AutoCloseable {
    public static class: Class<UdpEncapsulationSocket>;
    public getFileDescriptor(): FileDescriptor;
    public toString(): string;
    public getPort(): number;
    protected finalize(): void;
    public close(): void;
}
