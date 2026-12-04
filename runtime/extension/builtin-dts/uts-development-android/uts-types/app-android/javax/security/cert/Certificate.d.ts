import PublicKey from '../../../java/security/PublicKey';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Certificate {
    public static class: Class<Certificate>;
    public constructor();
    public verify(param0: PublicKey): void;
    public getEncoded(): number[];
    public toString(): string;
    public equals(param0: Object): boolean;
    public getPublicKey(): PublicKey;
    public verify(param0: PublicKey, param1: string): void;
    public hashCode(): number;
}
