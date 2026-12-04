import Subscriber from '../../../java/util/concurrent/Flow/Subscriber';
import Publisher from '../../../java/util/concurrent/Flow/Publisher';
import Subscription from '../../../java/util/concurrent/Flow/Subscription';
import Processor from '../../../java/util/concurrent/Flow/Processor';
import Class from '../../../java/lang/Class';
export default class Flow {
    public static class: Class<Flow>;
    static Processor: typeof Processor;
    static Subscriber: typeof Subscriber;
    static Publisher: typeof Publisher;
    static Subscription: typeof Subscription;
    public static defaultBufferSize(): number;
}
