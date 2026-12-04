import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
import QName from '../../../javax/xml/namespace/QName';
export default interface XPathVariableResolver {
    resolveVariable(param0: QName): Object;
}
