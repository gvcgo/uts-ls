import InputSource from '../../../../org/xml/sax/InputSource';
import Class from '../../../../java/lang/Class';
import EntityResolver from '../../../../org/xml/sax/EntityResolver';
export default interface EntityResolver2 extends EntityResolver {
    getExternalSubset(param0: string, param1: string): InputSource;
    resolveEntity(param0: string, param1: string, param2: string, param3: string): InputSource;
}
