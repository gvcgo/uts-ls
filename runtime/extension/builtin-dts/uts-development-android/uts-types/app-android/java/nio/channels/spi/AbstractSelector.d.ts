import SelectorProvider from '../../../../java/nio/channels/spi/SelectorProvider';
import AbstractSelectionKey from '../../../../java/nio/channels/spi/AbstractSelectionKey';
import SelectionKey from '../../../../java/nio/channels/SelectionKey';
import Selector from '../../../../java/nio/channels/Selector';
import Set from '../../../../java/util/Set';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
import AbstractSelectableChannel from '../../../../java/nio/channels/spi/AbstractSelectableChannel';
export default class AbstractSelector extends Selector {
    public static class: Class<AbstractSelector>;
    protected constructor(param0: SelectorProvider);
    public isOpen(): boolean;
    protected end(): void;
    protected implCloseSelector(): void;
    public provider(): SelectorProvider;
    protected cancelledKeys(): Set<any>;
    protected deregister(param0: AbstractSelectionKey): void;
    protected begin(): void;
    public close(): void;
    protected register(param0: AbstractSelectableChannel, param1: number, param2: Object): SelectionKey;
}
