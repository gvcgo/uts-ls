import InputSource from '../../../org/xml/sax/InputSource';
import XPathVariableResolver from '../../../javax/xml/xpath/XPathVariableResolver';
import XPathFunctionResolver from '../../../javax/xml/xpath/XPathFunctionResolver';
import Object from '../../../java/lang/Object';
import NamespaceContext from '../../../javax/xml/namespace/NamespaceContext';
import Class from '../../../java/lang/Class';
import QName from '../../../javax/xml/namespace/QName';
import XPathExpression from '../../../javax/xml/xpath/XPathExpression';
export default interface XPath {
    getXPathFunctionResolver(): XPathFunctionResolver;
    evaluate(param0: string, param1: Object): string;
    evaluate(param0: string, param1: InputSource, param2: QName): Object;
    evaluate(param0: string, param1: Object, param2: QName): Object;
    getNamespaceContext(): NamespaceContext;
    compile(param0: string): XPathExpression;
    setXPathFunctionResolver(param0: XPathFunctionResolver): void;
    reset(): void;
    evaluate(param0: string, param1: InputSource): string;
    setNamespaceContext(param0: NamespaceContext): void;
    setXPathVariableResolver(param0: XPathVariableResolver): void;
    getXPathVariableResolver(): XPathVariableResolver;
}
