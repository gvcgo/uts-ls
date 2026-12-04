import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import FilterOutputStream from '../../java/io/FilterOutputStream';
export default class Base64OutputStream extends FilterOutputStream {
    public static class: Class<Base64OutputStream>;
    public constructor(param0: OutputStream, param1: number);
    public write(param0: number[]): void;
    public close(): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
}
