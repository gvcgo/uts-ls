import LexicalHandler from '../../../../org/xml/sax/ext/LexicalHandler';
import Transformer from '../../../../javax/xml/transform/Transformer';
import DTDHandler from '../../../../org/xml/sax/DTDHandler';
import Result from '../../../../javax/xml/transform/Result';
import Class from '../../../../java/lang/Class';
import ContentHandler from '../../../../org/xml/sax/ContentHandler';
export default interface TransformerHandler extends ContentHandler, LexicalHandler, DTDHandler {
    getSystemId(): string;
    getTransformer(): Transformer;
    setResult(param0: Result): void;
    setSystemId(param0: string): void;
}
