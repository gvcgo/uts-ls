import Enumeration from '../../java/util/Enumeration';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class SequenceInputStream extends InputStream {
    public static class: Class<SequenceInputStream>;
    public constructor(param0: Enumeration<any>);
    public constructor(param0: InputStream, param1: InputStream);
    public read(param0: number[]): number;
    public available(): number;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public close(): void;
}
