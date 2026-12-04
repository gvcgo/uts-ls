import SinkChannel from '../../../java/nio/channels/Pipe/SinkChannel';
import Class from '../../../java/lang/Class';
import SourceChannel from '../../../java/nio/channels/Pipe/SourceChannel';
export default class Pipe {
    public static class: Class<Pipe>;
    static SourceChannel: typeof SourceChannel;
    static SinkChannel: typeof SinkChannel;
    protected constructor();
    public sink(): SinkChannel;
    public source(): SourceChannel;
    public static open(): Pipe;
}
