import SelectorProvider from '../../../java/nio/channels/spi/SelectorProvider';
import SelectionKey from '../../../java/nio/channels/SelectionKey';
import Selector from '../../../java/nio/channels/Selector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import AbstractInterruptibleChannel from '../../../java/nio/channels/spi/AbstractInterruptibleChannel';
import Channel from '../../../java/nio/channels/Channel';
export default class SelectableChannel extends AbstractInterruptibleChannel implements Channel {
    public static class: Class<SelectableChannel>;
    protected constructor();
    public validOps(): number;
    public keyFor(param0: Selector): SelectionKey;
    public register(param0: Selector, param1: number): SelectionKey;
    public provider(): SelectorProvider;
    public isBlocking(): boolean;
    public blockingLock(): Object;
    public register(param0: Selector, param1: number, param2: Object): SelectionKey;
    public configureBlocking(param0: boolean): SelectableChannel;
    public isRegistered(): boolean;
}
