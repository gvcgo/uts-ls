import Class from '../../../java/lang/Class';
import ECParameterSpec from '../../../java/security/spec/ECParameterSpec';
export default interface ECKey {
    getParams(): ECParameterSpec;
}
