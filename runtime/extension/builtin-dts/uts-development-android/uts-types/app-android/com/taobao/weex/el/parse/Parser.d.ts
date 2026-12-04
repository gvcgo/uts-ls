import ArrayStack from '../../../../../com/taobao/weex/el/parse/ArrayStack';
import Symbol from '../../../../../com/taobao/weex/el/parse/Symbol';
import Class from '../../../../../java/lang/Class';
import Token from '../../../../../com/taobao/weex/el/parse/Token';
export default class Parser {
    public static class: Class<Parser>;
    public constructor(param0: string);
    public hasNextToken(): boolean;
    public scanString(): void;
    public scanNextToken(): string;
    public scanIdentifier(): void;
    public doOperator(param0: Symbol): void;
    public scanNumber(): void;
    public parse(): Token;
    public hasNext(): boolean;
    public scanArray(): void;
    public nextToken(): string;
    public scanBracket(): void;
    public scanIf(): void;
    public scanOperator(): void;
    public static parse(param0: string): Token;
}
