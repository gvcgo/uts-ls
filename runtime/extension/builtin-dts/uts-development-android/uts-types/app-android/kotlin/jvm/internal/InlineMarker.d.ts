import Class from '../../../java/lang/Class';
export default class InlineMarker {
    public static class: Class<InlineMarker>;
    public constructor();
    public static mark(param0: number): void;
    public static finallyStart(param0: number): void;
    public static finallyEnd(param0: number): void;
    public static afterInlineCall(): void;
    public static mark(param0: string): void;
    public static beforeInlineCall(): void;
}
