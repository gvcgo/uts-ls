import SelectorProvider from '../../../../java/nio/channels/spi/SelectorProvider';
import WritableByteChannel from '../../../../java/nio/channels/WritableByteChannel';
import Class from '../../../../java/lang/Class';
import AbstractSelectableChannel from '../../../../java/nio/channels/spi/AbstractSelectableChannel';
import GatheringByteChannel from '../../../../java/nio/channels/GatheringByteChannel';
export default class SinkChannel extends AbstractSelectableChannel implements WritableByteChannel, GatheringByteChannel {
    public static class: Class<SinkChannel>;
    protected constructor(param0: SelectorProvider);
    public validOps(): number;
}
