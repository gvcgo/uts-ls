import List from '../../../java/util/List';
import { TlsVersion } from '../../../dc/squareup/okhttp3/TlsVersion';
import Principal from '../../../java/security/Principal';
import SSLSession from '../../../javax/net/ssl/SSLSession';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import CipherSuite from '../../../dc/squareup/okhttp3/CipherSuite';
export default class Handshake {
    public static class: Class<Handshake>;
    public equals(param0: Object): boolean;
    public localCertificates(): List<any>;
    public tlsVersion(): TlsVersion;
    public peerCertificates(): List<any>;
    public localPrincipal(): Principal;
    public cipherSuite(): CipherSuite;
    public peerPrincipal(): Principal;
    public hashCode(): number;
    public static get(param0: TlsVersion, param1: CipherSuite, param2: List<any>, param3: List<any>): Handshake;
    public static get(param0: SSLSession): Handshake;
}
