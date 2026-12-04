import SelectorProvider from '../../../../java/nio/channels/spi/SelectorProvider';
import ReadableByteChannel from '../../../../java/nio/channels/ReadableByteChannel';
import ScatteringByteChannel from '../../../../java/nio/channels/ScatteringByteChannel';
import Class from '../../../../java/lang/Class';
import AbstractSelectableChannel from '../../../../java/nio/channels/spi/AbstractSelectableChannel';
export default class SourceChannel extends AbstractSelectableChannel implements ReadableByteChannel, ScatteringByteChannel {
    public static class: Class<SourceChannel>;
    protected constructor(param0: SelectorProvider);
    public validOps(): number;
}
