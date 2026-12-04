import SelectableChannel from '../../../java/nio/channels/SelectableChannel';
import Selector from '../../../java/nio/channels/Selector';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class SelectionKey {
    public static class: Class<SelectionKey>;
    public static OP_ACCEPT: number;
    public static OP_WRITE: number;
    public static OP_CONNECT: number;
    public static OP_READ: number;
    protected constructor();
    public isValid(): boolean;
    public readyOps(): number;
    public channel(): SelectableChannel;
    public attachment(): Object;
    public isWritable(): boolean;
    public attach(param0: Object): Object;
    public isReadable(): boolean;
    public isAcceptable(): boolean;
    public interestOps(): number;
    public isConnectable(): boolean;
    public selector(): Selector;
    public cancel(): void;
    public interestOps(param0: number): SelectionKey;
}
