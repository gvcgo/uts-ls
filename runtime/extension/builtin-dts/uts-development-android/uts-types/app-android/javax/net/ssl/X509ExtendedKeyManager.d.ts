import X509KeyManager from '../../../javax/net/ssl/X509KeyManager';
import Principal from '../../../java/security/Principal';
import Class from '../../../java/lang/Class';
import SSLEngine from '../../../javax/net/ssl/SSLEngine';
export default class X509ExtendedKeyManager implements X509KeyManager {
    public static class: Class<X509ExtendedKeyManager>;
    protected constructor();
    public chooseEngineServerAlias(param0: string, param1: Principal[], param2: SSLEngine): string;
    public chooseEngineClientAlias(param0: string[], param1: Principal[], param2: SSLEngine): string;
}
