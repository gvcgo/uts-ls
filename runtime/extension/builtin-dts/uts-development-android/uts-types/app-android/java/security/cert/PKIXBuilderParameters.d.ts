import Set from '../../../java/util/Set';
import KeyStore from '../../../java/security/KeyStore';
import Class from '../../../java/lang/Class';
import PKIXParameters from '../../../java/security/cert/PKIXParameters';
import CertSelector from '../../../java/security/cert/CertSelector';
export default class PKIXBuilderParameters extends PKIXParameters {
    public static class: Class<PKIXBuilderParameters>;
    public constructor(param0: KeyStore, param1: CertSelector);
    public constructor(param0: Set<any>, param1: CertSelector);
    public setMaxPathLength(param0: number): void;
    public getMaxPathLength(): number;
    public toString(): string;
}
