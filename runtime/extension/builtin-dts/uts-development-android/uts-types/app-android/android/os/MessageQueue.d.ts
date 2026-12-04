import OnFileDescriptorEventListener from '../../android/os/MessageQueue/OnFileDescriptorEventListener';
import IdleHandler from '../../android/os/MessageQueue/IdleHandler';
import FileDescriptor from '../../java/io/FileDescriptor';
import Class from '../../java/lang/Class';
export default class MessageQueue {
    public static class: Class<MessageQueue>;
    static IdleHandler: typeof IdleHandler;
    static OnFileDescriptorEventListener: typeof OnFileDescriptorEventListener;
    public constructor();
    protected finalize(): void;
    public removeIdleHandler(param0: IdleHandler): void;
    public removeOnFileDescriptorEventListener(param0: FileDescriptor): void;
    public isIdle(): boolean;
    public addOnFileDescriptorEventListener(param0: FileDescriptor, param1: number, param2: OnFileDescriptorEventListener): void;
    public addIdleHandler(param0: IdleHandler): void;
}
