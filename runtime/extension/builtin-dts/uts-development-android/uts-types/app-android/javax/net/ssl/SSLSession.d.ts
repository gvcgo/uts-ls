import X509Certificate from '../../../javax/security/cert/X509Certificate';
import Principal from '../../../java/security/Principal';
import Certificate from '../../../java/security/cert/Certificate';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import SSLSessionContext from '../../../javax/net/ssl/SSLSessionContext';
export default interface SSLSession {
    getCreationTime(): number;
    isValid(): boolean;
    putValue(param0: string, param1: Object): void;
    getPacketBufferSize(): number;
    getCipherSuite(): string;
    invalidate(): void;
    getSessionContext(): SSLSessionContext;
    getLastAccessedTime(): number;
    getId(): number[];
    getValue(param0: string): Object;
    removeValue(param0: string): void;
    getPeerCertificateChain(): X509Certificate[];
    getApplicationBufferSize(): number;
    getPeerPrincipal(): Principal;
    getValueNames(): string[];
    getLocalCertificates(): Certificate[];
    getLocalPrincipal(): Principal;
    getPeerHost(): string;
    getPeerCertificates(): Certificate[];
    getPeerPort(): number;
    getProtocol(): string;
}
