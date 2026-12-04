import InterruptibleChannel from '../../../../java/nio/channels/InterruptibleChannel';
import Class from '../../../../java/lang/Class';
import Channel from '../../../../java/nio/channels/Channel';
export default class AbstractInterruptibleChannel implements Channel, InterruptibleChannel {
    public static class: Class<AbstractInterruptibleChannel>;
    protected constructor();
    public isOpen(): boolean;
    protected implCloseChannel(): void;
    protected end(param0: boolean): void;
    protected begin(): void;
    public close(): void;
}
