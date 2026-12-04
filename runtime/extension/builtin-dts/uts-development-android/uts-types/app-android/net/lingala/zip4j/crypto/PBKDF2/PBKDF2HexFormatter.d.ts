import Class from '../../../../../java/lang/Class';
import PBKDF2Parameters from '../../../../../net/lingala/zip4j/crypto/PBKDF2/PBKDF2Parameters';
export default class PBKDF2HexFormatter {
    public static class: Class<PBKDF2HexFormatter>;
    public constructor();
    public fromString(param0: PBKDF2Parameters, param1: string): boolean;
    public toString(param0: PBKDF2Parameters): string;
}
