import OutputStream from '../../java/io/OutputStream';
import Principal from '../../java/security/Principal';
import PublicKey from '../../java/security/PublicKey';
import Class from '../../java/lang/Class';
import InputStream from '../../java/io/InputStream';
export default interface Certificate {
    getPrincipal(): Principal;
    encode(param0: OutputStream): void;
    decode(param0: InputStream): void;
    getPublicKey(): PublicKey;
    getFormat(): string;
    getGuarantor(): Principal;
    toString(param0: boolean): string;
}
