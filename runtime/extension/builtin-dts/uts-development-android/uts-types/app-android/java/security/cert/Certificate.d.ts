import PublicKey from '../../../java/security/PublicKey';
import Provider from '../../../java/security/Provider';
import Serializable from '../../../java/io/Serializable';
import CertificateRep from '../../../java/security/cert/Certificate/CertificateRep';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Certificate implements Serializable {
    public static class: Class<Certificate>;
    static CertificateRep: typeof CertificateRep;
    protected constructor(param0: string);
    public verify(param0: PublicKey): void;
    public getEncoded(): number[];
    public toString(): string;
    public equals(param0: Object): boolean;
    public getType(): string;
    public getPublicKey(): PublicKey;
    public verify(param0: PublicKey, param1: string): void;
    public verify(param0: PublicKey, param1: Provider): void;
    protected writeReplace(): Object;
    public hashCode(): number;
}
