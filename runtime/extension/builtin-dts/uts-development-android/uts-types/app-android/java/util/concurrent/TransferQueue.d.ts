import { TimeUnit } from '../../../java/util/concurrent/TimeUnit';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import BlockingQueue from '../../../java/util/concurrent/BlockingQueue';
export default interface TransferQueue<E> extends BlockingQueue {
    getWaitingConsumerCount(): number;
    tryTransfer(param0: Object, param1: number, param2: TimeUnit): boolean;
    tryTransfer(param0: Object): boolean;
    transfer(param0: Object): void;
    hasWaitingConsumer(): boolean;
}
