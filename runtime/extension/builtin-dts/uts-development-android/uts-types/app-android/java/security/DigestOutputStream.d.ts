import OutputStream from '../../java/io/OutputStream';
import MessageDigest from '../../java/security/MessageDigest';
import Class from '../../java/lang/Class';
import FilterOutputStream from '../../java/io/FilterOutputStream';
export default class DigestOutputStream extends FilterOutputStream {
    public static class: Class<DigestOutputStream>;
    protected digest: MessageDigest;
    public constructor(param0: OutputStream, param1: MessageDigest);
    public getMessageDigest(): MessageDigest;
    public toString(): string;
    public write(param0: number[]): void;
    public on(param0: boolean): void;
    public write(param0: number[], param1: number, param2: number): void;
    public write(param0: number): void;
    public setMessageDigest(param0: MessageDigest): void;
}
