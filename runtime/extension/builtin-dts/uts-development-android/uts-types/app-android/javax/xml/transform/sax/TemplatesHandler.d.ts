import Templates from '../../../../javax/xml/transform/Templates';
import Class from '../../../../java/lang/Class';
import ContentHandler from '../../../../org/xml/sax/ContentHandler';
export default interface TemplatesHandler extends ContentHandler {
    getTemplates(): Templates;
    getSystemId(): string;
    setSystemId(param0: string): void;
}
