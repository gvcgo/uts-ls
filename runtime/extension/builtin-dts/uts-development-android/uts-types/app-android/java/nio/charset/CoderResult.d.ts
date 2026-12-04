import Class from '../../../java/lang/Class';
export default class CoderResult {
    public static class: Class<CoderResult>;
    public static UNDERFLOW: CoderResult;
    public static OVERFLOW: CoderResult;
    public toString(): string;
    public isError(): boolean;
    public isUnmappable(): boolean;
    public isUnderflow(): boolean;
    public throwException(): void;
    public isMalformed(): boolean;
    public length(): number;
    public isOverflow(): boolean;
    public static malformedForLength(param0: number): CoderResult;
    public static unmappableForLength(param0: number): CoderResult;
}
