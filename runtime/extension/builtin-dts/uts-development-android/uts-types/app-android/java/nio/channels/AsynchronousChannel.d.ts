import Class from '../../../java/lang/Class';
import Channel from '../../../java/nio/channels/Channel';
export default interface AsynchronousChannel extends Channel {
    close(): void;
}
