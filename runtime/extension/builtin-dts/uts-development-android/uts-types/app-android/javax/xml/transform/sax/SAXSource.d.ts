import InputSource from '../../../../org/xml/sax/InputSource';
import XMLReader from '../../../../org/xml/sax/XMLReader';
import Class from '../../../../java/lang/Class';
import Source from '../../../../javax/xml/transform/Source';
export default class SAXSource implements Source {
    public static class: Class<SAXSource>;
    public static FEATURE: string;
    public constructor();
    public constructor(param0: InputSource);
    public constructor(param0: XMLReader, param1: InputSource);
    public getInputSource(): InputSource;
    public getXMLReader(): XMLReader;
    public setInputSource(param0: InputSource): void;
    public setXMLReader(param0: XMLReader): void;
    public getSystemId(): string;
    public setSystemId(param0: string): void;
    public static sourceToInputSource(param0: Source): InputSource;
}
