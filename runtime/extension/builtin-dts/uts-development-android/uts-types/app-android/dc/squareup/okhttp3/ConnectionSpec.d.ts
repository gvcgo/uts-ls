import List from '../../../java/util/List';
import SSLSocket from '../../../javax/net/ssl/SSLSocket';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import Builder from '../../../dc/squareup/okhttp3/ConnectionSpec/Builder';
import CipherSuite from '../../../dc/squareup/okhttp3/CipherSuite';
export default class ConnectionSpec {
    public static class: Class<ConnectionSpec>;
    public cipherSuites: string[];
    public supportsTlsExtensions: boolean;
    public tlsVersions: string[];
    public tls: boolean;
    public static RESTRICTED_TLS: ConnectionSpec;
    public static CLEARTEXT: ConnectionSpec;
    public static MODERN_TLS: ConnectionSpec;
    public static COMPATIBLE_TLS: ConnectionSpec;
    public constructor(param0: Builder);
    public toString(): string;
    public equals(param0: Object): boolean;
    public isTls(): boolean;
    public tlsVersions(): List<any>;
    public supportsTlsExtensions(): boolean;
    public isCompatible(param0: SSLSocket): boolean;
    public apply(param0: SSLSocket, param1: boolean): void;
    public cipherSuites(): List<any>;
    public hashCode(): number;
}
