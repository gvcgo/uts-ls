import SSLConfig from '../../../../uts/sdk/modules/DCloudUniNetwork/SSLConfig';
import Companion from '../../../../uts/sdk/modules/DCloudUniNetwork/SSLFactoryManager/Companion';
import Class from '../../../../java/lang/Class';
import SSLSocketFactory from '../../../../javax/net/ssl/SSLSocketFactory';
export default class SSLFactoryManager {
    public static class: Class<SSLFactoryManager>;
    public static Companion: Companion;
    static Companion: typeof Companion;
    public constructor();
    public getSSLSocketFactory(param0: SSLConfig): SSLSocketFactory | undefined;
}
