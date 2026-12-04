import AbstractCoroutineContextElement from '../../kotlin/coroutines/AbstractCoroutineContextElement';
import Key from '../../kotlinx/coroutines/CoroutineName/Key';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class CoroutineName extends AbstractCoroutineContextElement {
    public static class: Class<CoroutineName>;
    public static Key: Key;
    static Key: typeof Key;
    public constructor(param0: string);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public component1(): string;
    public copy(param0: string): CoroutineName;
    public getName(): string;
    public hashCode(): number;
}
