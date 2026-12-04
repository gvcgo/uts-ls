import SSLSession from '../../../javax/net/ssl/SSLSession';
import Certificate from '../../../java/security/cert/Certificate';
import Principal from '../../../java/security/Principal';
import SSLSocket from '../../../javax/net/ssl/SSLSocket';
import Class from '../../../java/lang/Class';
import X509Certificate from '../../../javax/security/cert/X509Certificate';
import EventObject from '../../../java/util/EventObject';
export default class HandshakeCompletedEvent extends EventObject {
    public static class: Class<HandshakeCompletedEvent>;
    public constructor(param0: SSLSocket, param1: SSLSession);
    public getCipherSuite(): string;
    public getSocket(): SSLSocket;
    public getSession(): SSLSession;
    public getLocalCertificates(): Certificate[];
    public getLocalPrincipal(): Principal;
    public getPeerCertificateChain(): X509Certificate[];
    public getPeerCertificates(): Certificate[];
    public getPeerPrincipal(): Principal;
}
