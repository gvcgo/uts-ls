import CertPathParameters from '../../../java/security/cert/CertPathParameters';
import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import Class from '../../../java/lang/Class';
export default class CertPathTrustManagerParameters implements ManagerFactoryParameters {
    public static class: Class<CertPathTrustManagerParameters>;
    public constructor(param0: CertPathParameters);
    public getParameters(): CertPathParameters;
}
