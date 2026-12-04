import PRF from '../../../../../net/lingala/zip4j/crypto/PBKDF2/PRF';
import Class from '../../../../../java/lang/Class';
import PBKDF2Parameters from '../../../../../net/lingala/zip4j/crypto/PBKDF2/PBKDF2Parameters';
export default class PBKDF2Engine {
    public static class: Class<PBKDF2Engine>;
    public constructor(param0: PBKDF2Parameters);
    public constructor(param0: PBKDF2Parameters, param1: PRF);
    public deriveKey(param0: string[], param1: number, param2: boolean): number[];
    public setParameters(param0: PBKDF2Parameters): void;
    protected INT(param0: number[], param1: number, param2: number): void;
    public getParameters(): PBKDF2Parameters;
    public setPseudoRandomFunction(param0: PRF): void;
}
