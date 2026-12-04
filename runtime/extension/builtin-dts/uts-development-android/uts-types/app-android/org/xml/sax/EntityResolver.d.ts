import InputSource from '../../../org/xml/sax/InputSource';
import Class from '../../../java/lang/Class';
export default interface EntityResolver {
    resolveEntity(param0: string, param1: string): InputSource;
}
