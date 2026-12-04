import Class from '../../../java/lang/Class';
import XPathFunction from '../../../javax/xml/xpath/XPathFunction';
import QName from '../../../javax/xml/namespace/QName';
export default interface XPathFunctionResolver {
    resolveFunction(param0: QName, param1: number): XPathFunction;
}
