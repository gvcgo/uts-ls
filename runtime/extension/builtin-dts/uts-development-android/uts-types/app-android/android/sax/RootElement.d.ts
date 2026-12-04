import Element from '../../android/sax/Element';
import Class from '../../java/lang/Class';
import ContentHandler from '../../org/xml/sax/ContentHandler';
export default class RootElement extends Element {
    public static class: Class<RootElement>;
    public constructor(param0: string);
    public constructor(param0: string, param1: string);
    public getContentHandler(): ContentHandler;
}
