import Class from '../../java/lang/Class';
import RuntimeException from '../../java/lang/RuntimeException';
export default class EnumConstantNotPresentException extends RuntimeException {
    public static class: Class<EnumConstantNotPresentException>;
    public constructor(param0: Class<any>, param1: string);
    public constantName(): string;
    public enumType(): Class<any>;
}
