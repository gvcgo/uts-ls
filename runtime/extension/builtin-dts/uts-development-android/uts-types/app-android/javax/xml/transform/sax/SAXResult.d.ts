import LexicalHandler from '../../../../org/xml/sax/ext/LexicalHandler';
import Class from '../../../../java/lang/Class';
import Result from '../../../../javax/xml/transform/Result';
import ContentHandler from '../../../../org/xml/sax/ContentHandler';
export default class SAXResult implements Result {
    public static class: Class<SAXResult>;
    public static FEATURE: string;
    public constructor(param0: ContentHandler);
    public constructor();
    public setLexicalHandler(param0: LexicalHandler): void;
    public getLexicalHandler(): LexicalHandler;
    public setHandler(param0: ContentHandler): void;
    public getSystemId(): string;
    public setSystemId(param0: string): void;
    public getHandler(): ContentHandler;
}
