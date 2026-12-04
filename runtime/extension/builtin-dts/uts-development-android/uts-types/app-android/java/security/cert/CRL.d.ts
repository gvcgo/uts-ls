import Certificate from '../../../java/security/cert/Certificate';
import Class from '../../../java/lang/Class';
export default class CRL {
    public static class: Class<CRL>;
    protected constructor(param0: string);
    public toString(): string;
    public isRevoked(param0: Certificate): boolean;
    public getType(): string;
}
