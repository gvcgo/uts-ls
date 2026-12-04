import Manifest from '../../java/util/jar/Manifest';
import SecureClassLoader from '../../java/security/SecureClassLoader';
import Enumeration from '../../java/util/Enumeration';
import Package from '../../java/lang/Package';
import URL from '../../java/net/URL';
import URLStreamHandlerFactory from '../../java/net/URLStreamHandlerFactory';
import PermissionCollection from '../../java/security/PermissionCollection';
import Closeable from '../../java/io/Closeable';
import Class from '../../java/lang/Class';
import ClassLoader from '../../java/lang/ClassLoader';
import CodeSource from '../../java/security/CodeSource';
import InputStream from '../../java/io/InputStream';
export default class URLClassLoader extends SecureClassLoader implements Closeable {
    public static class: Class<URLClassLoader>;
    public constructor(param0: URL[], param1: ClassLoader, param2: URLStreamHandlerFactory);
    public constructor(param0: URL[], param1: ClassLoader);
    public constructor(param0: URL[]);
    protected findClass(param0: string): Class<any>;
    public findResources(param0: string): Enumeration<any>;
    public findResource(param0: string): URL;
    protected definePackage(param0: string, param1: Manifest, param2: URL): Package;
    protected getPermissions(param0: CodeSource): PermissionCollection;
    public close(): void;
    public getURLs(): URL[];
    public getResourceAsStream(param0: string): InputStream;
    protected addURL(param0: URL): void;
    public static newInstance(param0: URL[], param1: ClassLoader): URLClassLoader;
    public static newInstance(param0: URL[]): URLClassLoader;
}
