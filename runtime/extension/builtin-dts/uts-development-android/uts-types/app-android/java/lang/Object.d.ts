import Class from '../../java/lang/Class';
export default class Object {
    public static class: Class<Object>;
    public constructor();
    public toString(): string;
    public wait(): void;
    public equals(param0: Object): boolean;
    protected finalize(): void;
    protected clone(): Object;
    public wait(param0: number): void;
    public getClass(): Class<any>;
    public notify(): void;
    public wait(param0: number, param1: number): void;
    public notifyAll(): void;
    public hashCode(): number;
}
