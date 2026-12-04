import Manifest from '../../java/util/jar/Manifest';
import JarEntry from '../../java/util/jar/JarEntry';
import Certificate from '../../java/security/cert/Certificate';
import URLConnection from '../../java/net/URLConnection';
import URL from '../../java/net/URL';
import JarFile from '../../java/util/jar/JarFile';
import Class from '../../java/lang/Class';
import Attributes from '../../java/util/jar/Attributes';
export default class JarURLConnection extends URLConnection {
    public static class: Class<JarURLConnection>;
    protected jarFileURLConnection: URLConnection;
    protected constructor(param0: URL);
    public getJarFileURL(): URL;
    public getJarFile(): JarFile;
    public getManifest(): Manifest;
    public getJarEntry(): JarEntry;
    public getCertificates(): Certificate[];
    public getEntryName(): string;
    public getAttributes(): Attributes;
    public getMainAttributes(): Attributes;
}
