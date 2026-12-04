import HttpURLConnection from '../../../java/net/HttpURLConnection';
import Certificate from '../../../java/security/cert/Certificate';
import Principal from '../../../java/security/Principal';
import URL from '../../../java/net/URL';
import Class from '../../../java/lang/Class';
import HostnameVerifier from '../../../javax/net/ssl/HostnameVerifier';
import SSLSocketFactory from '../../../javax/net/ssl/SSLSocketFactory';
export default class HttpsURLConnection extends HttpURLConnection {
    public static class: Class<HttpsURLConnection>;
    protected hostnameVerifier: HostnameVerifier;
    protected constructor(param0: URL);
    public setSSLSocketFactory(param0: SSLSocketFactory): void;
    public getSSLSocketFactory(): SSLSocketFactory;
    public getCipherSuite(): string;
    public getServerCertificates(): Certificate[];
    public getPeerPrincipal(): Principal;
    public setHostnameVerifier(param0: HostnameVerifier): void;
    public getHostnameVerifier(): HostnameVerifier;
    public getLocalCertificates(): Certificate[];
    public getLocalPrincipal(): Principal;
    public static getDefaultSSLSocketFactory(): SSLSocketFactory;
    public static setDefaultHostnameVerifier(param0: HostnameVerifier): void;
    public static setDefaultSSLSocketFactory(param0: SSLSocketFactory): void;
    public static getDefaultHostnameVerifier(): HostnameVerifier;
}
