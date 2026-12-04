import FilterInputStream from '../../java/io/FilterInputStream';
import MessageDigest from '../../java/security/MessageDigest';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default class DigestInputStream extends FilterInputStream {
    public static class: Class<DigestInputStream>;
    protected digest: MessageDigest;
    public constructor(param0: InputStream, param1: MessageDigest);
    public getMessageDigest(): MessageDigest;
    public toString(): string;
    public read(param0: number[]): number;
    public read(): number;
    public read(param0: number[], param1: number, param2: number): number;
    public on(param0: boolean): void;
    public setMessageDigest(param0: MessageDigest): void;
}
