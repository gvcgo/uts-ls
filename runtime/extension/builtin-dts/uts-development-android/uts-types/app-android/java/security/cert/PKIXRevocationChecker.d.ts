import X509Certificate from '../../../java/security/cert/X509Certificate';
import PKIXCertPathChecker from '../../../java/security/cert/PKIXCertPathChecker';
import List from '../../../java/util/List';
import Map from '../../../java/util/Map';
import { Option } from '../../../java/security/cert/PKIXRevocationChecker/Option';
import Set from '../../../java/util/Set';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import URI from '../../../java/net/URI';
export default class PKIXRevocationChecker extends PKIXCertPathChecker {
    public static class: Class<PKIXRevocationChecker>;
    static Option: typeof Option;
    protected constructor();
    public setOptions(param0: Set<any>): void;
    public setOcspResponder(param0: URI): void;
    public getOcspResponderCert(): X509Certificate;
    public getOcspResponder(): URI;
    public getSoftFailExceptions(): List<any>;
    public getOptions(): Set<any>;
    public setOcspResponderCert(param0: X509Certificate): void;
    public setOcspExtensions(param0: List<any>): void;
    public setOcspResponses(param0: Map<any, any>): void;
    public clone(): Object;
    public getOcspExtensions(): List<any>;
    public getOcspResponses(): Map<any, any>;
    public clone(): PKIXRevocationChecker;
}
