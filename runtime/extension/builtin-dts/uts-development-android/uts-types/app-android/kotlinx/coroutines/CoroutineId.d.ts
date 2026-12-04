import AbstractCoroutineContextElement from '../../kotlin/coroutines/AbstractCoroutineContextElement';
import ThreadContextElement from '../../kotlinx/coroutines/ThreadContextElement';
import Key from '../../kotlinx/coroutines/CoroutineId/Key';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CoroutineContext from '../../kotlin/coroutines/CoroutineContext';
export default class CoroutineId extends AbstractCoroutineContextElement implements ThreadContextElement {
    public static class: Class<CoroutineId>;
    public static Key: Key;
    static Key: typeof Key;
    public constructor(param0: number);
    public restoreThreadContext(param0: CoroutineContext, param1: string): void;
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public updateThreadContext(param0: CoroutineContext): Object;
    public updateThreadContext(param0: CoroutineContext): string;
    public component1(): number;
    public copy(param0: number): CoroutineId;
    public getId(): number;
    public restoreThreadContext(param0: CoroutineContext, param1: Object): void;
    public hashCode(): number;
}
