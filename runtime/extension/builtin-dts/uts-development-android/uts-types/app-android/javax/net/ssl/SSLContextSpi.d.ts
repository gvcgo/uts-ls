import SSLParameters from '../../../javax/net/ssl/SSLParameters';
import TrustManager from '../../../javax/net/ssl/TrustManager';
import SSLServerSocketFactory from '../../../javax/net/ssl/SSLServerSocketFactory';
import KeyManager from '../../../javax/net/ssl/KeyManager';
import SSLEngine from '../../../javax/net/ssl/SSLEngine';
import SSLSocketFactory from '../../../javax/net/ssl/SSLSocketFactory';
import SecureRandom from '../../../java/security/SecureRandom';
import Class from '../../../java/lang/Class';
import SSLSessionContext from '../../../javax/net/ssl/SSLSessionContext';
export default class SSLContextSpi {
    public static class: Class<SSLContextSpi>;
    public constructor();
    protected engineCreateSSLEngine(): SSLEngine;
    protected engineGetServerSocketFactory(): SSLServerSocketFactory;
    protected engineCreateSSLEngine(param0: string, param1: number): SSLEngine;
    protected engineGetSupportedSSLParameters(): SSLParameters;
    protected engineGetClientSessionContext(): SSLSessionContext;
    protected engineGetDefaultSSLParameters(): SSLParameters;
    protected engineInit(param0: KeyManager[], param1: TrustManager[], param2: SecureRandom): void;
    protected engineGetSocketFactory(): SSLSocketFactory;
    protected engineGetServerSessionContext(): SSLSessionContext;
}
