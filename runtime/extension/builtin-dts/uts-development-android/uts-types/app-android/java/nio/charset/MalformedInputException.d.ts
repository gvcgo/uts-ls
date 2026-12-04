import CharacterCodingException from '../../../java/nio/charset/CharacterCodingException';
import Class from '../../../java/lang/Class';
export default class MalformedInputException extends CharacterCodingException {
    public static class: Class<MalformedInputException>;
    public constructor(param0: number);
    public getInputLength(): number;
    public getMessage(): string;
}
