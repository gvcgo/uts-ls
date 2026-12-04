import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
export default class ByteArrayOutputStream extends OutputStream {
    public static class: Class<ByteArrayOutputStream>;
    protected buf: number[];
    protected count: number;
    public constructor(param0: number);
    public constructor();
    public toString(): string;
    public toByteArray(): number[];
    public close(): void;
    public write(param0: number): void;
    public toString(param0: string): string;
    public write(param0: number[]): void;
    public size(): number;
    public writeTo(param0: OutputStream): void;
    public reset(): void;
    public toString(param0: number): string;
    public write(param0: number[], param1: number, param2: number): void;
}
