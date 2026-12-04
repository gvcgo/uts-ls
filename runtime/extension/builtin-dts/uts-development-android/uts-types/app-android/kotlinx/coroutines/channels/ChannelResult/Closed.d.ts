import Throwable from '../../../../java/lang/Throwable';
import Failed from '../../../../kotlinx/coroutines/channels/ChannelResult/Failed';
import Object from '../../../../java/lang/Object';
import Class from '../../../../java/lang/Class';
export default class Closed extends Failed {
    public static class: Class<Closed>;
    public cause: Throwable;
    public constructor(param0: Throwable | undefined);
    public toString(): string;
    public equals(param0: Object | undefined): boolean;
    public hashCode(): number;
}
