import OutputStream from '../../java/io/OutputStream';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default interface Blob {
    getBinaryStream(param0: number, param1: number): InputStream;
    position(param0: Blob, param1: number): number;
    setBinaryStream(param0: number): OutputStream;
    setBytes(param0: number, param1: number[], param2: number, param3: number): number;
    setBytes(param0: number, param1: number[]): number;
    truncate(param0: number): void;
    getBytes(param0: number, param1: number): number[];
    free(): void;
    getBinaryStream(): InputStream;
    position(param0: number[], param1: number): number;
    length(): number;
}
