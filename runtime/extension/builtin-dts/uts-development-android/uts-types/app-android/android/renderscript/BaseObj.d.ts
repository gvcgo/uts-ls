import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
export default class BaseObj {
    public static class: Class<BaseObj>;
    public constructor();
    public setName(param0: string): void;
    public equals(param0: Object): boolean;
    protected finalize(): void;
    public destroy(): void;
    public getName(): string;
    public hashCode(): number;
}
