import Class from '../../../../java/lang/Class';
import Locator from '../../../../org/xml/sax/Locator';
export default interface Locator2 extends Locator {
    getEncoding(): string;
    getXMLVersion(): string;
}
