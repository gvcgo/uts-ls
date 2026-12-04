import ProtectionParameter from '../../../java/security/KeyStore/ProtectionParameter';
import KeyStore from '../../../java/security/KeyStore';
import Class from '../../../java/lang/Class';
import File from '../../../java/io/File';
import Provider from '../../../java/security/Provider';
export default class Builder {
    public static class: Class<Builder>;
    protected constructor();
    public getProtectionParameter(param0: string): ProtectionParameter;
    public getKeyStore(): KeyStore;
    public static newInstance(param0: KeyStore, param1: ProtectionParameter): Builder;
    public static newInstance(param0: string, param1: Provider, param2: File, param3: ProtectionParameter): Builder;
    public static newInstance(param0: string, param1: Provider, param2: ProtectionParameter): Builder;
}
