import SelectorProvider from '../../../java/nio/channels/spi/SelectorProvider';
import Closeable from '../../../java/io/Closeable';
import Set from '../../../java/util/Set';
import Class from '../../../java/lang/Class';
export default class Selector implements Closeable {
    public static class: Class<Selector>;
    protected constructor();
    public isOpen(): boolean;
    public select(param0: number): number;
    public provider(): SelectorProvider;
    public wakeup(): Selector;
    public keys(): Set<any>;
    public selectedKeys(): Set<any>;
    public close(): void;
    public selectNow(): number;
    public select(): number;
    public static open(): Selector;
}
