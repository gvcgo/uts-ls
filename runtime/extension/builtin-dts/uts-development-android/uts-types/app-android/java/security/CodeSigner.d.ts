import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CertPath from '../../java/security/cert/CertPath';
import Timestamp from '../../java/security/Timestamp';
import Serializable from '../../java/io/Serializable';
export default class CodeSigner implements Serializable {
    public static class: Class<CodeSigner>;
    public constructor(param0: CertPath, param1: Timestamp);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getTimestamp(): Timestamp;
    public getSignerCertPath(): CertPath;
    public hashCode(): number;
}
