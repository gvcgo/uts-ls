import SSLSession from '../../../javax/net/ssl/SSLSession';
import Enumeration from '../../../java/util/Enumeration';
import Class from '../../../java/lang/Class';
export default interface SSLSessionContext {
    setSessionTimeout(param0: number): void;
    getIds(): Enumeration<any>;
    setSessionCacheSize(param0: number): void;
    getSession(param0: number[]): SSLSession;
    getSessionCacheSize(): number;
    getSessionTimeout(): number;
}
