import ContentHandler from '../../java/net/ContentHandler';
import Class from '../../java/lang/Class';
export default interface ContentHandlerFactory {
    createContentHandler(param0: string): ContentHandler;
}
