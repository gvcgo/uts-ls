import MessageQueue from '../../android/os/MessageQueue';
import Message from '../../android/os/Message';
import Handler from '../../android/os/Handler';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import Runnable from '../../java/lang/Runnable';
export default class TestLooperManager {
    public static class: Class<TestLooperManager>;
    public constructor();
    public next(): Message;
    public execute(param0: Message): void;
    public recycle(param0: Message): void;
    public getMessageQueue(): MessageQueue;
    public hasMessages(param0: Handler, param1: Object, param2: Runnable): boolean;
    public release(): void;
    public hasMessages(param0: Handler, param1: Object, param2: number): boolean;
}
