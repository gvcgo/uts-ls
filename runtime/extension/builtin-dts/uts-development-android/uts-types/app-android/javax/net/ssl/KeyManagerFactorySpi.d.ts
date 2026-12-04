import ManagerFactoryParameters from '../../../javax/net/ssl/ManagerFactoryParameters';
import KeyStore from '../../../java/security/KeyStore';
import Class from '../../../java/lang/Class';
import KeyManager from '../../../javax/net/ssl/KeyManager';
export default class KeyManagerFactorySpi {
    public static class: Class<KeyManagerFactorySpi>;
    public constructor();
    protected engineInit(param0: KeyStore, param1: string[]): void;
    protected engineInit(param0: ManagerFactoryParameters): void;
    protected engineGetKeyManagers(): KeyManager[];
}
