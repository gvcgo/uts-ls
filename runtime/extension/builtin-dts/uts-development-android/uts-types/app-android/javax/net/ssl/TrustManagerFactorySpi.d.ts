import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import TrustManager from '../../../javax/net/ssl/TrustManager';
import KeyStore from '../../../java/security/KeyStore';
import Class from '../../../java/lang/Class';
export default class TrustManagerFactorySpi {
    public static class: Class<TrustManagerFactorySpi>;
    public constructor();
    protected engineInit(param0: ManagerFactoryParameters): void;
    protected engineGetTrustManagers(): TrustManager[];
    protected engineInit(param0: KeyStore): void;
}
