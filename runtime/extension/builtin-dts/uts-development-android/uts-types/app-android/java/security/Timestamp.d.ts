import Date from '../../java/util/Date';
import Object from '../../java/lang/Object';
import Class from '../../java/lang/Class';
import CertPath from '../../java/security/cert/CertPath';
import Serializable from '../../java/io/Serializable';
export default class Timestamp implements Serializable {
    public static class: Class<Timestamp>;
    public constructor(param0: Date, param1: CertPath);
    public toString(): string;
    public equals(param0: Object): boolean;
    public getTimestamp(): Date;
    public getSignerCertPath(): CertPath;
    public hashCode(): number;
}
