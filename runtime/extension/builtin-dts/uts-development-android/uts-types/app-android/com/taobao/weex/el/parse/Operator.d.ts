import Object from '../../../../../java/lang/Object';
import Class from '../../../../../java/lang/Class';
import Token from '../../../../../com/taobao/weex/el/parse/Token';
export default class Operator extends Token {
    public static class: Class<Operator>;
    public first: Token;
    public second: Token;
    public self: Token;
    public constructor(param0: string, param1: number);
    public toString(): string;
    public execute(param0: Object): Object;
}
