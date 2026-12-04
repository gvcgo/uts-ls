import Iterator from '../../../java/util/Iterator';
import CertPathRep from '../../../java/security/cert/CertPath/CertPathRep';
import Serializable from '../../../java/io/Serializable';
import List from '../../../java/util/List';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class CertPath implements Serializable {
    public static class: Class<CertPath>;
    static CertPathRep: typeof CertPathRep;
    protected constructor(param0: string);
    public toString(): string;
    public getEncoded(): number[];
    public getEncodings(): Iterator<any>;
    public equals(param0: Object): boolean;
    public getType(): string;
    public getEncoded(param0: string): number[];
    protected writeReplace(): Object;
    public getCertificates(): List<any>;
    public hashCode(): number;
}
