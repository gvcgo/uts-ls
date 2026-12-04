import Class from '../../../java/lang/Class';
import Channel from '../../../java/nio/channels/Channel';
export default interface InterruptibleChannel extends Channel {
    close(): void;
}
