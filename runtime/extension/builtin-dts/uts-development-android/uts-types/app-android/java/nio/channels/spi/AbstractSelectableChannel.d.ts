import SelectorProvider from '../../../../java/nio/channels/spi/SelectorProvider';
import SelectableChannel from '../../../../java/nio/channels/SelectableChannel';
import SelectionKey from '../../../../java/nio/channels/SelectionKey';
import Selector from '../../../../java/nio/channels/Selector';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class AbstractSelectableChannel extends SelectableChannel {
    public static class: Class<AbstractSelectableChannel>;
    protected constructor(param0: SelectorProvider);
    protected implCloseChannel(): void;
    public keyFor(param0: Selector): SelectionKey;
    public register(param0: Selector, param1: number): SelectionKey;
    public provider(): SelectorProvider;
    public isBlocking(): boolean;
    protected implCloseSelectableChannel(): void;
    public blockingLock(): Object;
    public register(param0: Selector, param1: number, param2: Object): SelectionKey;
    public configureBlocking(param0: boolean): SelectableChannel;
    protected implConfigureBlocking(param0: boolean): void;
    public isRegistered(): boolean;
}
