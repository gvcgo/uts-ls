import InputSource from '../../../org/xml/sax/InputSource';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import QName from '../../../javax/xml/namespace/QName';
export default interface XPathExpression {
    evaluate(param0: InputSource, param1: QName): Object;
    evaluate(param0: InputSource): string;
    evaluate(param0: Object, param1: QName): Object;
    evaluate(param0: Object): string;
}
