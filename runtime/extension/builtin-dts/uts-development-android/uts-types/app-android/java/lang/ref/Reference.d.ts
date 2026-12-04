import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Reference<T> {
    public static class: Class<Reference<any>>;
    public constructor();
    public clear(): void;
    public isEnqueued(): boolean;
    public enqueue(): boolean;
    public get(): Object;
    public static reachabilityFence(param0: Object): void;
}
