import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
export default class MethodCollector {
    public static class: Class<MethodCollector>;
    protected debugInfoPresent: boolean;
    protected constructor(param0: number, param1: number);
    protected visitLocalVariable(param0: string, param1: number): void;
    protected getResult(): string;
}
