import Class from '../../../java/lang/Class';
import DHParameterSpec from '../../../javax/crypto/spec/DHParameterSpec';
export default interface DHKey {
    getParams(): DHParameterSpec;
}
