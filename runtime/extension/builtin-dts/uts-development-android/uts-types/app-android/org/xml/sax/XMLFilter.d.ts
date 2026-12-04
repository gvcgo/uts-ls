import XMLReader from '../../../org/xml/sax/XMLReader';
import Class from '../../../java/lang/Class';
export default interface XMLFilter extends XMLReader {
    setParent(param0: XMLReader): void;
    getParent(): XMLReader;
}
