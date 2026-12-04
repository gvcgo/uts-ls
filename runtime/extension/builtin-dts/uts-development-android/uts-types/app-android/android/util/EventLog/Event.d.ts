import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Event {
    public static class: Class<Event>;
    public constructor();
    public getThreadId(): number;
    public equals(param0: Object): boolean;
    public getProcessId(): number;
    public getData(): Object;
    public getTag(): number;
    public getTimeNanos(): number;
    public hashCode(): number;
}
