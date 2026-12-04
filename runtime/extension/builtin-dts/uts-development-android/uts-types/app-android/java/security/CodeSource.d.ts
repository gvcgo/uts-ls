import Certificate from '../../java/security/cert/Certificate';
import URL from '../../java/net/URL';
import Class from '../../java/lang/Class';
import CodeSigner from '../../java/security/CodeSigner';
import Serializable from '../../java/io/Serializable';
export default class CodeSource implements Serializable {
    public static class: Class<CodeSource>;
    public constructor(param0: URL, param1: CodeSigner[]);
    public constructor(param0: URL, param1: Certificate[]);
    public getCertificates(): Certificate[];
    public getCodeSigners(): CodeSigner[];
    public getLocation(): URL;
    public implies(param0: CodeSource): boolean;
}
