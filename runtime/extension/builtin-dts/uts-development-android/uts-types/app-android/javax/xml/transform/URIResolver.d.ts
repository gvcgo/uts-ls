import Class from '../../../java/lang/Class';
import Source from '../../../javax/xml/transform/Source';
export default interface URIResolver {
    resolve(param0: string, param1: string): Source;
}
