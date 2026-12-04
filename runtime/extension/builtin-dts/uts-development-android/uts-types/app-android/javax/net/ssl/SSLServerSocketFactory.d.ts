import ServerSocketFactory from '../../../javax/net/ServerSocketFactory';
import Class from '../../../java/lang/Class';
export default class SSLServerSocketFactory extends ServerSocketFactory {
    public static class: Class<SSLServerSocketFactory>;
    protected constructor();
    public getSupportedCipherSuites(): string[];
    public getDefaultCipherSuites(): string[];
    public static getDefault(): ServerSocketFactory;
}
